"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import type { TaskStatus } from "@/generated/prisma/client";
import { Check, Clock, Play, Trash2, Loader2, AlertCircle } from "lucide-react";

type TaskActionsProps = {
  taskId: string;
  status: TaskStatus;
  title: string;
  layout?: "status" | "delete";
  tone?: "default" | "inverse";
};

const STATUS_OPTIONS: {
  value: TaskStatus;
  label: string;
  icon: typeof Clock;
  activeColor: string;
  inverseActiveColor: string;
}[] = [
  {
    value: "PENDING",
    label: "To Do",
    icon: Clock,
    activeColor: "bg-white text-slate-800 shadow-xs border border-slate-200/60",
    inverseActiveColor: "bg-white text-slate-900 shadow-sm",
  },
  {
    value: "IN_PROGRESS",
    label: "In Progress",
    icon: Play,
    activeColor: "bg-amber-500 text-white shadow-xs font-semibold",
    inverseActiveColor: "bg-amber-400 text-slate-950 font-bold",
  },
  {
    value: "COMPLETED",
    label: "Done",
    icon: Check,
    activeColor: "bg-emerald-600 text-white shadow-xs font-semibold",
    inverseActiveColor: "bg-emerald-400 text-slate-950 font-bold",
  },
];

export function TaskActions({
  taskId,
  status,
  title,
  layout = "status",
  tone = "default",
}: TaskActionsProps) {
  const router = useRouter();
  const [error, setError] = useState("");
  const [pendingStatus, setPendingStatus] = useState<TaskStatus | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const busy = pendingStatus !== null || isDeleting;

  async function handleStatusChange(nextStatus: TaskStatus) {
    if (nextStatus === status || busy) {
      return;
    }

    setError("");
    setPendingStatus(nextStatus);

    try {
      const response = await fetch(`/api/tasks/${taskId}/status`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: nextStatus }),
      });

      const data = await response.json();
      setPendingStatus(null);

      if (!response.ok) {
        setError(data.error ?? "Unable to update status");
        return;
      }

      router.refresh();
    } catch {
      setPendingStatus(null);
      setError("Network error while updating status");
    }
  }

  async function handleDelete() {
    if (!confirmDelete) {
      setConfirmDelete(true);
      return;
    }

    setError("");
    setIsDeleting(true);

    try {
      const response = await fetch(`/api/tasks/${taskId}`, { method: "DELETE" });
      const data = await response.json();
      setIsDeleting(false);

      if (!response.ok) {
        setError(data.error ?? "Unable to delete task");
        return;
      }

      router.push("/dashboard");
      router.refresh();
    } catch {
      setIsDeleting(false);
      setError("Failed to delete task");
    }
  }

  const inverse = tone === "inverse";

  if (layout === "delete") {
    return (
      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleDelete}
            disabled={busy}
            className={`inline-flex min-h-10 items-center justify-center gap-2 rounded-xl px-4 text-xs sm:text-sm font-semibold transition cursor-pointer disabled:opacity-60 ${
              confirmDelete
                ? "bg-rose-600 text-white hover:bg-rose-700 shadow-xs ring-2 ring-rose-400"
                : "border border-rose-200 bg-rose-50/60 text-rose-700 hover:bg-rose-100"
            }`}
          >
            {isDeleting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>Deleting...</span>
              </>
            ) : confirmDelete ? (
              <>
                <AlertCircle className="h-4 w-4" />
                <span>Click again to permanently delete</span>
              </>
            ) : (
              <>
                <Trash2 className="h-4 w-4" />
                <span>Delete Task</span>
              </>
            )}
          </button>

          {confirmDelete && (
            <button
              type="button"
              onClick={() => setConfirmDelete(false)}
              className="inline-flex min-h-10 items-center justify-center rounded-xl border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-600 hover:bg-slate-50 cursor-pointer"
            >
              Cancel
            </button>
          )}
        </div>

        {error && (
          <p className="flex items-center gap-1.5 text-xs font-medium text-rose-600" role="alert">
            <AlertCircle className="h-3.5 w-3.5" />
            {error}
          </p>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-1.5">
      <div
        role="group"
        aria-label={`Status for ${title}`}
        className={`grid grid-cols-3 gap-1 rounded-xl p-1 text-xs ${
          inverse ? "bg-white/10 backdrop-blur-sm" : "bg-slate-100/90"
        }`}
      >
        {STATUS_OPTIONS.map((option) => {
          const selected = (pendingStatus ?? status) === option.value;
          const isThisPending = pendingStatus === option.value;
          const Icon = option.icon;

          return (
            <button
              key={option.value}
              type="button"
              aria-pressed={selected}
              disabled={busy}
              onClick={() => handleStatusChange(option.value)}
              className={`flex min-h-8 sm:min-h-9 items-center justify-center gap-1.5 rounded-lg px-2 text-xs font-medium transition cursor-pointer disabled:opacity-60 ${
                selected
                  ? inverse
                    ? option.inverseActiveColor
                    : option.activeColor
                  : inverse
                    ? "text-slate-200 hover:bg-white/10 hover:text-white"
                    : "text-slate-600 hover:bg-white/60 hover:text-slate-900"
              }`}
            >
              {isThisPending ? (
                <Loader2 className="h-3 w-3 animate-spin" />
              ) : (
                <Icon className={`h-3 w-3 shrink-0 ${selected ? "stroke-[2.5]" : "stroke-[1.75]"}`} />
              )}
              <span className="truncate">{isThisPending ? "Saving" : option.label}</span>
            </button>
          );
        })}
      </div>

      {error && (
        <p
          className={`flex items-center gap-1 text-[11px] font-medium ${
            inverse ? "text-amber-200" : "text-rose-600"
          }`}
          role="alert"
        >
          <AlertCircle className="h-3 w-3 shrink-0" />
          {error}
        </p>
      )}
    </div>
  );
}

export function DeleteTaskButton({
  taskId,
  title,
  inverse = false,
  className = "",
}: {
  taskId: string;
  title: string;
  inverse?: boolean;
  className?: string;
}) {
  const router = useRouter();
  const [isDeleting, setIsDeleting] = useState(false);

  async function handleDelete(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();

    if (!window.confirm(`Delete "${title}"?`)) {
      return;
    }

    setIsDeleting(true);
    try {
      const response = await fetch(`/api/tasks/${taskId}`, { method: "DELETE" });
      if (response.ok) {
        router.refresh();
      } else {
        const data = await response.json();
        alert(data.error || "Failed to delete task");
        setIsDeleting(false);
      }
    } catch {
      alert("Network error while deleting task");
      setIsDeleting(false);
    }
  }

  return (
    <button
      type="button"
      onClick={handleDelete}
      disabled={isDeleting}
      aria-label={`Delete task: ${title}`}
      title="Delete task"
      className={`inline-flex h-8 w-8 items-center justify-center rounded-lg transition cursor-pointer ${
        inverse
          ? "text-slate-300 hover:bg-rose-500/25 hover:text-rose-200"
          : "text-slate-400 hover:bg-rose-50 hover:text-rose-600"
      } disabled:opacity-50 ${className}`}
    >
      {isDeleting ? (
        <Loader2 className="h-4 w-4 animate-spin text-rose-500" />
      ) : (
        <Trash2 className="h-4 w-4" />
      )}
    </button>
  );
}
