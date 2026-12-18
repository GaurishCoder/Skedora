"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { AuthFrame } from "@/components/auth-frame";
import { primaryButtonClass } from "@/components/ui";
import { Mail, Lock, Eye, EyeOff, Loader2, AlertCircle } from "lucide-react";

export default function LoginPage() {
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
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: formData.get("email"),
          password: formData.get("password"),
        }),
      });

      const data = await response.json();
      setIsSubmitting(false);

      if (!response.ok) {
        setError(data.error ?? "Invalid credentials. Please verify and try again.");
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
      title="Welcome back"
      subtitle="Sign in to your Skedora workspace and review your dual deadlines."
      footer={
        <>
          Don&apos;t have an account yet?{" "}
          <Link
            href="/register"
            className="font-bold text-indigo-600 hover:text-indigo-700 underline-offset-4 hover:underline"
          >
            Create an account
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Email */}
        <div>
          <label htmlFor="login-email" className="block text-xs font-bold text-slate-900">
            Email Address
          </label>
          <div className="relative mt-1">
            <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              id="login-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              placeholder="you@example.com"
              className="w-full rounded-xl border border-slate-200/90 bg-white py-2.5 pl-9 pr-3.5 text-xs sm:text-sm text-slate-900 shadow-2xs outline-hidden transition placeholder:text-slate-400 focus:border-indigo-600 focus:ring-3 focus:ring-indigo-500/15"
            />
          </div>
        </div>

        {/* Password */}
        <div>
          <label htmlFor="login-password" className="block text-xs font-bold text-slate-900">
            Password
          </label>
          <div className="relative mt-1">
            <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              id="login-password"
              name="password"
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              required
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
              <span>Signing in...</span>
            </>
          ) : (
            "Sign In to Skedora"
          )}
        </button>
      </form>
    </AuthFrame>
  );
}
