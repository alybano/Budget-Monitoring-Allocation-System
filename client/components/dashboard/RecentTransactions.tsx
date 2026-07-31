"use client";

import Card from "../ui/Card";

const transactions = [
  {
    date: "2026-01-10",
    description: "Office Supplies",
    amount: "₱25,000.00",
    status: "Approved",
  },
  {
    date: "2026-01-12",
    description: "Training Expenses",
    amount: "₱18,500.00",
    status: "Pending",
  },
  {
    date: "2026-01-14",
    description: "ICT Equipment",
    amount: "₱75,000.00",
    status: "Approved",
  },
];

export default function RecentTransactions() {
  return (
    <Card title="Recent Transactions">
      <div className="overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead className="border-b bg-gray-50">
            <tr>
              <th className="px-4 py-3 text-left">Date</th>
              <th className="px-4 py-3 text-left">Description</th>
              <th className="px-4 py-3 text-right">Amount</th>
              <th className="px-4 py-3 text-center">Status</th>
            </tr>
          </thead>

          <tbody>
            {transactions.map((transaction, index) => (
              <tr
                key={index}
                className="border-b hover:bg-gray-50"
              >
                <td className="px-4 py-3">
                  {transaction.date}
                </td>

                <td className="px-4 py-3">
                  {transaction.description}
                </td>

                <td className="px-4 py-3 text-right font-medium">
                  {transaction.amount}
                </td>

                <td className="px-4 py-3 text-center">
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      transaction.status === "Approved"
                        ? "bg-green-100 text-green-700"
                        : "bg-yellow-100 text-yellow-700"
                    }`}
                  >
                    {transaction.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}