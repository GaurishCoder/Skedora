import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { requireApiUser } from "@/lib/require-api-user";

const subscriptionSchema = z.object({
  endpoint: z.string().url().refine(
    (url) => new URL(url).protocol === "https:",
    "Push endpoint must use HTTPS"
  ),
  expirationTime: z.number().nullable().optional(),
  keys: z.object({
    p256dh: z.string().min(1),
    auth: z.string().min(1),
  }),
});

export async function GET() {
  const { session, error } = await requireApiUser();

  if (!session) {
    return error;
  }

  try {
    const subscriptions = await prisma.pushSubscription.findMany({
      where: { userId: session.userId },
      select: { id: true, endpoint: true, createdAt: true },
    });

    return NextResponse.json({
      isSubscribed: subscriptions.length > 0,
      subscriptions,
    });
  } catch (error) {
    console.error("Get push subscription error:", error);
    return NextResponse.json({ error: "Failed to fetch subscriptions" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  const { session, error } = await requireApiUser();

  if (!session) {
    return error;
  }

  try {
    const body = await request.json();
    const parsed = subscriptionSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid push subscription" },
        { status: 400 }
      );
    }

    const { endpoint, keys } = parsed.data;

    const existing = await prisma.pushSubscription.findUnique({
      where: { endpoint },
      select: { userId: true },
    });

    // Do not silently transfer another user's subscription.
    if (existing && existing.userId !== session.userId) {
      return NextResponse.json(
        { error: "Subscription is already registered to another account" },
        { status: 409 }
      );
    }

    const subscription = await prisma.pushSubscription.upsert({
      where: { endpoint },
      create: {
        endpoint,
        p256dh: keys.p256dh,
        auth: keys.auth,
        userId: session.userId,
      },
      update: {
        p256dh: keys.p256dh,
        auth: keys.auth,
      },
    });

    return NextResponse.json(
      {
        message: "Push subscription saved successfully in database",
        subscriptionId: subscription.id,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Push subscription error:", error);

    return NextResponse.json(
      { error: "Failed to save push subscription" },
      { status: 500 }
    );
  }
}

export async function DELETE(request: Request) {
  const { session, error } = await requireApiUser();

  if (!session) {
    return error;
  }

  try {
    let endpoint: string | undefined;
    try {
      const body = await request.json();
      endpoint = body.endpoint;
    } catch {
      // Body may be empty
    }

    if (endpoint) {
      await prisma.pushSubscription.deleteMany({
        where: {
          endpoint,
          userId: session.userId,
        },
      });
    } else {
      await prisma.pushSubscription.deleteMany({
        where: {
          userId: session.userId,
        },
      });
    }

    return NextResponse.json(
      { message: "Push subscription removed from database" },
      { status: 200 }
    );
  } catch (error) {
    console.error("Delete push subscription error:", error);
    return NextResponse.json(
      { error: "Failed to remove subscription" },
      { status: 500 }
    );
  }
}
