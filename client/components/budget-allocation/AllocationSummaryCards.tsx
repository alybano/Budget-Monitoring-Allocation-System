"use client";

import {
  Wallet,
  BadgeDollarSign,
  PiggyBank,
  FileText,
} from "lucide-react";

import StatCard from "@/components/dashboard/StatCard";

export default function AllocationSummaryCards() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

      <StatCard
        title="Total Budget"
        value="₱12,500,000"
        change="+5.2%"
        positive={true}
        Icon={Wallet}
        bgColor="bg-blue-100"
        iconColor="text-[#2563EB]"
      />

      <StatCard
        title="Allocated Budget"
        value="₱9,350,000"
        change="+3.8%"
        positive={true}
        Icon={BadgeDollarSign}
        bgColor="bg-green-100"
        iconColor="text-green-600"
      />

      <StatCard
        title="Remaining Budget"
        value="₱3,150,000"
        change="-2.1%"
        positive={false}
        Icon={PiggyBank}
        bgColor="bg-yellow-100"
        iconColor="text-yellow-600"
      />

      <StatCard
        title="Total Allocations"
        value="124"
        change="+8.4%"
        positive={true}
        Icon={FileText}
        bgColor="bg-purple-100"
        iconColor="text-purple-600"
      />

    </div>
  );
}