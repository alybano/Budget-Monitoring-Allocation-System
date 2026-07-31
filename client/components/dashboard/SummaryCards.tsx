"use client"

import { Wallet, PhilippinePeso, TrendingUp, FileSpreadsheet } from "lucide-react"
import type { LucideIcon } from "lucide-react"

type Card = {
  title: string
  value: string
  icon: LucideIcon
  bg: string
  iconBg: string
  border: string
}

const cards: Card[] = [
  {
    title: "Total Budget",
    value: "₱0.00",
    icon: Wallet,
    bg: "bg-blue-50",
    iconBg: "bg-blue-600",
    border: "border-blue-100",
  },
  {
    title: "Allocated Budget",
    value: "₱0.00",
    icon: PhilippinePeso,
    bg: "bg-emerald-50",
    iconBg: "bg-emerald-600",
    border: "border-emerald-100",
  },
  {
    title: "Budget Utilized",
    value: "₱0.00",
    icon: TrendingUp,
    bg: "bg-orange-50",
    iconBg: "bg-orange-500",
    border: "border-orange-100",
  },
  {
    title: "RAOD Entries",
    value: "0",
    icon: FileSpreadsheet,
    bg: "bg-violet-50",
    iconBg: "bg-violet-600",
    border: "border-violet-100",
  },
]

export default function SummaryCards() {
  return (
    <section className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
      {cards.map((card) => {
        const Icon = card.icon

        return (
          <div
            key={card.title}
            className={[
              "group relative overflow-hidden rounded-3xl border bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl",
              card.border,
            ].join(" ")}
          >
            <div className={["absolute inset-x-0 top-0 h-1", card.iconBg].join(" ")} />

            <div className="flex items-start justify-between">
              <div className="space-y-4">
                <p className="text-sm font-medium tracking-wide text-slate-500">{card.title}</p>

                <h2 className="text-3xl font-bold tracking-tight text-slate-900">{card.value}</h2>

                <p className="text-xs font-medium uppercase tracking-wider text-slate-400">Financial Overview</p>
              </div>

              <div
                className={[
                  "flex h-16 w-16 items-center justify-center rounded-2xl transition-all duration-300 group-hover:scale-105",
                  card.bg,
                ].join(" ")}
              >
                <div
                  className={[
                    "flex h-12 w-12 items-center justify-center rounded-xl text-white shadow-lg",
                    card.iconBg,
                  ].join(" ")}
                >
                  <Icon size={24} strokeWidth={2.2} />
                </div>
              </div>
            </div>

            <div className="mt-6 h-1 w-full overflow-hidden rounded-full bg-slate-100">
              <div className={["h-full w-3/4 rounded-full", card.iconBg].join(" ")} />
            </div>
          </div>
        )
      })}
    </section>
  )
}