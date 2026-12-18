export default function DashboardLoading() {
  return (
    <div className="space-y-6 animate-pulse" aria-hidden>
      {/* Top Header skeleton */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-2">
          <div className="h-8 w-44 rounded-xl bg-slate-200" />
          <div className="h-4 w-72 rounded-lg bg-slate-100" />
        </div>
        <div className="h-10 w-32 rounded-xl bg-slate-200 hidden sm:block" />
      </div>

      {/* KPI Stats skeleton */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="h-20 rounded-2xl bg-white border border-slate-200/70 p-3">
            <div className="h-3 w-16 rounded bg-slate-200" />
            <div className="mt-2 h-7 w-10 rounded bg-slate-200" />
          </div>
        ))}
      </div>

      {/* Hero card skeleton */}
      <div className="h-56 rounded-3xl bg-slate-900/10 border border-slate-200/50" />

      {/* List items skeleton */}
      <div className="space-y-3">
        <div className="h-10 w-full rounded-xl bg-white border border-slate-200/70" />
        {[1, 2].map((i) => (
          <div key={i} className="h-36 rounded-2xl bg-white border border-slate-200/70 p-4" />
        ))}
      </div>
    </div>
  );
}
