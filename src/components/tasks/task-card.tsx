import Link from "next/link";
import type { ReactNode } from "react";
import type { TaskPriority, TaskStatus } from "@/generated/prisma/client";
import { TaskActions, DeleteTaskButton } from "@/app/dashboard/task-actions";
import {
  attentionReason,
  formatBufferSpan,
  formatDeadlineShort,
  formatRelative,
  getTaskUrgencyPhase,
  priorityLabel,
  statusLabel,
} from "@/lib/task-display";
import {
  Calendar,
  Clock,
  Flame,
  ShieldAlert,
  ArrowRight,
  Sparkles,
  Feather,
  CheckCircle2,
  ChevronRight,
} from "lucide-react";

type TaskCardTask = {
  id: string;
  title: string;
  description: string | null;
  workDeadline: Date;
  taskDeadline: Date;
  status: TaskStatus;
  priority: TaskPriority;
};

type TaskCardProps = {
  task: TaskCardTask;
  featured?: boolean;
};

export function TaskCard({ task, featured = false }: TaskCardProps) {
  const reason = attentionReason(task);
  const completed = task.status === "COMPLETED";
  const now = Date.now();
  const workTime = new Date(task.workDeadline).getTime();
  const taskTime = new Date(task.taskDeadline).getTime();

  const workPast = !completed && workTime < now;
  const taskPast = !completed && taskTime < now;
  const inBufferZone = !completed && workPast && !taskPast;

  const bufferText = formatBufferSpan(task.workDeadline, task.taskDeadline);
  const urgency = getTaskUrgencyPhase(task);

  // Featured Hero Card (Top Priority / Up Next)
  if (featured) {
    return (
      <article className="relative overflow-hidden rounded-3xl bg-linear-to-br from-slate-900 via-indigo-950 to-slate-900 p-5 sm:p-7 text-white shadow-xl ring-1 ring-white/10 transition hover:shadow-2xl">
        {/* Ambient background glow */}
        <div
          aria-hidden
          className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-indigo-500/15 blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -left-20 -bottom-20 h-64 w-64 rounded-full bg-rose-500/10 blur-3xl"
        />

        <div className="relative z-10">
          <div className="flex flex-wrap items-center justify-between gap-2.5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-500/20 px-3 py-1 text-xs font-bold tracking-wide uppercase text-indigo-300 ring-1 ring-indigo-400/30">
              <Sparkles className="h-3.5 w-3.5" />
              Focus Target · Up Next
            </span>

            <div className="flex flex-wrap items-center gap-2">
              <PriorityBadge priority={task.priority} inverse />
              <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-xs font-medium text-slate-200">
                {statusLabel(task.status)}
              </span>
              <DeleteTaskButton taskId={task.id} title={task.title} inverse />
            </div>
          </div>

          <h2 className="mt-3.5 font-heading text-2xl sm:text-3xl font-extrabold leading-tight tracking-tight text-white">
            <Link
              href={`/dashboard/${task.id}`}
              className="hover:text-indigo-200 transition underline-offset-4 hover:underline"
            >
              {task.title}
            </Link>
          </h2>

          {task.description && (
            <p className="mt-2 line-clamp-2 max-w-2xl text-xs sm:text-sm leading-relaxed text-slate-300">
              {task.description}
            </p>
          )}

          {/* Dual Deadline Visual Timeline Box */}
          <div className="mt-5 rounded-2xl bg-white/10 p-3.5 sm:p-4 backdrop-blur-md ring-1 ring-white/10">
            <div className="grid gap-3 sm:grid-cols-2">
              <DeadlineBox
                label="Target Finish (Work Deadline)"
                value={task.workDeadline}
                past={workPast}
                inverse
                isTarget
              />
              <DeadlineBox
                label="Final Cutoff (Task Deadline)"
                value={task.taskDeadline}
                past={taskPast}
                inverse
                isCutoff
              />
            </div>

            {/* Safety Buffer Indicator */}
            <div className="mt-3 flex items-center justify-between rounded-xl bg-black/25 px-3 py-2 text-xs text-slate-300">
              <span className="flex items-center gap-1.5 font-medium">
                <Clock className="h-3.5 w-3.5 text-indigo-300" />
                {bufferText}
              </span>
              <span
                className={`font-semibold ${
                  inBufferZone
                    ? "text-amber-300 animate-pulse"
                    : taskPast
                      ? "text-rose-300"
                      : "text-emerald-300"
                }`}
              >
                {inBufferZone
                  ? "⚠️ In safety buffer! Finish before cutoff"
                  : taskPast
                    ? "Overdue"
                    : "Target on schedule"}
              </span>
            </div>
          </div>

          <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="w-full sm:max-w-xs">
              <TaskActions
                taskId={task.id}
                status={task.status}
                title={task.title}
                tone="inverse"
              />
            </div>

            <div className="flex items-center gap-2">
              <Link
                href={`/dashboard/${task.id}`}
                className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-xl bg-white/15 px-4 text-xs font-semibold text-white transition hover:bg-white/25 active:bg-white/30"
              >
                <span>View & Edit</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </article>
    );
  }

  // Standard Task Card
  return (
    <article
      className={`group relative overflow-hidden rounded-2xl border bg-white p-4 sm:p-5 shadow-xs transition hover:shadow-md ${
        completed
          ? "border-slate-200/60 bg-slate-50/50 opacity-80"
          : inBufferZone
            ? "border-amber-300/80 bg-linear-to-r from-amber-50/20 via-white to-white"
            : taskPast
              ? "border-rose-300 bg-linear-to-r from-rose-50/20 via-white to-white"
              : "border-slate-200/90 hover:border-indigo-300/80"
      }`}
    >
      {/* Top Meta Row */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          {reason && !completed && (
            <span
              className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                taskPast
                  ? "bg-rose-100 text-rose-800 ring-1 ring-rose-200"
                  : inBufferZone
                    ? "bg-amber-100 text-amber-800 ring-1 ring-amber-200"
                    : "bg-indigo-50 text-indigo-700 ring-1 ring-indigo-200"
              }`}
            >
              <ShieldAlert className="h-3 w-3 shrink-0" />
              {reason}
            </span>
          )}

          <PriorityBadge priority={task.priority} />
          <span
            className={`rounded-full px-2 py-0.5 text-[11px] font-medium ${
              completed
                ? "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200"
                : "bg-slate-100 text-slate-600"
            }`}
          >
            {statusLabel(task.status)}
          </span>
        </div>

        {/* Buffer Badge & Delete Action */}
        <div className="flex items-center gap-1">
          <span className="text-[11px] font-medium text-slate-500 hidden sm:inline-block">
            {bufferText}
          </span>
          <DeleteTaskButton taskId={task.id} title={task.title} />
        </div>
      </div>

      {/* Task Title & Description */}
      <div className="mt-3">
        <h2
          className={`font-heading text-base sm:text-lg font-bold leading-snug tracking-tight ${
            completed
              ? "text-slate-400 line-through decoration-slate-300"
              : "text-slate-900 group-hover:text-indigo-600 transition-colors"
          }`}
        >
          <Link href={`/dashboard/${task.id}`} className="hover:underline">
            {task.title}
          </Link>
        </h2>

        {task.description && (
          <p
            className={`mt-1.5 line-clamp-2 text-xs sm:text-sm leading-relaxed ${
              completed ? "text-slate-400" : "text-slate-600"
            }`}
          >
            {task.description}
          </p>
        )}
      </div>

      {/* Dual Deadlines Grid */}
      <dl className="mt-4 grid gap-2.5 sm:grid-cols-2">
        <DeadlineBox
          label="Target Finish"
          value={task.workDeadline}
          past={workPast}
          muted={completed}
          isTarget
        />
        <DeadlineBox
          label="Final Cutoff"
          value={task.taskDeadline}
          past={taskPast}
          muted={completed}
          isCutoff
        />
      </dl>

      {/* Bottom Actions Row */}
      <div className="mt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pt-3 border-t border-slate-100">
        <div className="w-full sm:max-w-xs">
          <TaskActions taskId={task.id} status={task.status} title={task.title} />
        </div>

        <div className="flex items-center justify-end gap-2">
          <Link
            href={`/dashboard/${task.id}`}
            className="inline-flex items-center justify-end gap-1 text-xs font-semibold text-indigo-600 hover:text-indigo-700 py-1"
          >
            <span>Details</span>
            <ChevronRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}

function DeadlineBox({
  label,
  value,
  past,
  muted = false,
  inverse = false,
  isTarget = false,
  isCutoff = false,
}: {
  label: string;
  value: Date;
  past: boolean;
  muted?: boolean;
  inverse?: boolean;
  isTarget?: boolean;
  isCutoff?: boolean;
}) {
  return (
    <div
      className={`rounded-xl p-2.5 sm:p-3 transition ${
        inverse
          ? "bg-white/10 ring-1 ring-white/10"
          : isCutoff && past
            ? "bg-rose-50/80 ring-1 ring-rose-200"
            : isTarget && past
              ? "bg-amber-50/80 ring-1 ring-amber-200"
              : "bg-slate-50 ring-1 ring-slate-200/70"
      }`}
    >
      <dt
        className={`flex items-center gap-1.5 text-[10px] sm:text-xs font-bold tracking-wider uppercase ${
          inverse
            ? "text-slate-300"
            : isCutoff
              ? "text-rose-700"
              : "text-indigo-700"
        }`}
      >
        {isCutoff ? (
          <Calendar className="h-3 w-3 shrink-0" />
        ) : (
          <Clock className="h-3 w-3 shrink-0" />
        )}
        <span>{label}</span>
      </dt>

      <dd
        className={`mt-1 text-xs sm:text-sm font-semibold tracking-tight ${
          muted
            ? "text-slate-400"
            : inverse
              ? "text-white"
              : past
                ? isCutoff
                  ? "text-rose-700"
                  : "text-amber-800"
                : "text-slate-900"
        }`}
      >
        {formatDeadlineShort(value)}
      </dd>

      <dd
        className={`text-[11px] sm:text-xs mt-0.5 ${
          inverse
            ? "text-slate-300"
            : past
              ? isCutoff
                ? "text-rose-600 font-medium"
                : "text-amber-700 font-medium"
              : "text-slate-500"
        }`}
      >
        {formatRelative(value)}
      </dd>
    </div>
  );
}

function PriorityBadge({
  priority,
  inverse = false,
}: {
  priority: TaskPriority;
  inverse?: boolean;
}) {
  if (priority === "HIGH") {
    return (
      <span
        className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-bold ${
          inverse
            ? "bg-rose-500/25 text-rose-300 ring-1 ring-rose-400/40"
            : "bg-rose-50 text-rose-700 ring-1 ring-rose-200"
        }`}
      >
        <Flame className="h-3 w-3 shrink-0 text-rose-500" />
        <span>High Priority</span>
      </span>
    );
  }

  if (priority === "MEDIUM") {
    return (
      <span
        className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium ${
          inverse
            ? "bg-amber-500/20 text-amber-200 ring-1 ring-amber-400/30"
            : "bg-amber-50 text-amber-700 ring-1 ring-amber-200"
        }`}
      >
        <Sparkles className="h-3 w-3 shrink-0 text-amber-500" />
        <span>Medium</span>
      </span>
    );
  }

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium ${
        inverse
          ? "bg-white/10 text-slate-300"
          : "bg-slate-100 text-slate-600"
      }`}
    >
      <Feather className="h-3 w-3 shrink-0 text-slate-400" />
      <span>Low</span>
    </span>
  );
}
