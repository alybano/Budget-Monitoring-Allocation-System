"use client";

import AllocationStatusBadge from "./AllocationStatusBadge";
import AllocationActions from "./AllocationActions";

const allocations = [
  {
    id: "BA-2026-001",
    office: "Accounting Office",
    category: "Personnel Services",
    fundSource: "General Fund",
    amount: "₱450,000",
    date: "Jan 12, 2026",
    status: "Approved",
  },
  {
    id: "BA-2026-002",
    office: "Budget Office",
    category: "MOOE",
    fundSource: "General Fund",
    amount: "₱125,000",
    date: "Jan 14, 2026",
    status: "Pending",
  },
  {
    id: "BA-2026-003",
    office: "Human Resource",
    category: "Capital Outlay",
    fundSource: "Trust Fund",
    amount: "₱780,000",
    date: "Jan 15, 2026",
    status: "Approved",
  },
  {
    id: "BA-2026-004",
    office: "Registrar",
    category: "MOOE",
    fundSource: "General Fund",
    amount: "₱95,000",
    date: "Jan 18, 2026",
    status: "Rejected",
  },
];

export default function AllocationTable() {
  return (
    <div className="bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden">
      <div className="overflow-x-auto">
        <table className="min-w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">
                Allocation No.
              </th>

              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">
                Office
              </th>

              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">
                Category
              </th>

              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">
                Fund Source
              </th>

              <th className="px-6 py-4 text-right text-sm font-semibold text-gray-600">
                Amount
              </th>

              <th className="px-6 py-4 text-center text-sm font-semibold text-gray-600">
                Date
              </th>

              <th className="px-6 py-4 text-center text-sm font-semibold text-gray-600">
                Status
              </th>

              <th className="px-6 py-4 text-center text-sm font-semibold text-gray-600">
                Actions
              </th>
            </tr>
          </thead>

          <tbody>
            {allocations.map((allocation) => (
              <tr
                key={allocation.id}
                className="border-b border-gray-100 hover:bg-gray-50 transition-colors"
              >
                <td className="px-6 py-5 font-semibold text-[#0B2D89]">
                  {allocation.id}
                </td>

                <td className="px-6 py-5 text-gray-700">
                  {allocation.office}
                </td>

                <td className="px-6 py-5 text-gray-700">
                  {allocation.category}
                </td>

                <td className="px-6 py-5 text-gray-700">
                  {allocation.fundSource}
                </td>

                <td className="px-6 py-5 text-right font-semibold text-gray-900">
                  {allocation.amount}
                </td>

                <td className="px-6 py-5 text-center text-gray-700">
                  {allocation.date}
                </td>

                <td className="px-6 py-5 text-center">
                  <AllocationStatusBadge
                    status={allocation.status}
                  />
                </td>

                <td className="px-6 py-5">
                  <AllocationActions
                    onView={() => console.log("View", allocation.id)}
                    onEdit={() => console.log("Edit", allocation.id)}
                    onDelete={() => console.log("Delete", allocation.id)}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between px-6 py-4 bg-gray-50">
        <p className="text-sm text-gray-500">
          Showing 1–4 of 4 allocations
        </p>

        <div className="flex gap-2">
          <button className="px-4 py-2 rounded-lg border border-gray-300 text-sm hover:bg-gray-100">
            Previous
          </button>

          <button className="px-4 py-2 rounded-lg bg-[#0B2D89] text-white text-sm">
            1
          </button>

          <button className="px-4 py-2 rounded-lg border border-gray-300 text-sm hover:bg-gray-100">
            Next
          </button>
        </div>
      </div>
    </div>
  );
}