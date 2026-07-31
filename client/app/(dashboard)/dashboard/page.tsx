import DashboardCards from "@/components/dashboard/DashboardCards";
import BudgetChart from "@/components/dashboard/BudgetChart";
import FundChart from "@/components/dashboard/FundChart";
import RecentTransactions from "@/components/dashboard/RecentTransactions";

export default function DashboardPage() {
  return (
    <>
      <div className="mt-2">
        <DashboardCards />
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <BudgetChart />
        </div>

        <FundChart />
      </div>

      <div className="mt-8">
        <RecentTransactions />
      </div>
    </>
  );
}