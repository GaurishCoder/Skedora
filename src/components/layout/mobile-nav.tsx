"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { CheckCircle2, Flame, LayoutList, Plus } from "lucide-react";

export function MobileNav() {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const isNew = pathname === "/dashboard/new";
  const isCompleted = searchParams?.get("status") === "COMPLETED";
  const isAttention = searchParams?.get("focus") === "attention";
  const isAllTasks = pathname === "/dashboard" && !isCompleted && !isAttention && !isNew;

  return (
    <nav
      aria-label="Mobile Navigation"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200/90 bg-white/95 backdrop-blur-md md:hidden shadow-lg"
      style={{ paddingBottom: "max(0.6rem, env(safe-area-inset-bottom, 0.6rem))" }}
    >
      <div className="mx-auto grid max-w-lg grid-cols-4 items-center px-3 pt-1.5">
        {/* All Tasks */}
        <Link
          href="/dashboard"
          className={`flex flex-col items-center justify-center gap-1 py-1 text-[11px] font-semibold transition active:scale-95 ${
            isAllTasks ? "text-indigo-600" : "text-slate-500 hover:text-slate-800"
          }`}
        >
          <LayoutList className={`h-5 w-5 ${isAllTasks ? "stroke-[2.5]" : "stroke-[1.75]"}`} />
          <span>Tasks</span>
        </Link>

        {/* Needs Attention */}
        <Link
          href="/dashboard?focus=attention"
          className={`flex flex-col items-center justify-center gap-1 py-1 text-[11px] font-semibold transition active:scale-95 ${
            isAttention ? "text-amber-600" : "text-slate-500 hover:text-slate-800"
          }`}
        >
          <Flame className={`h-5 w-5 ${isAttention ? "stroke-[2.5] text-amber-600" : "stroke-[1.75]"}`} />
          <span>Urgent</span>
        </Link>

        {/* Floating Add Task Button */}
        <div className="flex justify-center">
          <Link
            href="/dashboard/new"
            aria-label="Add new task"
            className="flex h-11 w-11 items-center justify-center rounded-full bg-indigo-600 text-white shadow-md shadow-indigo-500/30 transition-transform active:scale-90 hover:bg-indigo-700"
          >
            <Plus className="h-6 w-6 stroke-[2.5]" />
          </Link>
        </div>

        {/* Completed */}
        <Link
          href="/dashboard?status=COMPLETED"
          className={`flex flex-col items-center justify-center gap-1 py-1 text-[11px] font-semibold transition active:scale-95 ${
            isCompleted ? "text-emerald-600" : "text-slate-500 hover:text-slate-800"
          }`}
        >
          <CheckCircle2 className={`h-5 w-5 ${isCompleted ? "stroke-[2.5] text-emerald-600" : "stroke-[1.75]"}`} />
          <span>Done</span>
        </Link>
      </div>
    </nav>
  );
}
