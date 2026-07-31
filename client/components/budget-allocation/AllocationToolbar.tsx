"use client";

import { Search, Plus, Filter } from "lucide-react";

export default function AllocationToolbar() {
  return (
    <div className="bg-white border border-gray-200 rounded-2xl shadow-sm p-5">

      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">

        {/* Left Side */}
        <div className="flex flex-col md:flex-row gap-4 flex-1">

          {/* Search */}
          <div className="relative w-full md:max-w-md">
            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              type="text"
              placeholder="Search allocation..."
              className="w-full pl-11 pr-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent transition-all"
            />
          </div>

          {/* Category */}
          <div className="relative">
            <Filter
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <select
              className="appearance-none pl-11 pr-10 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent bg-white text-gray-700 min-w-[210px]"
            >
              <option>All Categories</option>
              <option>Personnel Services</option>
              <option>MOOE</option>
              <option>Capital Outlay</option>
            </select>
          </div>

          {/* Status */}
          <select
            className="appearance-none px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent bg-white text-gray-700 min-w-[180px]"
          >
            <option>All Status</option>
            <option>Approved</option>
            <option>Pending</option>
            <option>Rejected</option>
            <option>Draft</option>
          </select>

        </div>

        {/* Right Side */}
        <button
          className="flex items-center justify-center gap-2 bg-[#0B2D89] hover:bg-[#123aaf] text-white font-semibold px-6 py-3 rounded-xl transition-all duration-300 shadow-sm hover:shadow-md"
        >
          <Plus size={20} />

          <span>Add Allocation</span>
        </button>

      </div>

    </div>
  );
}