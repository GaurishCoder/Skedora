import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import ServiceWorkerProvider from "@/components/providers/ServiceWorkerProvider";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-heading",
});

export const metadata: Metadata = {
  title: {
    default: "Skedora · Dual-Deadline Productivity & Task Scheduler",
    template: "%s · Skedora",
  },
  description:
    "Master your schedule with dual deadlines: set a target finish time to protect your work, and an absolute cutoff to never miss a due date. Automated Web Push reminders powered by BullMQ and Redis.",
  keywords: [
    "task manager",
    "dual deadline",
    "productivity",
    "scheduler",
    "reminders",
    "push notifications",
    "focus",
  ],
  authors: [{ name: "Skedora" }],
  icons: {
    icon: "public\Glossy Calendar Checklist with Bell.png",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
  themeColor: "#4f46e5",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${plusJakarta.variable}`} suppressHydrationWarning>
      <body className="min-h-dvh bg-slate-50 font-sans text-slate-900 antialiased selection:bg-indigo-500/20 selection:text-indigo-900">
        <ServiceWorkerProvider />
        {children}
      </body>
    </html>
  );
}
