import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getCurrentUserFromCookie } from "@/lib/auth";
import { TaskForm } from "../task-form";

export const metadata: Metadata = {
  title: "Add Task",
};

export default async function NewTaskPage() {
  const session = await getCurrentUserFromCookie();

  if (!session) {
    redirect("/login");
  }

  return (
    <div className="mx-auto max-w-xl lg:max-w-3xl">
      {/* Back link */}
      <Link
        href="/dashboard"
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-indigo-600 transition"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        <span>Back to Tasks</span>
      </Link>

      <div className="mt-3 mb-6">
        <h1 className="font-heading text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
          Add New Task
        </h1>
        <p className="mt-1 text-xs sm:text-sm text-slate-500">
          Set your finish target and final cutoff deadline.
        </p>
      </div>

      <section className="rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 lg:p-10 shadow-xs">
        <TaskForm />
      </section>
    </div>
  );
}
