import Link from "next/link";

type BrandProps = {
  href?: string;
  inverse?: boolean;
  size?: "sm" | "md" | "lg";
  withTagline?: boolean;
};

export function Brand({
  href = "/",
  inverse = false,
  size = "md",
  withTagline = false,
}: BrandProps) {
  const iconSize = size === "sm" ? "h-7 w-7" : size === "lg" ? "h-10 w-10" : "h-8 w-8";
  const textSize = size === "sm" ? "text-lg" : size === "lg" ? "text-2xl" : "text-xl";

  return (
    <Link
      href={href}
      className="group inline-flex items-center gap-2.5 outline-hidden focus-visible:ring-2 focus-visible:ring-indigo-500 rounded-lg transition-transform active:scale-[0.98]"
      aria-label="Skedora Home"
    >
      <span
        aria-hidden
        className={`relative flex ${iconSize} shrink-0 items-center justify-center rounded-xl shadow-xs transition group-hover:scale-105 ${
          inverse
            ? "bg-white text-indigo-700 shadow-white/10"
            : "bg-linear-to-br from-indigo-600 via-indigo-700 to-indigo-900 text-white shadow-indigo-500/25 ring-1 ring-white/20"
        }`}
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="transition-transform group-hover:rotate-6">
          {/* Dual deadline nodes with connecting bridge */}
          <circle cx="6" cy="12" r="3" fill="currentColor" opacity="0.9" />
          <path d="M9 12h6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="1 3" />
          <circle cx="18" cy="12" r="3.2" stroke="currentColor" strokeWidth="2" fill="none" />
          <path d="M12 7l1.5 5-2.5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" opacity="0.6" />
        </svg>
      </span>
      <div className="flex flex-col">
        <span
          className={`font-heading font-extrabold tracking-tight leading-none ${textSize} ${
            inverse ? "text-white" : "text-slate-900"
          }`}
        >
          Skedora
        </span>
        {withTagline && (
          <span className={`text-[10px] font-semibold tracking-wider uppercase mt-0.5 ${inverse ? "text-indigo-200" : "text-indigo-600"}`}>
            Dual Deadlines
          </span>
        )}
      </div>
    </Link>
  );
}
