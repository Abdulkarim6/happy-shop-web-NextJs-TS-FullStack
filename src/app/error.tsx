"use client"; 

import { useEffect } from "react";
import Link from "next/link";
import { AlertCircle, RotateCcw, Home } from "lucide-react";

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function Error({ error, reset }: ErrorProps) {
  useEffect(() => {
    console.error("Application Error:", error);
  }, [error]);

  return (
    <div className="min-h-[60vh] w-full flex flex-col items-center justify-center px-4 py-12 text-center">
      <div className="max-w-md w-full bg-white border border-slate-200 rounded-2xl shadow-sm p-6 md:p-8 flex flex-col items-center">
        <div className="size-14 rounded-full bg-red-50 flex items-center justify-center mb-4">
          <AlertCircle className="size-8 text-red-500" />
        </div>

        <h2 className="text-xl md:text-2xl font-semibold text-slate-800 mb-2">
          Something went wrong
        </h2>
        <p className="text-sm md:text-base text-slate-600 mb-6">
          {error?.message || "দুঃখিত, এই মুহূর্তে ডেটা লোড করা সম্ভব হচ্ছে না। দয়া করে আবার চেষ্টা করুন।"}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 w-full">
          <button
            onClick={() => reset()}
            className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-orange-500 hover:bg-orange-600 text-white font-medium text-sm transition-colors cursor-pointer"
          >
            <RotateCcw className="size-4" />
            Tyr again
          </button>

          <Link
            href="/"
            className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-slate-300 hover:bg-slate-50 text-slate-700 font-medium text-sm transition-colors"
          >
            <Home className="size-4" />
            Go Home
          </Link>
        </div>
      </div>
    </div>
  );
}