"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { LogOut, Loader2 } from "lucide-react";
import { quietButtonClass } from "@/components/ui";

export function LogoutButton() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  async function handleLogout() {
    setIsLoading(true);
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      router.push("/login");
      router.refresh();
    } catch {
      setIsLoading(false);
    }
  }

  return (
    <button
      type="button"
      onClick={handleLogout}
      disabled={isLoading}
      aria-label="Sign out of Skedora"
      title="Sign out"
      className={`${quietButtonClass} text-slate-500 hover:text-rose-600 hover:bg-rose-50/80 cursor-pointer`}
    >
      {isLoading ? (
        <Loader2 className="h-4 w-4 animate-spin text-slate-500" />
      ) : (
        <LogOut className="h-4 w-4" />
      )}
      <span className="hidden sm:inline text-xs font-semibold">
        {isLoading ? "Signing out..." : "Sign out"}
      </span>
    </button>
  );
}
