"use client";

import { CalendarDays, Menu } from "lucide-react";
import NotificationBell from "./NotificationBell";
import UserProfile from "./UserProfile";

interface TopNavbarProps {
  pageTitle: string;
  welcomeMessage?: string;
  collapsed: boolean;
  onToggle: () => void;
}

export default function TopNavbar({
  pageTitle,
  welcomeMessage,
  collapsed,
  onToggle,
}: TopNavbarProps) {
  return (
    <nav className="flex h-20 w-full items-center justify-between bg-white px-8">
      {/* Left Section */}
      <div className="flex items-center gap-5">
        {/* Sidebar Toggle */}
        <button
          onClick={onToggle}
          aria-label="Toggle Sidebar"
          className="rounded-xl p-2 transition-all duration-300 hover:bg-blue-50 hover:text-blue-700"
        >
          <Menu
            size={24}
            className={`transition-transform duration-300 ${
              collapsed ? "rotate-180" : "rotate-0"
            }`}
          />
        </button>

        {/* Page Title */}
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            {pageTitle}
          </h1>

          {welcomeMessage && (
            <p className="mt-1 text-sm text-slate-500">
              {welcomeMessage}
            </p>
          )}
        </div>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-4">
        {/* Date */}
        <button className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm transition-all duration-300 hover:border-blue-500 hover:bg-blue-50">
          <CalendarDays size={18} />

          <span>
            {new Date().toLocaleDateString("en-PH", {
              month: "long",
              day: "numeric",
              year: "numeric",
            })}
          </span>
        </button>

        {/* Notifications */}
        <NotificationBell />

        {/* User Profile */}
        <UserProfile />
      </div>
    </nav>
  );
}