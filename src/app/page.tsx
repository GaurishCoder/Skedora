import Link from "next/link";
import { Brand } from "@/components/brand";
import { InteractiveDeadlineDemo } from "@/components/landing/interactive-deadline-demo";
import {
  ArrowRight,
  Bell,
  CheckCircle2,
  Clock,
  Database,
  Flame,
  Layers,
  Lock,
  Radio,
  ShieldAlert,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Zap,
} from "lucide-react";

export default function HomePage() {
  return (
    <div className="min-h-dvh flex flex-col bg-slate-50 selection:bg-indigo-500/20 selection:text-indigo-900">
      {/* Top Navigation */}
      <header className="glass-header sticky top-0 z-30 border-b border-slate-200/80 bg-white/80 shadow-2xs backdrop-blur-md">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <Brand size="md" withTagline />

          <nav className="hidden md:flex items-center gap-6 text-xs font-semibold text-slate-600">
            <a href="#why-dual-deadlines" className="hover:text-indigo-600 transition">
              Methodology
            </a>
            <a href="#features" className="hover:text-indigo-600 transition">
              Features
            </a>
            <a href="#how-it-works" className="hover:text-indigo-600 transition">
              How It Works
            </a>
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              href="/login"
              className="inline-flex min-h-9 items-center justify-center rounded-xl border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 shadow-xs hover:bg-slate-50 hover:text-slate-900 transition"
            >
              Sign In
            </Link>
            <Link
              href="/register"
              className="inline-flex min-h-9 items-center justify-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-1.5 text-xs font-semibold text-white shadow-xs hover:bg-indigo-700 active:bg-indigo-800 transition"
            >
              <span>Get Started</span>
              <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden px-4 pt-8 pb-16 sm:px-6 sm:pt-14 sm:pb-24 lg:pt-16">
          {/* Subtle Ambient Mesh Background */}
          <div
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2 h-[500px] w-full max-w-6xl bg-linear-to-b from-indigo-100/50 via-purple-50/20 to-transparent blur-3xl -z-10"
          />

          <div className="mx-auto grid w-full max-w-6xl items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
            {/* Left Hero Pitch */}
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200/80 bg-indigo-50/80 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-indigo-700 shadow-2xs">
                <Sparkles className="h-3.5 w-3.5" />
                <span>The Dual-Deadline Productivity System</span>
              </div>

              <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.08] tracking-tight text-slate-900">
                Finish the work{" "}
                <span className="text-transparent bg-clip-text bg-linear-to-r from-indigo-600 to-rose-600">
                  before the real cutoff
                </span>{" "}
                arrives.
              </h1>

              <p className="max-w-xl text-base sm:text-lg leading-relaxed text-slate-600">
                Single deadlines invite procrastination and panic. Skedora enforces two moments for every task: when you plan to finish, and when it&apos;s actually due. Automated Web Push reminders alert you at both.
              </p>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <Link
                  href="/register"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl bg-indigo-600 px-6 py-3 text-sm font-bold text-white shadow-md shadow-indigo-500/25 transition hover:bg-indigo-700 active:bg-indigo-800"
                >
                  <span>Start Scheduling Free</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/login"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 shadow-xs hover:bg-slate-50 hover:text-slate-900 transition"
                >
                  <span>Open Your Dashboard</span>
                </Link>
              </div>

              {/* Trust badges */}
              <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-slate-500 pt-2">
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="h-4 w-4 text-emerald-600" />
                  Dual-Phase Protection
                </span>
                <span className="flex items-center gap-1.5">
                  <Bell className="h-4 w-4 text-indigo-600" />
                  Web Push Reminders
                </span>
                <span className="flex items-center gap-1.5">
                  <Smartphone className="h-4 w-4 text-slate-600" />
                  Mobile & Desktop Ready
                </span>
              </div>
            </div>

            {/* Right Hero Demo Card */}
            <div>
              <InteractiveDeadlineDemo />
            </div>
          </div>
        </section>

        {/* Why Dual Deadlines: Contrast Section */}
        <section
          id="why-dual-deadlines"
          className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16 border-t border-slate-200/80"
        >
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
              Why Single Deadlines Fail
            </span>
            <h2 className="mt-2 font-heading text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
              The Safety Buffer Advantage
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600 leading-relaxed">
              When there is only one due date, human psychology delays work until the final hours. Dual deadlines create a protected safety buffer for revision, unexpected bugs, and calm delivery.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {/* Old Way */}
            <div className="rounded-3xl border border-rose-200 bg-rose-50/40 p-6 sm:p-8">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-700">
                <ShieldAlert className="h-4 w-4" />
                <span>The Single-Deadline Trap</span>
              </div>
              <h3 className="mt-2 font-heading text-xl font-bold text-slate-900">
                Working in Crisis Mode
              </h3>
              <ul className="mt-4 space-y-3 text-xs sm:text-sm text-slate-600">
                <li className="flex items-start gap-2.5">
                  <span className="mt-1 h-2 w-2 rounded-full bg-rose-500 shrink-0" />
                  <span>Only one finish time creates false comfort and delayed starts.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="mt-1 h-2 w-2 rounded-full bg-rose-500 shrink-0" />
                  <span>Unforeseen technical issues at the last hour result in missed cutoffs.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="mt-1 h-2 w-2 rounded-full bg-rose-500 shrink-0" />
                  <span>All-nighters, anxiety, and unpolished submissions.</span>
                </li>
              </ul>
            </div>

            {/* Skedora Way */}
            <div className="rounded-3xl border border-indigo-200 bg-linear-to-br from-indigo-50/60 via-white to-purple-50/50 p-6 sm:p-8 shadow-xs">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-indigo-700">
                <Zap className="h-4 w-4 text-indigo-600" />
                <span>The Skedora Dual-Deadline Engine</span>
              </div>
              <h3 className="mt-2 font-heading text-xl font-bold text-slate-900">
                Delivering Ahead With Confidence
              </h3>
              <ul className="mt-4 space-y-3 text-xs sm:text-sm text-slate-700">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-indigo-600 shrink-0 mt-0.5" />
                  <span>
                    <strong className="font-bold text-slate-900">Work Target:</strong> You set an internal completion goal (e.g., 6 hours or 1 day early).
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-indigo-600 shrink-0 mt-0.5" />
                  <span>
                    <strong className="font-bold text-slate-900">Safety Buffer:</strong> If unexpected delays happen, you absorb them without missing the final due date.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-indigo-600 shrink-0 mt-0.5" />
                  <span>
                    <strong className="font-bold text-slate-900">Automated Reminders:</strong> Push alerts arrive before the work target and before the final deadline.
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Feature Highlights Grid */}
        <section
          id="features"
          className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16 border-t border-slate-200/80"
        >
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
              Core Capabilities
            </span>
            <h2 className="mt-2 font-heading text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
              Engineered For High-Stakes Work
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600">
              Every detail in Skedora is tailored to help you focus on what matters and meet every target.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {/* Card 1 */}
            <div className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-xs hover:border-indigo-300 transition">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600 ring-1 ring-indigo-100">
                <Clock className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-heading text-lg font-bold text-slate-900">
                Dual-Deadline Timelines
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                Visual safety buffer metrics on every task card showing exactly where you stand along the timeline.
              </p>
            </div>

            {/* Card 2 */}
            <div className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-xs hover:border-indigo-300 transition">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600 ring-1 ring-indigo-100">
                <Radio className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-heading text-lg font-bold text-slate-900">
                Web Push & Background Queue
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                Powered by BullMQ and Redis, scheduled reminders wake up your browser or phone even when tabs are closed.
              </p>
            </div>

            {/* Card 3 */}
            <div className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-xs hover:border-indigo-300 transition">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600 ring-1 ring-indigo-100">
                <Flame className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-heading text-lg font-bold text-slate-900">
                Urgency & Focus Matrix
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                Smart ranking prioritizes tasks that have breached their work target or are within 24 hours of cutoff.
              </p>
            </div>

            {/* Card 4 */}
            <div className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-xs hover:border-indigo-300 transition">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600 ring-1 ring-indigo-100">
                <Smartphone className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-heading text-lg font-bold text-slate-900">
                Mobile-First Touch Design
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                One-thumb navigation, safe area bottom bar, quick floating task addition, and native-feeling interactions.
              </p>
            </div>

            {/* Card 5 */}
            <div className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-xs hover:border-indigo-300 transition">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600 ring-1 ring-indigo-100">
                <Zap className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-heading text-lg font-bold text-slate-900">
                Instant Status Switchers
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                Toggle between To Do, In Progress, and Completed with one tap. Automatic cancellation of reminder jobs on completion.
              </p>
            </div>

            {/* Card 6 */}
            <div className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-xs hover:border-indigo-300 transition">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600 ring-1 ring-indigo-100">
                <Lock className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-heading text-lg font-bold text-slate-900">
                Secure Authentication
              </h3>
              
            </div>
          </div>
        </section>

        {/* How It Works: 3 Steps */}
        <section
          id="how-it-works"
          className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16 border-t border-slate-200/80"
        >
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
              Simple Workflow
            </span>
            <h2 className="mt-2 font-heading text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
              Three Steps to Never Miss a Cutoff
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-xs">
              <span className="font-heading text-3xl font-extrabold text-indigo-600">01</span>
              <h3 className="mt-3 font-heading text-lg font-bold text-slate-900">
                Capture the Task
              </h3>
              <p className="mt-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                Enter your task title and definition of done. What does finished look like?
              </p>
            </div>

            <div className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-xs">
              <span className="font-heading text-3xl font-extrabold text-indigo-600">02</span>
              <h3 className="mt-3 font-heading text-lg font-bold text-slate-900">
                Set Both Deadlines
              </h3>
              <p className="mt-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                Pick your work target first, then your final deadline. The live safety buffer calculates automatically.
              </p>
            </div>

            <div className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-xs">
              <span className="font-heading text-3xl font-extrabold text-indigo-600">03</span>
              <h3 className="mt-3 font-heading text-lg font-bold text-slate-900">
                Get Reminded Twice
              </h3>
              <p className="mt-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                Skedora alerts you at the work target. If you need the buffer, you get a final warning before cutoff.
              </p>
            </div>
          </div>
        </section>

        {/* Tech Stack / Architecture */}
        <section
          id="architecture"
          className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16 border-t border-slate-200/80"
        >
          <div className="rounded-3xl bg-slate-900 p-8 sm:p-12 text-white">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-indigo-400">
                  Full-Stack Architecture
                </span>
                <h2 className="mt-2 font-heading text-2xl sm:text-3xl font-extrabold tracking-tight">
                  Built With Modern Production Infrastructure
                </h2>
                <p className="mt-2 max-w-xl text-xs sm:text-sm text-slate-400 leading-relaxed">
                  Next.js 15, TypeScript, PostgreSQL, Prisma 7, Redis, and BullMQ deliver sub-millisecond job scheduling and zero-loss push delivery.
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                <div className="rounded-2xl bg-white/10 p-3.5 ring-1 ring-white/10 text-center">
                  <p className="font-bold text-sm text-white">Next.js 15</p>
                  <p className="text-[11px] text-slate-400">React 19 & App Router</p>
                </div>
                <div className="rounded-2xl bg-white/10 p-3.5 ring-1 ring-white/10 text-center">
                  <p className="font-bold text-sm text-white">PostgreSQL</p>
                  <p className="text-[11px] text-slate-400">Prisma 7 ORM</p>
                </div>
                <div className="rounded-2xl bg-white/10 p-3.5 ring-1 ring-white/10 text-center">
                  <p className="font-bold text-sm text-white">Redis + BullMQ</p>
                  <p className="text-[11px] text-slate-400">Background Worker</p>
                </div>
                <div className="rounded-2xl bg-white/10 p-3.5 ring-1 ring-white/10 text-center">
                  <p className="font-bold text-sm text-white">Web Push API</p>
                  <p className="text-[11px] text-slate-400">VAPID Push Reminders</p>
                </div>
                <div className="rounded-2xl bg-white/10 p-3.5 ring-1 ring-white/10 text-center">
                  <p className="font-bold text-sm text-white">Tailwind CSS v4</p>
                  <p className="text-[11px] text-slate-400">Modern Design System</p>
                </div>
                <div className="rounded-2xl bg-white/10 p-3.5 ring-1 ring-white/10 text-center">
                  <p className="font-bold text-sm text-white">TypeScript</p>
                  <p className="text-[11px] text-slate-400">Type-Safe Endpoints</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA Banner */}
        <section className="mx-auto w-full max-w-6xl px-4 pb-16 sm:px-6 sm:pb-24">
          <div className="relative overflow-hidden rounded-3xl bg-linear-to-r from-indigo-600 via-indigo-700 to-indigo-900 p-8 sm:p-14 text-center text-white shadow-xl">
            <h2 className="font-heading text-3xl sm:text-4xl font-extrabold tracking-tight">
              Ready to master your deadlines?
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm sm:text-base text-indigo-100">
              Join Skedora today. Start scheduling high-stakes work with target finishes and guaranteed buffers.
            </p>
            <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link
                href="/register"
                className="inline-flex min-h-12 w-full sm:w-auto items-center justify-center gap-2 rounded-2xl bg-white px-7 py-3 text-sm font-bold text-indigo-900 shadow-md transition hover:bg-slate-100 active:scale-95 cursor-pointer"
              >
                <span>Create Your Account</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/login"
                className="inline-flex min-h-12 w-full sm:w-auto items-center justify-center rounded-2xl border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/20 active:scale-95 cursor-pointer"
              >
                <span>Sign In to Existing Account</span>
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200/80 bg-white py-8 px-4 sm:px-6">
        <div className="mx-auto flex w-full max-w-6xl flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex items-center gap-2">
            <Brand size="sm" />
            <span>— The Dual-Deadline Task Management System</span>
          </div>

          <div className="flex items-center gap-6">
            <Link href="/login" className="hover:text-slate-800 transition">
              Sign In
            </Link>
            <Link href="/register" className="hover:text-slate-800 transition">
              Register
            </Link>
            <Link href="/dashboard" className="hover:text-slate-800 transition">
              Dashboard
            </Link>
          </div>

          <p>&copy; {new Date().getFullYear()} Skedora. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
