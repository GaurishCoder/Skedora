import type { Metadata } from "next";
import type { ReactNode } from "react";
import { redirect } from "next/navigation";
import { WorkspaceShell } from "@/components/layout/workspace-shell";
import { getCurrentUserFromCookie } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export const metadata: Metadata = {
  title: "Your work",
};

export default async function DashboardLayout({ children }: { children: ReactNode }) {
  const session = await getCurrentUserFromCookie();

  if (!session) {
    redirect("/login");
  }

  const user = await prisma.user.findUnique({
    where: { id: session.userId },
    select: { username: true, email: true },
  });

  if (!user) {
    redirect("/login");
  }

  return (
    <WorkspaceShell username={user.username} email={user.email}>
      {children}
    </WorkspaceShell>
  );
}
