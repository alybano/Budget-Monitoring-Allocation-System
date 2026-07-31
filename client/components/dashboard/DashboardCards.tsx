"use client";

import { useEffect, useState } from "react";
import {
  Wallet,
  PhilippinePeso,
  TrendingUp,
  PiggyBank,
} from "lucide-react";

import dashboardService, {
  DashboardSummary,
} from "@/services/dashboard.service";

const peso = new Intl.NumberFormat("en-PH", {
  style: "currency",
  currency: "PHP",
});

export default function DashboardCards() {
  const [summary, setSummary] = useState<DashboardSummary>({
    totalBudget: 0,
    totalAllocation: 0,
    totalObligated: 0,
    remainingBudget: 0,
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadSummary = async () => {
      try {
        const data = await dashboardService.getSummary();
        setSummary(data);
      } catch (error) {
        console.error("Failed to load dashboard summary:", error);
      } finally {
        setLoading(false);
      }
    };

    loadSummary();
  }, []);

  const cards = [
    {
      title: "Total Budget",
      value: peso.format(summary.totalBudget),
      icon: Wallet,
      bg: "bg-blue-50",
      iconBg: "bg-blue-600",
      border: "border-blue-100",
    },
    {
      title: "Total Allocation",
      value: peso.format(summary.totalAllocation),
      icon: PhilippinePeso,
      bg: "bg-emerald-50",
      iconBg: "bg-emerald-600",
      border: "border-emerald-100",
    },
    {
      title: "Total Obligated",
      value: peso.format(summary.totalObligated),
      icon: TrendingUp,
      bg: "bg-amber-50",
      iconBg: "bg-amber-500",
      border: "border-amber-100",
    },
    {
      title: "Remaining Budget",
      value: peso.format(summary.remainingBudget),
      icon: PiggyBank,
      bg: "bg-violet-50",
      iconBg: "bg-violet-600",
      border: "border-violet-100",
    },
  ];

  return (
    <section className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
      {cards.map((card) => {
        const Icon = card.icon;

        return (
          <div
            key={card.title}
            className={`group relative overflow-hidden rounded-3xl border ${card.border} bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl`}
          >
            <div
              className={`absolute inset-x-0 top-0 h-1 ${card.iconBg}`}
            />

            <div className="flex items-start justify-between">
              <div className="space-y-4">
                <p className="text-sm font-medium tracking-wide text-slate-500">
                  {card.title}
                </p>

                {loading ? (
                  <div className="space-y-2">
                    <div className="h-8 w-36 animate-pulse rounded-md bg-slate-200" />
                    <div className="h-4 w-24 animate-pulse rounded-md bg-slate-100" />
                  </div>
                ) : (
                  <>
                    <h2 className="text-3xl font-bold tracking-tight text-slate-900">
                      {card.value}
                    </h2>

                    <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
                      Financial Overview
                    </p>
                  </>
                )}
              </div>

              <div
                className={`flex h-16 w-16 items-center justify-center rounded-2xl ${card.bg} transition-all duration-300 group-hover:scale-105`}
              >
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-xl ${card.iconBg} text-white shadow-lg`}
                >
                  <Icon size={24} strokeWidth={2.2} />
                </div>
              </div>
            </div>

            <div className="mt-6 h-1 w-full overflow-hidden rounded-full bg-slate-100">
              <div
                className={`h-full w-3/4 rounded-full ${card.iconBg}`}
              />
            </div>
          </div>
        );
      })}
    </section>
  );
}