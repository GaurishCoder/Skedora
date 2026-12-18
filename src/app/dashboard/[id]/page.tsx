import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { getCurrentUserFromCookie } from "@/lib/auth";
import {
  formatBufferSpan,
  formatDeadline,
  formatRelative,
  getTaskUrgencyPhase,
  priorityLabel,
  statusLabel,
} from "@/lib/task-display";
import { findOwnedTask } from "@/lib/tasks";
import { TaskActions } from "../task-actions";
import { TaskForm } from "../task-form";
import {
  ArrowLeft,
  Calendar,
  Clock,
  Flame,
  Sparkles,
  Feather,
  AlertTriangle,
  CheckCircle2,
  Trash2,
} from "lucide-react";

type TaskPageProps = {
  params: Promise<{ id: string }>;
};

export const metadata: Metadata = {
  title: "Edit Task Details",
};

export default async function TaskPage({ params }: TaskPageProps) {
  const session = await getCurrentUserFromCookie();

  if (!session) {
    redirect("/login");
  }

  const { id } = await params;
  const task = await findOwnedTask(id, session.userId);

  if (!task) {
    notFound();
  }

  const completed = task.status === "COMPLETED";
  const now = Date.now();
  const workTime = new Date(task.workDeadline).getTime();
  const taskTime = new Date(task.taskDeadline).getTime();
  const workPast = !completed && workTime < now;
  const taskPast = !completed && taskTime < now;
  const inBuffer = !completed && workPast && !taskPast;

  const bufferSpan = formatBufferSpan(task.workDeadline, task.taskDeadline);
  const urgency = getTaskUrgencyPhase(task);

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      {/* Back button */}
      <div>
        <Link
          href="/dashboard"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-indigo-600 transition"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to All Tasks</span>
        </Link>
      </div>

      {/* Task Header Card */}
      <section className="rounded-2xl border border-slate-200/90 bg-white p-5 sm:p-6 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span
              className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${
                completed
                  ? "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200"
                  : task.status === "IN_PROGRESS"
                    ? "bg-amber-50 text-amber-700 ring-1 ring-amber-200"
                    : "bg-slate-100 text-slate-700"
              }`}
            >
              {statusLabel(task.status)}
            </span>

            <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-700">
              {task.priority === "HIGH" ? (
                <Flame className="h-3 w-3 text-rose-600" />
              ) : task.priority === "MEDIUM" ? (
                <Sparkles className="h-3 w-3 text-amber-600" />
              ) : (
                <Feather className="h-3 w-3 text-slate-500" />
              )}
              {priorityLabel(task.priority)} Priority
            </span>

            <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${urgency.badgeClass}`}>
              {urgency.label}
            </span>
          </div>

          <span className="text-xs font-medium text-slate-500">{bufferSpan}</span>
        </div>

        <h1
          className={`mt-3 font-heading text-2xl sm:text-3xl font-extrabold tracking-tight ${
            completed ? "text-slate-400 line-through" : "text-slate-900"
          }`}
        >
          {task.title}
        </h1>

        {task.description && (
          <p className="mt-2 text-xs sm:text-sm leading-relaxed text-slate-600">
            {task.description}
          </p>
        )}

        {/* Dual Deadline Highlight Panel */}
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          <div
            className={`rounded-xl p-3.5 border ${
              workPast ? "border-amber-200 bg-amber-50/50" : "border-indigo-100 bg-indigo-50/40"
            }`}
          >
            <div className="flex items-center gap-1.5 text-xs font-bold text-indigo-900 uppercase tracking-wider">
              <Clock className="h-3.5 w-3.5 text-indigo-600" />
              <span>Target Finish (Work Deadline)</span>
            </div>
            <p className="mt-1 text-sm font-bold text-slate-900">{formatDeadline(task.workDeadline)}</p>
            <p className={`mt-0.5 text-xs ${workPast ? "text-amber-800 font-semibold" : "text-slate-500"}`}>
              {formatRelative(task.workDeadline)}
            </p>
          </div>

          <div
            className={`rounded-xl p-3.5 border ${
              taskPast ? "border-rose-200 bg-rose-50/50" : "border-slate-200 bg-slate-50/80"
            }`}
          >
            <div className="flex items-center gap-1.5 text-xs font-bold text-rose-900 uppercase tracking-wider">
              <Calendar className="h-3.5 w-3.5 text-rose-600" />
              <span>Final Cutoff (Task Deadline)</span>
            </div>
            <p className="mt-1 text-sm font-bold text-slate-900">{formatDeadline(task.taskDeadline)}</p>
            <p className={`mt-0.5 text-xs ${taskPast ? "text-rose-700 font-semibold" : "text-slate-500"}`}>
              {formatRelative(task.taskDeadline)}
            </p>
          </div>
        </div>

        {/* Quick Status Bar */}
        <div className="mt-4 pt-4 border-t border-slate-100">
          <div className="w-full sm:max-w-xs">
            <TaskActions taskId={task.id} status={task.status} title={task.title} />
          </div>
        </div>
      </section>

      {/* Edit Form Section */}
      <section className="rounded-2xl border border-slate-200/90 bg-white p-5 sm:p-7 shadow-xs">
        <h2 className="font-heading text-lg font-bold text-slate-900">Edit Task Details</h2>
        <p className="mt-0.5 text-xs text-slate-500 mb-5">
          Adjust deadlines, priorities, or update description criteria. Reminders will reschedule automatically.
        </p>
        <TaskForm task={task} />
      </section>

      {/* Danger Zone: Delete */}
      <section className="rounded-2xl border border-rose-200 bg-rose-50/40 p-5 shadow-xs">
        <div className="flex items-start gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-rose-100 text-rose-700">
            <Trash2 className="h-4 w-4" />
          </div>
          <div className="flex-1">
            <h2 className="text-sm font-bold text-slate-900">Delete this Task</h2>
            <p className="mt-0.5 text-xs text-slate-600 leading-relaxed">
              Permanently delete this task.
            </p>
            <div className="mt-3">
              <TaskActions taskId={task.id} status={task.status} title={task.title} layout="delete" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
