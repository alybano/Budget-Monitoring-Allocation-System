"use client";

import { useEffect, useState } from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";
import { Line } from "react-chartjs-2";
import dashboardService, {
  BudgetChartData,
} from "@/services/dashboard.service";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
  Filler
);

export default function BudgetChart() {
  const [chart, setChart] = useState<BudgetChartData>({
    labels: [],
    allocated: [],
    obligated: [],
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadChart = async () => {
      try {
        const data = await dashboardService.getBudgetChart();
        setChart(data);
      } catch (error) {
        console.error("Failed to load budget chart:", error);
      } finally {
        setLoading(false);
      }
    };

    loadChart();
  }, []);

  const data = {
    labels: chart.labels,
    datasets: [
      {
        label: "Allocated Budget",
        data: chart.allocated,
        borderColor: "#2563EB",
        backgroundColor: "rgba(37,99,235,.12)",
        fill: true,
        tension: 0.45,
        pointRadius: 4,
        pointHoverRadius: 6,
        pointBackgroundColor: "#2563EB",
        pointBorderColor: "#fff",
        pointBorderWidth: 2,
      },
      {
        label: "Obligated Budget",
        data: chart.obligated,
        borderColor: "#10B981",
        backgroundColor: "rgba(16,185,129,.10)",
        fill: true,
        tension: 0.45,
        pointRadius: 4,
        pointHoverRadius: 6,
        pointBackgroundColor: "#10B981",
        pointBorderColor: "#fff",
        pointBorderWidth: 2,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    interaction: {
      mode: "index" as const,
      intersect: false,
    },
    plugins: {
      legend: {
        position: "top" as const,
        align: "end" as const,
        labels: {
          usePointStyle: true,
          pointStyle: "circle" as const,
          boxWidth: 8,
          color: "#334155",
          font: {
            size: 13,
            weight: 600,
          },
        },
      },
      tooltip: {
        backgroundColor: "#0F172A",
        padding: 12,
        cornerRadius: 12,
        displayColors: true,
      },
    },
    scales: {
      x: {
        grid: {
          display: false,
        },
        ticks: {
          color: "#64748B",
          font: {
            size: 12,
          },
        },
      },
      y: {
        beginAtZero: true,
        grid: {
          color: "#E2E8F0",
          drawBorder: false,
        },
        ticks: {
          color: "#64748B",
          font: {
            size: 12,
          },
        },
      },
    },
    elements: {
      line: {
        borderWidth: 3,
      },
    },
  };

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm transition-all duration-300 hover:shadow-lg">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-800">
            Budget Overview
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Budget Allocation vs Obligation
          </p>
        </div>
      </div>

      <div className="h-[390px]">
        {loading ? (
          <div className="flex h-full items-center justify-center">
            <div className="w-full space-y-4">
              <div className="h-6 w-48 animate-pulse rounded-lg bg-slate-200" />
              <div className="h-[300px] animate-pulse rounded-2xl bg-slate-100" />
            </div>
          </div>
        ) : (
          <Line data={data} options={options} />
        )}
      </div>
    </div>
  );
}