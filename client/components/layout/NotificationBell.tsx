"use client";

import { Bell } from "lucide-react";

export default function NotificationBell() {
  return (
    <button
      className="relative rounded-xl p-2 transition-all duration-300 hover:bg-blue-50 hover:text-blue-700"
      aria-label="Notifications"
    >
      <Bell size={22} />

      <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-[10px] font-semibold text-white">
        3
      </span>
    </button>
  );
}