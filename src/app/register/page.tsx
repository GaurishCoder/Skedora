"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { AuthFrame } from "@/components/auth-frame";
import { primaryButtonClass } from "@/components/ui";
import { User, Mail, Lock, Eye, EyeOff, Loader2, AlertCircle, ShieldCheck } from "lucide-react";

export default function RegisterPage() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setIsSubmitting(true);

    const formData = new FormData(event.currentTarget);
    try {
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: formData.get("username"),
          email: formData.get("email"),
          password: formData.get("password"),
        }),
      });

      const data = await response.json();
      setIsSubmitting(false);

      if (!response.ok) {
        setError(data.error ?? "Unable to create account. Please try again.");
        return;
      }

      router.push("/dashboard");
      router.refresh();
    } catch {
      setIsSubmitting(false);
      setError("Network error. Please try again.");
    }
  }

  return (
    <AuthFrame
      title="Create your account"
      subtitle="Start managing work with dual-deadline protection and automated reminders."
      footer={
        <>
          Already have an account?{" "}
          <Link
            href="/login"
            className="font-bold text-indigo-600 hover:text-indigo-700 underline-offset-4 hover:underline"
          >
            Sign in
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Username */}
        <div>
          <label htmlFor="reg-username" className="block text-xs font-bold text-slate-900">
            Username
          </label>
          <div className="relative mt-1">
            <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              id="reg-username"
              name="username"
              type="text"
              autoComplete="username"
              required
              minLength={3}
              maxLength={32}
              placeholder="e.g. alex_rivera"
              className="w-full rounded-xl border border-slate-200/90 bg-white py-2.5 pl-9 pr-3.5 text-xs sm:text-sm text-slate-900 shadow-2xs outline-hidden transition placeholder:text-slate-400 focus:border-indigo-600 focus:ring-3 focus:ring-indigo-500/15"
            />
          </div>
          <p className="mt-1 text-[11px] text-slate-400">At least 3 characters</p>
        </div>

        {/* Email */}
        <div>
          <label htmlFor="reg-email" className="block text-xs font-bold text-slate-900">
            Work or Personal Email
          </label>
          <div className="relative mt-1">
            <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              id="reg-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              placeholder="you@domain.com"
              className="w-full rounded-xl border border-slate-200/90 bg-white py-2.5 pl-9 pr-3.5 text-xs sm:text-sm text-slate-900 shadow-2xs outline-hidden transition placeholder:text-slate-400 focus:border-indigo-600 focus:ring-3 focus:ring-indigo-500/15"
            />
          </div>
        </div>

        {/* Password */}
        <div>
          <label htmlFor="reg-password" className="block text-xs font-bold text-slate-900">
            Password
          </label>
          <div className="relative mt-1">
            <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              id="reg-password"
              name="password"
              type={showPassword ? "text" : "password"}
              autoComplete="new-password"
              required
              minLength={3}
              placeholder="••••••••"
              className="w-full rounded-xl border border-slate-200/90 bg-white py-2.5 pl-9 pr-10 text-xs sm:text-sm text-slate-900 shadow-2xs outline-hidden transition placeholder:text-slate-400 focus:border-indigo-600 focus:ring-3 focus:ring-indigo-500/15"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
              tabIndex={-1}
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Error Alert */}
        {error && (
          <div
            className="flex items-center gap-2 rounded-xl bg-rose-50 p-3 text-xs font-medium text-rose-700 border border-rose-200"
            role="alert"
          >
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Submit */}
        <button
          type="submit"
          disabled={isSubmitting}
          className={`${primaryButtonClass} w-full min-h-11 mt-2`}
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Creating your account...</span>
            </>
          ) : (
            "Create Free Account"
          )}
        </button>

        <p className="flex items-center justify-center gap-1.5 text-[11px] text-slate-400 pt-1">
          <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
          <span>Encrypted with bcrypt & secure HTTP-only cookies</span>
        </p>
      </form>
    </AuthFrame>
  );
}
