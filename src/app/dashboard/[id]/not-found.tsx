import Link from "next/link";
import { ArrowLeft, SearchX } from "lucide-react";
import { primaryButtonClass } from "@/components/ui";

export default function TaskNotFound() {
  return (
    <div className="mx-auto max-w-md py-16 text-center">
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600 ring-1 ring-indigo-100">
        <SearchX className="h-7 w-7" />
      </div>

      <h1 className="mt-4 font-heading text-2xl font-extrabold text-slate-900">
        Task Not Found
      </h1>
      <p className="mt-2 text-xs sm:text-sm text-slate-600">
        The task you are looking for may have been deleted, completed, or you might not have permission to view it.
      </p>

      <div className="mt-6">
        <Link href="/dashboard" className={primaryButtonClass}>
          <ArrowLeft className="h-4 w-4" />
          <span>Return to Dashboard</span>
        </Link>
      </div>
    </div>
  );
}
