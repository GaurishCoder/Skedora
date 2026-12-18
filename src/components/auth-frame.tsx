import type { ReactNode } from "react";
import { Brand } from "@/components/brand";
import { ShieldCheck, Zap, Bell, CheckCircle2 } from "lucide-react";

type AuthFrameProps = {
  title: string;
  subtitle: string;
  children: ReactNode;
  footer: ReactNode;
};

export function AuthFrame({ title, subtitle, children, footer }: AuthFrameProps) {
  return (
    <main className="min-h-dvh lg:grid lg:grid-cols-[minmax(0,1.1fr)_minmax(26rem,34rem)] bg-slate-50">
      {/* Left Hero Column (Desktop) */}
      <section className="relative hidden flex-col justify-between overflow-hidden bg-linear-to-br from-slate-950 via-indigo-950 to-slate-900 p-12 text-white lg:flex">
        {/* Ambient Glows */}
        <div
          aria-hidden
          className="pointer-events-none absolute -left-20 -top-20 h-96 w-96 rounded-full bg-indigo-500/20 blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -right-20 -bottom-20 h-96 w-96 rounded-full bg-rose-500/15 blur-3xl"
        />

        <div className="relative z-10">
          <Brand href="/" inverse size="lg" withTagline />
        </div>

        <div className="relative z-10 max-w-lg space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full bg-indigo-500/20 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-indigo-300 ring-1 ring-indigo-400/30">
            <Zap className="h-3.5 w-3.5" />
            The Dual-Deadline Architecture
          </div>

          <h2 className="font-heading text-4xl xl:text-5xl font-extrabold leading-tight tracking-tight text-white">
            Plan your target finish. <br />
            <span className="text-transparent bg-clip-text bg-linear-to-r from-indigo-300 via-indigo-200 to-rose-300">
              Protect your cutoff.
            </span>
          </h2>

          <p className="text-sm xl:text-base leading-relaxed text-slate-300">
            Most tasks fail because they only have a single deadline. Skedora introduces a target finish time with an automatic safety buffer, notifying you before urgency turns into crisis.
          </p>

          {/* Interactive Feature Pills */}
          <div className="space-y-3 pt-2">
            <div className="flex items-start gap-3 rounded-2xl bg-white/10 p-3.5 ring-1 ring-white/10 backdrop-blur-xs">
              <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-indigo-500 text-white font-bold text-xs">
                1
              </div>
              <div>
                <p className="text-xs font-bold text-white">Work Deadline (Target)</p>
                <p className="text-[11px] text-slate-300">
                  When you plan to be completely done with the core work.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-2xl bg-white/10 p-3.5 ring-1 ring-white/10 backdrop-blur-xs">
              <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-rose-500 text-white font-bold text-xs">
                2
              </div>
              <div>
                <p className="text-xs font-bold text-white">Task Deadline (Hard Cutoff)</p>
                <p className="text-[11px] text-slate-300">
                  The actual submission or release deadline. Guaranteed buffer room.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-2xl bg-white/10 p-3.5 ring-1 ring-white/10 backdrop-blur-xs">
              <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-emerald-500 text-white font-bold text-xs">
                <Bell className="h-3.5 w-3.5" />
              </div>
              <div>
                <p className="text-xs font-bold text-white">Automated Web Push Reminders</p>
                <p className="text-[11px] text-slate-300">
                  BullMQ and Redis deliver timely notifications right to your device.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="relative z-10 flex items-center justify-between text-xs text-slate-400 border-t border-white/10 pt-4">
          <span>&copy; {new Date().getFullYear()} Skedora Task Engine</span>
          <span className="flex items-center gap-1.5 text-indigo-300">
            <ShieldCheck className="h-4 w-4" />
            End-to-end Secure Sessions
          </span>
        </div>
      </section>

      {/* Right Form Column (Responsive Mobile & Desktop) */}
      <section className="flex min-h-dvh flex-col justify-between px-4 py-6 sm:px-8 sm:py-10">
        <div className="lg:hidden">
          <Brand href="/" withTagline />
        </div>

        <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center py-8">
          <div className="rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-sm">
            <h1 className="font-heading text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
              {title}
            </h1>
            <p className="mt-1 text-xs sm:text-sm text-slate-600 leading-relaxed">
              {subtitle}
            </p>

            <div className="mt-6">{children}</div>

            <div className="mt-6 border-t border-slate-100 pt-4 text-center text-xs text-slate-600">
              {footer}
            </div>
          </div>
        </div>

        <div className="text-center text-xs text-slate-400 lg:hidden">
          &copy; {new Date().getFullYear()} Skedora
        </div>
      </section>
    </main>
  );
}
