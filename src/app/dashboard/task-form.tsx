"use client";

import { useRouter } from "next/navigation";
import { FormEvent, useEffect, useState } from "react";
import type { Task, TaskPriority, TaskStatus } from "@/generated/prisma/client";
import { primaryButtonClass, secondaryButtonClass } from "@/components/ui";
import { TASK_PRIORITIES, priorityLabel, toDateTimeLocalValue } from "@/lib/task-display";
import {
  checkPushAndDbStatus,
  isPushSupported,
  registerPushInDb,
} from "@/lib/push-client";
import Link from "next/link";
import {
  Calendar,
  Clock,
  Flame,
  Sparkles,
  Feather,
  AlertCircle,
  Loader2,
  Check,
  AlertTriangle,
} from "lucide-react";

type TaskFormProps = {
  task?: Task;
};

export function TaskForm({ task }: TaskFormProps) {
  const router = useRouter();
  const [error, setError] = useState("");
  const [notificationWarning, setNotificationWarning] = useState("");
  const [pendingFormData, setPendingFormData] = useState<FormData | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const isEditing = Boolean(task);

  // Controlled deadlines for live buffer calculation
  const [workDeadlineVal, setWorkDeadlineVal] = useState(
    task ? toDateTimeLocalValue(task.workDeadline) : ""
  );
  const [taskDeadlineVal, setTaskDeadlineVal] = useState(
    task ? toDateTimeLocalValue(task.taskDeadline) : ""
  );
  const [selectedPriority, setSelectedPriority] = useState<TaskPriority>(
    task?.priority ?? "MEDIUM"
  );

  // Buffer calculation
  const [bufferText, setBufferText] = useState<string | null>(null);
  const [isOrderInvalid, setIsOrderInvalid] = useState(false);

  useEffect(() => {
    if (!workDeadlineVal || !taskDeadlineVal) {
      setBufferText(null);
      setIsOrderInvalid(false);
      return;
    }

    const workTime = new Date(workDeadlineVal).getTime();
    const taskTime = new Date(taskDeadlineVal).getTime();

    if (workTime > taskTime) {
      setIsOrderInvalid(true);
      setBufferText("Work deadline cannot be after the final deadline");
      return;
    }

    setIsOrderInvalid(false);
    const diffMs = taskTime - workTime;
    const minutes = Math.round(diffMs / (60 * 1000));
    const hours = Math.round(diffMs / (60 * 60 * 1000));
    const days = Math.round(diffMs / (24 * 60 * 60 * 1000));

    if (diffMs === 0) {
      setBufferText("0m buffer (Target matches cutoff)");
    } else if (minutes < 60) {
      setBufferText(`${minutes}m safety buffer`);
    } else if (hours < 24) {
      setBufferText(`${hours}h safety buffer`);
    } else {
      setBufferText(`${days}d safety buffer`);
    }
  }, [workDeadlineVal, taskDeadlineVal]);

  // Actual task creation/update function
  async function executeSaveTask(formData: FormData) {
    setIsSubmitting(true);
    setError("");

    const payload = {
      title: formData.get("title"),
      description: formData.get("description"),
      workDeadline: workDeadlineVal,
      taskDeadline: taskDeadlineVal,
      status: task ? task.status : ("PENDING" as TaskStatus),
      priority: selectedPriority,
    };

    try {
      const response = await fetch(isEditing ? `/api/tasks/${task?.id}` : "/api/tasks", {
        method: isEditing ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await response.json();
      setIsSubmitting(false);

      if (!response.ok) {
        setError(data.error ?? "Unable to save task");
        return;
      }

      router.push("/dashboard");
      router.refresh();
    } catch {
      setIsSubmitting(false);
      setError("An unexpected error occurred. Please try again.");
    }
  }

  // Handle form submit: Check whether notifications are on or not
  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setNotificationWarning("");

    if (isOrderInvalid) {
      setError("Work deadline must be on or before the final task deadline.");
      return;
    }

    const formData = new FormData(event.currentTarget);

    // Check whether notification is on or not
    const isSupported = isPushSupported();
    let isNotificationOn = false;

    if (isSupported && typeof Notification !== "undefined") {
      if (Notification.permission === "granted") {
        const pushStatus = await checkPushAndDbStatus();
        isNotificationOn = pushStatus.isLocalSubscribed;
      }
    }

    // If notification is not on, give a message about it
    if (!isNotificationOn) {
      setPendingFormData(formData);
      setNotificationWarning(
        "Notification is currently OFF in your browser. Reminders will not pop up unless enabled in the navbar."
      );
      return;
    }

    // If notifications are on, save task directly
    await executeSaveTask(formData);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5 lg:space-y-6">
      {/* Title */}
      <div>
        <label
          htmlFor="task-title"
          className="block text-xs sm:text-sm lg:text-base font-semibold text-slate-900"
        >
          Task Title <span className="text-rose-500">*</span>
        </label>
        <input
          id="task-title"
          name="title"
          required
          maxLength={120}
          defaultValue={task?.title}
          placeholder="e.g., Finalize presentation slides"
          className="mt-1.5 w-full rounded-xl border border-slate-200/90 bg-white px-3.5 py-2.5 sm:px-4 sm:py-3 text-xs sm:text-sm lg:text-base text-slate-900 shadow-2xs outline-hidden transition placeholder:text-slate-400 focus:border-indigo-600 focus:ring-3 focus:ring-indigo-500/15"
        />
      </div>

      {/* Description */}
      <div>
        <label
          htmlFor="task-desc"
          className="block text-xs sm:text-sm lg:text-base font-semibold text-slate-900"
        >
          Description <span className="text-xs font-normal text-slate-400">(Optional)</span>
        </label>
        <textarea
          id="task-desc"
          name="description"
          rows={3}
          maxLength={2000}
          defaultValue={task?.description ?? ""}
          placeholder="Add details, notes, or checklist items..."
          className="mt-1.5 w-full rounded-xl border border-slate-200/90 bg-white px-3.5 py-2.5 sm:px-4 sm:py-3 text-xs sm:text-sm lg:text-base text-slate-900 shadow-2xs outline-hidden transition placeholder:text-slate-400 focus:border-indigo-600 focus:ring-3 focus:ring-indigo-500/15"
        />
      </div>

      {/* Dual Deadlines (Bigger 2-column layout on large screens) */}
      <div className="grid gap-3.5 sm:grid-cols-2 sm:gap-4 lg:gap-6">
        <div>
          <label
            htmlFor="work-deadline"
            className="flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-indigo-900"
          >
            <Clock className="h-4 w-4 text-indigo-600" />
            <span>Work Deadline (Target)</span>
          </label>
          <input
            id="work-deadline"
            name="workDeadline"
            type="datetime-local"
            required
            value={workDeadlineVal}
            onChange={(e) => setWorkDeadlineVal(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-slate-200/90 bg-white px-3.5 py-2.5 sm:px-4 sm:py-3 text-xs sm:text-sm lg:text-base font-medium text-slate-800 shadow-2xs outline-hidden focus:border-indigo-600 focus:ring-3 focus:ring-indigo-500/15"
          />
        </div>

        <div>
          <label
            htmlFor="task-deadline"
            className="flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-rose-900"
          >
            <Calendar className="h-4 w-4 text-rose-600" />
            <span>Task Deadline (Final Cutoff)</span>
          </label>
          <input
            id="task-deadline"
            name="taskDeadline"
            type="datetime-local"
            required
            value={taskDeadlineVal}
            onChange={(e) => setTaskDeadlineVal(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-slate-200/90 bg-white px-3.5 py-2.5 sm:px-4 sm:py-3 text-xs sm:text-sm lg:text-base font-medium text-slate-800 shadow-2xs outline-hidden focus:border-rose-600 focus:ring-3 focus:ring-rose-500/15"
          />
        </div>
      </div>

      {/* Live Safety Buffer Indicator */}
      {bufferText && (
        <div
          className={`flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs sm:text-sm font-semibold ${
            isOrderInvalid
              ? "bg-rose-50 text-rose-800 border border-rose-200"
              : "bg-emerald-50 text-emerald-800 border border-emerald-200"
          }`}
        >
          {isOrderInvalid ? (
            <AlertCircle className="h-4 w-4 shrink-0 text-rose-600" />
          ) : (
            <Check className="h-4 w-4 shrink-0 text-emerald-600" />
          )}
          <span>{bufferText}</span>
        </div>
      )}

      {/* Priority Selector */}
      <div>
        <label className="block text-xs sm:text-sm lg:text-base font-semibold text-slate-900 mb-2">
          Priority
        </label>
        <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
          {TASK_PRIORITIES.map((priority) => {
            const isSelected = selectedPriority === priority;
            return (
              <button
                key={priority}
                type="button"
                onClick={() => setSelectedPriority(priority)}
                className={`flex min-h-11 sm:min-h-12 items-center justify-center gap-2 rounded-xl border px-3 py-2 text-xs sm:text-sm font-semibold transition cursor-pointer ${
                  isSelected
                    ? priority === "HIGH"
                      ? "border-rose-300 bg-rose-50 text-rose-800 ring-2 ring-rose-400/20"
                      : priority === "MEDIUM"
                        ? "border-amber-300 bg-amber-50 text-amber-800 ring-2 ring-amber-400/20"
                        : "border-slate-300 bg-slate-100 text-slate-800 ring-2 ring-slate-400/20"
                    : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                }`}
              >
                {priority === "HIGH" ? (
                  <Flame className="h-4 w-4 text-rose-600" />
                ) : priority === "MEDIUM" ? (
                  <Sparkles className="h-4 w-4 text-amber-600" />
                ) : (
                  <Feather className="h-4 w-4 text-slate-500" />
                )}
                <span>{priorityLabel(priority)}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Notification Check Message */}
      {notificationWarning && (
        <div className="rounded-xl border border-amber-200 bg-amber-50/90 p-3.5 text-xs sm:text-sm text-amber-900 flex items-start gap-3">
          <AlertTriangle className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
          <div className="flex-1">
            <p className="font-semibold">{notificationWarning}</p>
            <div className="mt-2.5 flex items-center gap-2">
              <button
                type="button"
                onClick={async () => {
                  await registerPushInDb();
                  setNotificationWarning("");
                  if (pendingFormData) {
                    await executeSaveTask(pendingFormData);
                  }
                }}
                className="rounded-lg bg-indigo-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-indigo-700 transition cursor-pointer"
              >
                Enable Notifications & Save
              </button>
              <button
                type="button"
                onClick={() => {
                  setNotificationWarning("");
                  if (pendingFormData) {
                    executeSaveTask(pendingFormData);
                  }
                }}
                className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition cursor-pointer"
              >
                Save Without Reminders
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Error Message */}
      {error && (
        <div
          className="flex items-center gap-2 rounded-xl bg-rose-50 p-3 text-xs sm:text-sm font-medium text-rose-700 border border-rose-200"
          role="alert"
        >
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Form Submission Buttons */}
      <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between pt-2">
        <Link href="/dashboard" className={secondaryButtonClass}>
          Cancel
        </Link>

        <button
          type="submit"
          disabled={isSubmitting || isOrderInvalid}
          className={`${primaryButtonClass} sm:min-w-36 min-h-11 sm:min-h-12 text-sm font-semibold`}
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Saving Task...</span>
            </>
          ) : isEditing ? (
            "Save Changes"
          ) : (
            "Create Task"
          )}
        </button>
      </div>
    </form>
  );
}
