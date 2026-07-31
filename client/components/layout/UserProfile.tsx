"use client";

import { ChevronDown } from "lucide-react";

export default function UserProfile() {
  return (
    <button className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-3 py-2 transition-all duration-300 hover:bg-slate-50">
      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-700 text-sm font-semibold text-white">
        A
      </div>

      <div className="hidden text-left lg:block">
        <p className="text-sm font-semibold text-slate-900">
          Administrator
        </p>

        <p className="text-xs text-slate-500">
          Budget Office
        </p>
      </div>

      <ChevronDown size={16} className="text-slate-500" />
    </button>
  );
}