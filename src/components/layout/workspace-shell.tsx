import type { ReactNode } from "react";
import Link from "next/link";
import { Brand } from "@/components/brand";
import { MobileNav } from "@/components/layout/mobile-nav";
import EnableNotifications from "@/components/notifications/EnableNotifications";
import { LogoutButton } from "@/app/dashboard/logout-button";

type WorkspaceShellProps = {
  username: string;
  email: string;
  children: ReactNode;
};

export function WorkspaceShell({ username, email, children }: WorkspaceShellProps) {
  const initial = username ? username.charAt(0).toUpperCase() : "U";

  return (
    <div className="min-h-dvh flex flex-col bg-slate-50">
      {/* Top Header */}
      <header
        className="glass-header sticky top-0 z-30 border-b border-slate-200/80 bg-white/85 shadow-2xs backdrop-blur-md"
        style={{ paddingTop: "env(safe-area-inset-top, 0px)" }}
      >
        <div className="mx-auto flex w-full max-w-5xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-6">
            <Brand href="/dashboard" withTagline={false} size="md" />

            {/* Desktop Quick Nav */}
            <nav className="hidden md:flex items-center gap-1.5 text-xs font-semibold text-slate-600">
              <Link
                href="/dashboard"
                className="rounded-lg px-2.5 py-1.5 hover:bg-slate-100 hover:text-slate-900 transition"
              >
                All Tasks
              </Link>
              <Link
                href="/dashboard?focus=attention"
                className="rounded-lg px-2.5 py-1.5 hover:bg-amber-50 hover:text-amber-800 transition"
              >
                Needs Attention
              </Link>
              <Link
                href="/dashboard?status=COMPLETED"
                className="rounded-lg px-2.5 py-1.5 hover:bg-emerald-50 hover:text-emerald-800 transition"
              >
                Completed
              </Link>
            </nav>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            {/* Reminders Toggle Button in Navbar (Click to toggle & register in DB) */}
            <EnableNotifications variant="button" />

            {/* User Profile Pill */}
            <div
              className="flex items-center gap-2 rounded-xl border border-slate-200/80 bg-white px-2.5 py-1 shadow-2xs"
              title={`${username} (${email})`}
            >
              <div className="flex h-6 w-6 items-center justify-center rounded-lg bg-indigo-100 text-xs font-bold text-indigo-700">
                {initial}
              </div>
              <span className="hidden max-w-28 truncate text-xs font-medium text-slate-700 lg:inline-block">
                {username}
              </span>
            </div>

            {/* Logout */}
            <LogoutButton />
          </div>
        </div>
      </header>

      {/* Main Workspace Body */}
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-5 sm:px-6 sm:py-8 pb-28 md:pb-12">
        {children}
      </main>

      {/* Mobile Floating Bottom Bar */}
      <MobileNav />
    </div>
  );
}
