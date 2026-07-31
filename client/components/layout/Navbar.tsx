"use client";

import {
  Bell,
  CalendarDays,
  ChevronDown,
  Menu,
} from "lucide-react";

export default function Navbar() {
  return (
    <header className="h-20 bg-white border-b border-gray-200 flex items-center justify-between px-8">

      {/* LEFT */}

      <button className="text-[#0B2D89] hover:text-blue-700 transition">
        <Menu size={30} />
      </button>

      {/* RIGHT */}

      <div className="flex items-center gap-6">

        {/* Notification */}

        <div className="relative cursor-pointer">

          <Bell size={24} className="text-[#0B2D89]" />

          <span className="absolute -top-2 -right-2 bg-red-500 text-white text-[10px] rounded-full w-5 h-5 flex items-center justify-center font-semibold">
            3
          </span>

        </div>

        {/* Date */}

        <button className="flex items-center gap-3 border rounded-xl px-4 py-3 hover:bg-gray-50">

          <CalendarDays
            size={18}
            className="text-[#1F5EFF]"
          />

          <span className="text-sm font-medium">
            May 26, 2025
          </span>

          <ChevronDown size={16} />

        </button>

        {/* User */}

        <div className="flex items-center gap-3 cursor-pointer">

          <img
            src="https://ui-avatars.com/api/?name=Administrator&background=2563eb&color=fff"
            className="w-12 h-12 rounded-full"
            alt="Administrator"
          />

          <div>

            <h3 className="font-semibold text-gray-800">
              Administrator
            </h3>

            <p className="text-sm text-gray-500">
              Budget Officer
            </p>

          </div>

          <ChevronDown
            size={18}
            className="text-gray-500"
          />

        </div>

      </div>

    </header>
  );
}