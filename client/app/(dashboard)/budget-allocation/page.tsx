import AllocationSummaryCards from "@/components/budget-allocation/AllocationSummaryCards";
import AllocationToolbar from "@/components/budget-allocation/AllocationToolbar";
import AllocationTable from "@/components/budget-allocation/AllocationTable";

export default function BudgetAllocationPage() {
  return (
    <div className="space-y-8">

      {/* Header */}
      <div>
        <h1 className="text-5xl font-bold text-[#0B2D89]">
          Budget Allocation
        </h1>

        <p className="mt-2 text-lg text-gray-600">
          Manage and monitor budget allocations across all offices.
        </p>
      </div>

      {/* Summary Cards */}
      <AllocationSummaryCards />

      {/* Toolbar */}
      <AllocationToolbar />

      {/* Allocation Table */}
      <AllocationTable />

    </div>
  );
}