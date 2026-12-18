import Link from "next/link";
import { redirect } from "next/navigation";
import { TaskCard } from "@/components/tasks/task-card";
import { getCurrentUserFromCookie } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import {
  compareByUrgency,
  isAttentionTask,
  isDueWithinDay,
  isTaskOverdue,
  isWorkDeadlineMissed,
} from "@/lib/task-display";
import {
  AlertTriangle,
  Calendar,
  CheckCircle2,
  Clock,
  Flame,
  Plus,
  Search,
  Sparkles,
  Zap,
  SlidersHorizontal,
} from "lucide-react";

type DashboardPageProps = {
  searchParams: Promise<{ status?: string; focus?: string; priority?: string; q?: string }>;
};

function listHref(options: { status?: string; focus?: string; priority?: string; q?: string }) {
  const params = new URLSearchParams();

  if (options.status) {
    params.set("status", options.status);
  }
  if (options.focus) {
    params.set("focus", options.focus);
  }
  if (options.priority) {
    params.set("priority", options.priority);
  }
  if (options.q) {
    params.set("q", options.q);
  }

  const query = params.toString();
  return query ? `/dashboard?${query}` : "/dashboard";
}

export default async function DashboardPage({ searchParams }: DashboardPageProps) {
  const session = await getCurrentUserFromCookie();

  if (!session) {
    redirect("/login");
  }

  const { status, focus, priority, q: rawQuery } = await searchParams;
  const selectedStatus =
    status === "PENDING" || status === "IN_PROGRESS" || status === "COMPLETED" ? status : undefined;
  const attentionOnly = focus === "attention";
  const selectedPriority =
    priority === "HIGH" || priority === "MEDIUM" || priority === "LOW" ? priority : undefined;
  const query = rawQuery?.trim() ?? "";

  const [user, tasks] = await Promise.all([
    prisma.user.findUnique({
      where: { id: session.userId },
      select: { username: true },
    }),
    prisma.task.findMany({
      where: { userId: session.userId },
      orderBy: [{ taskDeadline: "asc" }, { createdAt: "desc" }],
    }),
  ]);

  const overdueCount = tasks.filter(isTaskOverdue).length;
  const bufferBreachedCount = tasks.filter(isWorkDeadlineMissed).length;
  const dueSoonCount = tasks.filter(isDueWithinDay).length;
  const openCount = tasks.filter((task) => task.status !== "COMPLETED").length;
  const completedCount = tasks.filter((task) => task.status === "COMPLETED").length;
  const attentionCount = tasks.filter(isAttentionTask).length;

  const normalizedQuery = query.toLowerCase();
  const visibleTasks = tasks
    .filter((task) => {
      if (selectedStatus && task.status !== selectedStatus) {
        return false;
      }
      if (attentionOnly && !isAttentionTask(task)) {
        return false;
      }
      if (selectedPriority && task.priority !== selectedPriority) {
        return false;
      }
      if (!normalizedQuery) {
        return true;
      }
      const haystack = `${task.title} ${task.description ?? ""}`.toLowerCase();
      return haystack.includes(normalizedQuery);
    })
    .sort(compareByUrgency);

  // Pick top priority up-next task when looking at default view
  const isDefaultView = !selectedStatus && !attentionOnly && !selectedPriority && !query;
  const upNext = isDefaultView
    ? tasks.filter((task) => task.status !== "COMPLETED").sort(compareByUrgency)[0]
    : undefined;

  const listTasks = upNext ? visibleTasks.filter((task) => task.id !== upNext.id) : visibleTasks;

  const filters = [
    {
      key: "all",
      label: "All Tasks",
      count: tasks.length,
      href: listHref({ q: query }),
      active: !selectedStatus && !attentionOnly && !selectedPriority,
    },
    {
      key: "attention",
      label: "Needs Attention",
      count: attentionCount,
      href: listHref({ focus: "attention", q: query }),
      active: attentionOnly,
      highlight: attentionCount > 0,
      icon: Flame,
    },
    {
      key: "PENDING",
      label: "To Do",
      count: tasks.filter((task) => task.status === "PENDING").length,
      href: listHref({ status: "PENDING", q: query }),
      active: selectedStatus === "PENDING",
    },
    {
      key: "IN_PROGRESS",
      label: "In Progress",
      count: tasks.filter((task) => task.status === "IN_PROGRESS").length,
      href: listHref({ status: "IN_PROGRESS", q: query }),
      active: selectedStatus === "IN_PROGRESS",
    },
    {
      key: "COMPLETED",
      label: "Completed",
      count: completedCount,
      href: listHref({ status: "COMPLETED", q: query }),
      active: selectedStatus === "COMPLETED",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Welcome & Focus Heading */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
              Personal Workspace
            </span>
            <span className="text-slate-300">·</span>
            <span className="text-xs text-slate-500">
              {new Date().toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric" })}
            </span>
          </div>
          <h1 className="font-heading text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 mt-1">
            Focus Dashboard
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-slate-600">
            {openCount === 0
              ? "All caught up! Plan your next task with dual deadlines to stay ahead."
              : overdueCount > 0
                ? `${overdueCount} ${overdueCount === 1 ? "task is" : "tasks are"} past the hard deadline. Focus on clearing them now.`
                : bufferBreachedCount > 0
                  ? `${bufferBreachedCount} ${bufferBreachedCount === 1 ? "task is" : "tasks are"} in the safety buffer zone. Complete them before the cutoff!`
                  : `${openCount} active ${openCount === 1 ? "task is" : "tasks are"} on schedule with dual-deadline protection.`}
          </p>
        </div>

        <Link
          href="/dashboard/new"
          className="inline-flex min-h-10 items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-2 text-xs sm:text-sm font-semibold text-white shadow-xs transition hover:bg-indigo-700 active:bg-indigo-800 self-start sm:self-auto cursor-pointer"
        >
          <Plus className="h-4 w-4 stroke-[2.5]" />
          <span>New Task</span>
        </Link>
      </div>

      {/* KPI Stats Ribbon */}
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3.5">
        <StatCard
          label="Needs Attention"
          value={attentionCount}
          href={listHref({ focus: "attention" })}
          alert={attentionCount > 0}
          icon={Flame}
          subtitle={
            overdueCount > 0
              ? `${overdueCount} overdue`
              : bufferBreachedCount > 0
                ? `${bufferBreachedCount} in buffer`
                : "All on track"
          }
        />
        <StatCard
          label="Active Work"
          value={openCount}
          href={listHref({})}
          icon={Clock}
          subtitle={`${tasks.filter((t) => t.status === "IN_PROGRESS").length} in progress`}
        />
        <StatCard
          label="Due in < 24 Hours"
          value={dueSoonCount}
          href={listHref({ focus: "attention" })}
          icon={Calendar}
          subtitle="Approaching cutoff"
        />
        <StatCard
          label="Completed"
          value={completedCount}
          href={listHref({ status: "COMPLETED" })}
          icon={CheckCircle2}
          subtitle={
            tasks.length > 0
              ? `${Math.round((completedCount / tasks.length) * 100)}% completion rate`
              : "0 total"
          }
        />
      </div>

      {/* Hero "Up Next" Card */}
      {upNext && (
        <section aria-labelledby="focus-target-heading">
          <h2 id="focus-target-heading" className="sr-only">
            Current Focus Target
          </h2>
          <TaskCard task={upNext} featured />
        </section>
      )}

      {/* Search & Filter Bar */}
      <div className="space-y-3">
        <form action="/dashboard" className="flex gap-2">
          {selectedStatus && <input type="hidden" name="status" value={selectedStatus} />}
          {attentionOnly && <input type="hidden" name="focus" value="attention" />}
          {selectedPriority && <input type="hidden" name="priority" value={selectedPriority} />}

          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              id="task-search"
              name="q"
              type="search"
              defaultValue={query}
              placeholder="Search tasks, descriptions, or deliverables..."
              className="min-h-10 w-full rounded-xl border border-slate-200/90 bg-white pl-9 pr-4 text-xs sm:text-sm text-slate-900 shadow-2xs outline-hidden transition placeholder:text-slate-400 focus:border-indigo-600 focus:ring-3 focus:ring-indigo-500/15"
            />
          </div>

          <button
            type="submit"
            className="inline-flex min-h-10 shrink-0 items-center justify-center rounded-xl bg-slate-900 px-4 text-xs font-semibold text-white shadow-xs hover:bg-slate-800 transition cursor-pointer"
          >
            Search
          </button>
        </form>

        {/* Tab Pills */}
        <div className="-mx-4 flex gap-1.5 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
          {filters.map((filter) => {
            const Icon = filter.icon;
            return (
              <Link
                key={filter.key}
                href={filter.href}
                className={`inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-xl px-3 text-xs font-semibold transition cursor-pointer ${
                  filter.active
                    ? "bg-indigo-600 text-white shadow-xs"
                    : filter.highlight
                      ? "bg-amber-50 text-amber-800 ring-1 ring-amber-200 hover:bg-amber-100"
                      : "bg-white text-slate-600 ring-1 ring-slate-200/80 hover:bg-slate-50 hover:text-slate-900"
                }`}
              >
                {Icon && (
                  <Icon
                    className={`h-3.5 w-3.5 ${
                      filter.active ? "text-white" : filter.highlight ? "text-amber-600" : "text-slate-400"
                    }`}
                  />
                )}
                <span>{filter.label}</span>
                <span
                  className={`rounded-full px-1.5 py-0.2 text-[10px] font-bold ${
                    filter.active
                      ? "bg-white/20 text-white"
                      : filter.highlight
                        ? "bg-amber-200 text-amber-900"
                        : "bg-slate-100 text-slate-600"
                  }`}
                >
                  {filter.count}
                </span>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Task List Header */}
      {upNext && listTasks.length > 0 && (
        <div className="flex items-center justify-between pt-1">
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Remaining Scheduled Work ({listTasks.length})
          </h2>
        </div>
      )}

      {/* Empty State */}
      {listTasks.length === 0 && !upNext && (
        <section className="rounded-3xl border border-dashed border-slate-300 bg-white p-8 sm:p-12 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600 ring-1 ring-indigo-100">
            {tasks.length === 0 ? <Zap className="h-7 w-7" /> : <Search className="h-7 w-7" />}
          </div>

          <h3 className="mt-4 font-heading text-xl font-bold text-slate-900">
            {tasks.length === 0 ? "No tasks scheduled yet" : "No matching tasks found"}
          </h3>

          <p className="mx-auto mt-1.5 max-w-sm text-xs sm:text-sm text-slate-500 leading-relaxed">
            {tasks.length === 0
              ? "Start by adding a task with both a work deadline (your target finish) and a task deadline (your hard cutoff)."
              : "Try adjusting your search terms or filter tabs to find what you're looking for."}
          </p>

          <div className="mt-6 flex justify-center gap-3">
            {tasks.length === 0 ? (
              <Link
                href="/dashboard/new"
                className="inline-flex min-h-10 items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 text-xs sm:text-sm font-semibold text-white shadow-xs hover:bg-indigo-700 transition"
              >
                <Plus className="h-4 w-4 stroke-[2.5]" />
                <span>Create Your First Task</span>
              </Link>
            ) : (
              <Link
                href="/dashboard"
                className="inline-flex min-h-10 items-center justify-center rounded-xl border border-slate-200 bg-white px-4 text-xs sm:text-sm font-semibold text-slate-700 hover:bg-slate-50 transition"
              >
                Clear Filters
              </Link>
            )}
          </div>
        </section>
      )}

      {/* Task Cards List */}
      {listTasks.length > 0 && (
        <ul className="space-y-3.5">
          {listTasks.map((task) => (
            <li key={task.id}>
              <TaskCard task={task} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function StatCard({
  label,
  value,
  href,
  alert = false,
  icon: Icon,
  subtitle,
}: {
  label: string;
  value: number;
  href: string;
  alert?: boolean;
  icon: typeof Flame;
  subtitle?: string;
}) {
  return (
    <Link
      href={href}
      className={`group rounded-2xl border p-3.5 sm:p-4 shadow-2xs transition hover:shadow-xs active:scale-[0.99] cursor-pointer ${
        alert
          ? "border-amber-200 bg-amber-50/60 hover:bg-amber-50"
          : "border-slate-200/80 bg-white hover:border-indigo-200"
      }`}
    >
      <div className="flex items-center justify-between">
        <span
          className={`text-[11px] sm:text-xs font-semibold ${
            alert ? "text-amber-900" : "text-slate-500"
          }`}
        >
          {label}
        </span>
        <Icon
          className={`h-4 w-4 transition-transform group-hover:scale-110 ${
            alert ? "text-amber-600" : "text-slate-400 group-hover:text-indigo-600"
          }`}
        />
      </div>

      <div className="mt-2 flex items-baseline gap-2">
        <span
          className={`font-heading text-2xl sm:text-3xl font-extrabold tracking-tight ${
            alert ? "text-amber-800" : "text-slate-900"
          }`}
        >
          {value}
        </span>
      </div>

      {subtitle && (
        <p
          className={`mt-0.5 text-[10px] sm:text-[11px] truncate ${
            alert ? "text-amber-700 font-medium" : "text-slate-500"
          }`}
        >
          {subtitle}
        </p>
      )}
    </Link>
  );
}
