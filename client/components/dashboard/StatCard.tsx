"use client";

import { LucideIcon, TrendingDown, TrendingUp } from "lucide-react";

interface StatCardProps {
  title: string;
  value: string;
  change: string;
  positive: boolean;
  bgColor: string;
  iconColor: string;
  Icon: LucideIcon;
}

export default function StatCard({
  title,
  value,
  change,
  positive,
  bgColor,
  iconColor,
  Icon,
}: StatCardProps) {
  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm hover:shadow-md transition-all duration-300 p-5">

      <div className="flex items-center gap-4">

        {/* Icon */}

        <div
          className={`w-16 h-16 rounded-full flex items-center justify-center ${bgColor}`}
        >
          <Icon
            size={30}
            className={iconColor}
            strokeWidth={2.3}
          />
        </div>

        {/* Content */}

        <div className="flex-1">

          <p className="text-xs uppercase tracking-wide text-gray-500 font-semibold">
            {title}
          </p>

          <h2 className="mt-2 text-[34px] leading-none font-bold text-[#0B2D89]">
            {value}
          </h2>

          <div className="flex items-center gap-2 mt-4">

            {positive ? (
              <TrendingUp
                size={18}
                className="text-green-600"
              />
            ) : (
              <TrendingDown
                size={18}
                className="text-red-500"
              />
            )}

            <span
              className={`font-semibold text-sm ${
                positive
                  ? "text-green-600"
                  : "text-red-500"
              }`}
            >
              {change}
            </span>

            <span className="text-gray-500 text-sm">
              from last year
            </span>

          </div>

        </div>

      </div>

    </div>
  );
}