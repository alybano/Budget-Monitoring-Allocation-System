"use client";

import {
  ArcElement,
  Chart as ChartJS,
  Tooltip,
  Legend,
} from "chart.js";
import { Doughnut } from "react-chartjs-2";

ChartJS.register(ArcElement, Tooltip, Legend);

const data = {
  labels: [
    "Personnel Services",
    "MOOE",
    "Capital Outlay",
  ],
  datasets: [
    {
      data: [520000, 320000, 180000],
      backgroundColor: [
        "#2563EB",
        "#10B981",
        "#F59E0B",
      ],
      borderWidth: 0,
      borderRadius: 8,
      hoverOffset: 12,
      spacing: 4,
    },
  ],
};

const options = {
  responsive: true,
  maintainAspectRatio: false,
  cutout: "72%",
  plugins: {
    legend: {
      position: "bottom" as const,
      labels: {
        usePointStyle: true,
        pointStyle: "circle" as const,
        boxWidth: 10,
        padding: 24,
        color: "#475569",
        font: {
          size: 13,
          weight: 600,
        },
      },
    },
    tooltip: {
      backgroundColor: "#0F172A",
      cornerRadius: 12,
      padding: 12,
    },
  },
};

export default function FundChart() {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm transition-all duration-300 hover:shadow-lg">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-800">
            Budget Allocation
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Distribution of Approved Budget
          </p>
        </div>
      </div>

      <div className="flex h-[340px] items-center justify-center">
        <Doughnut data={data} options={options} />
      </div>
    </div>
  );
}