import type { TaskPriority, TaskStatus } from "@/generated/prisma/client";

export const TASK_STATUSES: TaskStatus[] = ["PENDING", "IN_PROGRESS", "COMPLETED"];
export const TASK_PRIORITIES: TaskPriority[] = ["LOW", "MEDIUM", "HIGH"];

export function formatDeadline(value: Date | string) {
  return new Date(value).toLocaleString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

export function formatDeadlineShort(value: Date | string) {
  const d = new Date(value);
  const now = new Date();
  const isToday = d.toDateString() === now.toDateString();

  const tomorrow = new Date();
  tomorrow.setDate(now.getDate() + 1);
  const isTomorrow = d.toDateString() === tomorrow.toDateString();

  const timeStr = d.toLocaleTimeString(undefined, {
    hour: "numeric",
    minute: "2-digit",
  });

  if (isToday) return `Today, ${timeStr}`;
  if (isTomorrow) return `Tomorrow, ${timeStr}`;

  return `${d.toLocaleDateString(undefined, { month: "short", day: "numeric" })}, ${timeStr}`;
}

export function toDateTimeLocalValue(value: Date | string) {
  const date = new Date(value);
  const pad = (part: number) => String(part).padStart(2, "0");

  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

export function statusLabel(status: TaskStatus) {
  if (status === "IN_PROGRESS") {
    return "In Progress";
  }
  if (status === "COMPLETED") {
    return "Completed";
  }
  return "Pending";
}

export function priorityLabel(priority: TaskPriority) {
  return priority.charAt(0) + priority.slice(1).toLowerCase();
}

export function statusClassName(status: TaskStatus) {
  if (status === "COMPLETED") {
    return "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200";
  }
  if (status === "IN_PROGRESS") {
    return "bg-amber-50 text-amber-700 ring-1 ring-amber-200";
  }
  return "bg-slate-100 text-slate-700 ring-1 ring-slate-200";
}

export function priorityClassName(priority: TaskPriority) {
  if (priority === "HIGH") {
    return "bg-rose-50 text-rose-700 ring-1 ring-rose-200";
  }
  if (priority === "MEDIUM") {
    return "bg-amber-50 text-amber-700 ring-1 ring-amber-200";
  }
  return "bg-slate-100 text-slate-600 ring-1 ring-slate-200";
}

const MINUTE_MS = 60 * 1000;
const HOUR_MS = 60 * MINUTE_MS;
const DAY_MS = 24 * HOUR_MS;

type DeadlineTask = {
  status: TaskStatus;
  priority: TaskPriority;
  workDeadline: Date | string;
  taskDeadline: Date | string;
};

export function formatRelative(value: Date | string) {
  const diffMs = new Date(value).getTime() - Date.now();
  const past = diffMs < 0;
  const abs = Math.abs(diffMs);

  if (abs < MINUTE_MS) {
    return "just now";
  }

  let phrase: string;
  if (abs < HOUR_MS) {
    const minutes = Math.max(1, Math.round(abs / MINUTE_MS));
    phrase = `${minutes} min`;
  } else if (abs < DAY_MS) {
    const hours = Math.max(1, Math.round(abs / HOUR_MS));
    phrase = hours === 1 ? "1 hour" : `${hours} hrs`;
  } else {
    const days = Math.max(1, Math.round(abs / DAY_MS));
    phrase = days === 1 ? "1 day" : `${days} days`;
  }

  return past ? `${phrase} ago` : `in ${phrase}`;
}

export function formatBufferSpan(workDeadline: Date | string, taskDeadline: Date | string) {
  const diffMs = new Date(taskDeadline).getTime() - new Date(workDeadline).getTime();
  if (diffMs <= 0) return "No buffer";

  const minutes = Math.round(diffMs / MINUTE_MS);
  if (minutes < 60) return `${minutes}m safety buffer`;

  const hours = Math.round(diffMs / HOUR_MS);
  if (hours < 24) return `${hours}h safety buffer`;

  const days = Math.round(diffMs / DAY_MS);
  return `${days}d safety buffer`;
}

export function isTaskOverdue(task: Pick<DeadlineTask, "status" | "taskDeadline">) {
  return task.status !== "COMPLETED" && new Date(task.taskDeadline).getTime() < Date.now();
}

export function isWorkDeadlineMissed(task: Pick<DeadlineTask, "status" | "workDeadline" | "taskDeadline">) {
  const now = Date.now();
  return (
    task.status !== "COMPLETED" &&
    new Date(task.workDeadline).getTime() < now &&
    new Date(task.taskDeadline).getTime() >= now
  );
}

export function isDueWithinDay(task: Pick<DeadlineTask, "status" | "taskDeadline">) {
  if (task.status === "COMPLETED") {
    return false;
  }
  const diff = new Date(task.taskDeadline).getTime() - Date.now();
  return diff >= 0 && diff <= DAY_MS;
}

export function getTaskUrgencyPhase(task: DeadlineTask): {
  phase: "completed" | "overdue" | "buffer_breach" | "due_soon" | "on_track";
  label: string;
  badgeClass: string;
} {
  if (task.status === "COMPLETED") {
    return {
      phase: "completed",
      label: "Completed",
      badgeClass: "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200",
    };
  }

  const now = Date.now();
  const taskDue = new Date(task.taskDeadline).getTime();
  const workDue = new Date(task.workDeadline).getTime();

  if (taskDue < now) {
    return {
      phase: "overdue",
      label: "Hard Deadline Missed",
      badgeClass: "bg-rose-100 text-rose-800 ring-1 ring-rose-300 font-semibold animate-pulse",
    };
  }

  if (workDue < now) {
    return {
      phase: "buffer_breach",
      label: "In Safety Buffer Zone",
      badgeClass: "bg-amber-100 text-amber-800 ring-1 ring-amber-300 font-medium",
    };
  }

  if (taskDue - now <= DAY_MS) {
    return {
      phase: "due_soon",
      label: "Due in < 24 Hours",
      badgeClass: "bg-indigo-50 text-indigo-700 ring-1 ring-indigo-200",
    };
  }

  return {
    phase: "on_track",
    label: "On Track",
    badgeClass: "bg-slate-100 text-slate-700 ring-1 ring-slate-200",
  };
}

export function attentionReason(task: DeadlineTask) {
  if (task.status === "COMPLETED") {
    return null;
  }

  const now = Date.now();
  const taskDue = new Date(task.taskDeadline).getTime();
  const workDue = new Date(task.workDeadline).getTime();

  if (taskDue < now) {
    return "Final deadline overdue";
  }

  if (workDue < now) {
    return "Work target passed · In buffer";
  }

  if (taskDue - now <= DAY_MS) {
    return "Due within 24h";
  }

  if (task.priority === "HIGH") {
    return "High priority";
  }

  return null;
}

export function isAttentionTask(task: DeadlineTask) {
  return attentionReason(task) !== null;
}

export function attentionRank(task: DeadlineTask) {
  if (task.status === "COMPLETED") {
    return 50;
  }

  const now = Date.now();
  const taskDue = new Date(task.taskDeadline).getTime();
  const workDue = new Date(task.workDeadline).getTime();

  if (taskDue < now) {
    return 0; // Highest urgency: overdue hard deadline
  }

  if (workDue < now) {
    return 1; // High urgency: work target passed, consuming buffer
  }

  if (taskDue - now <= DAY_MS) {
    return 2; // Due within a day
  }

  if (task.priority === "HIGH") {
    return 3;
  }

  if (task.status === "IN_PROGRESS") {
    return 4;
  }

  return 5;
}

export function compareByUrgency<T extends DeadlineTask>(a: T, b: T) {
  const rank = attentionRank(a) - attentionRank(b);

  if (rank !== 0) {
    return rank;
  }

  return new Date(a.taskDeadline).getTime() - new Date(b.taskDeadline).getTime();
}
