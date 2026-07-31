export interface DashboardSummary {
  totalBudget: number;
  totalAllocation: number;
  totalObligated: number;
  remainingBudget: number;
}

export interface BudgetChartData {
  label: string;
  amount: number;
}

export interface FundChartData {
  fundSource: string;
  amount: number;
}

export interface RecentTransaction {
  id: number;
  description: string;
  amount: number;
  date: string;
}