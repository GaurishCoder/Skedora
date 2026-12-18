"use client";

import { useState } from "react";
import {
  BellRing,
  Calendar,
  CheckCircle2,
  Clock,
  Flame,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react";

type Scenario = {
  id: string;
  name: string;
  target: string;
  cutoff: string;
  buffer: string;
  urgency: "on_track" | "buffer_breach" | "high_priority";
  sampleTask: string;
};

const SCENARIOS: Scenario[] = [
  {
    id: "project",
    name: "Engineering Release",
    sampleTask: "Deploy Skedora v2.0 with BullMQ Queue",
    target: "Today, 4:00 PM",
    cutoff: "Tomorrow, 10:00 AM",
    buffer: "18 Hours Safety Buffer",
    urgency: "on_track",
  },
  {
    id: "assignment",
    name: "Course Submission",
    sampleTask: "Systems Architecture Project Report",
    target: "Yesterday, 8:00 PM",
    cutoff: "Today, 11:59 PM",
    buffer: "Target Passed · In Buffer!",
    urgency: "buffer_breach",
  },
  {
    id: "exam",
    name: "Client Presentation",
    sampleTask: "Q4 Roadmap & Financial Projections",
    target: "Friday, 2:00 PM",
    cutoff: "Friday, 5:00 PM",
    buffer: "3 Hours Final Review Buffer",
    urgency: "high_priority",
  },
];

export function InteractiveDeadlineDemo() {
  const [selectedScenario, setSelectedScenario] = useState<Scenario>(SCENARIOS[0]);

  return (
    <div className="relative overflow-hidden rounded-3xl bg-linear-to-br from-slate-900 via-indigo-950 to-slate-900 p-5 sm:p-7 text-white shadow-2xl ring-1 ring-white/15">
      {/* Glow Effects */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-indigo-500/25 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -left-16 -bottom-16 h-48 w-48 rounded-full bg-rose-500/20 blur-3xl"
      />

      {/* Header & Scenario Selector */}
      <div className="relative z-10 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-b border-white/10 pb-4">
        <div className="flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-500 text-white shadow-xs">
            <Zap className="h-4 w-4" />
          </div>
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-300">
            Interactive Dual-Deadline Simulator
          </span>
        </div>

        {/* Tab switcher */}
        <div className="flex gap-1.5 overflow-x-auto pb-1 sm:pb-0">
          {SCENARIOS.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setSelectedScenario(s)}
              className={`rounded-xl px-2.5 py-1 text-xs font-semibold transition cursor-pointer shrink-0 ${
                selectedScenario.id === s.id
                  ? "bg-indigo-600 text-white shadow-xs"
                  : "bg-white/10 text-slate-300 hover:bg-white/15"
              }`}
            >
              {s.name}
            </button>
          ))}
        </div>
      </div>

      {/* Main Task Preview */}
      <div className="relative z-10 mt-5 space-y-4">
        <div>
          <div className="flex items-center gap-2">
            <span
              className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                selectedScenario.urgency === "buffer_breach"
                  ? "bg-amber-400 text-slate-950 animate-pulse"
                  : selectedScenario.urgency === "high_priority"
                    ? "bg-rose-500 text-white"
                    : "bg-emerald-400 text-slate-950"
              }`}
            >
              {selectedScenario.urgency === "buffer_breach" ? (
                <>
                  <Clock className="h-3 w-3" />
                  <span>Safety Buffer Active</span>
                </>
              ) : selectedScenario.urgency === "high_priority" ? (
                <>
                  <Flame className="h-3 w-3" />
                  <span>High Priority</span>
                </>
              ) : (
                <>
                  <CheckCircle2 className="h-3 w-3" />
                  <span>On Track</span>
                </>
              )}
            </span>

            <span className="text-xs font-medium text-slate-400">
              Web Push Reminders Enabled
            </span>
          </div>

          <h3 className="mt-2 font-heading text-xl sm:text-2xl font-bold tracking-tight text-white">
            {selectedScenario.sampleTask}
          </h3>
        </div>

        {/* Visual Timeline Bar */}
        <div className="rounded-2xl bg-white/10 p-4 backdrop-blur-md ring-1 ring-white/10">
          <div className="grid gap-3 sm:grid-cols-2">
            {/* Work Target */}
            <div className="rounded-xl bg-indigo-500/20 p-3 ring-1 ring-indigo-400/30">
              <span className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-indigo-300">
                <Clock className="h-3.5 w-3.5" />
                Target Finish (Work Deadline)
              </span>
              <p className="mt-1 text-sm sm:text-base font-extrabold text-white">
                {selectedScenario.target}
              </p>
              <p className="text-[11px] text-indigo-200 mt-0.5">
                🔔 1st push reminder fires here
              </p>
            </div>

            {/* Task Deadline */}
            <div className="rounded-xl bg-rose-500/20 p-3 ring-1 ring-rose-400/30">
              <span className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-rose-300">
                <Calendar className="h-3.5 w-3.5" />
                Final Cutoff (Task Deadline)
              </span>
              <p className="mt-1 text-sm sm:text-base font-extrabold text-white">
                {selectedScenario.cutoff}
              </p>
              <p className="text-[11px] text-rose-200 mt-0.5">
                🚨 2nd push reminder fires here
              </p>
            </div>
          </div>

          {/* Buffer Gauge */}
          <div className="mt-3 flex items-center justify-between rounded-xl bg-black/40 px-3.5 py-2 text-xs">
            <span className="flex items-center gap-1.5 font-medium text-slate-300">
              <ShieldCheck className="h-4 w-4 text-emerald-400" />
              Protection Gap:
            </span>
            <span
              className={`font-bold ${
                selectedScenario.urgency === "buffer_breach"
                  ? "text-amber-300"
                  : "text-emerald-300"
              }`}
            >
              {selectedScenario.buffer}
            </span>
          </div>
        </div>

        {/* Simulated Web Push Notification Alert */}
        <div className="flex items-start gap-3 rounded-2xl bg-white/15 p-3.5 ring-1 ring-white/20 shadow-md">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-xs">
            <BellRing className="h-4 w-4 animate-bounce" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-300">
                Live Web Push Notification Preview
              </span>
              <span className="text-[10px] text-slate-400">· just now</span>
            </div>
            <p className="mt-0.5 text-xs text-white font-medium">
              &quot;Skedora: Target time reached for &lsquo;{selectedScenario.sampleTask}&rsquo;. You have safety buffer remaining before the final deadline!&quot;
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
