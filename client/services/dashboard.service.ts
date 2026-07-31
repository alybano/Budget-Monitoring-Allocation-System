import api from "../lib/api";

export interface DashboardSummary {
  totalBudget: number;
  totalAllocation: number;
  totalObligated: number;
  remainingBudget: number;
}

export interface BudgetChartData {
  labels: string[];
  allocated: number[];
  obligated: number[];
}

export interface FundChartData {
  labels: string[];
  values: number[];
}

export interface RecentTransaction {
  id: number;
  date: string;
  referenceNo: string;
  payee: string;
  particulars: string;
  amount: number;
  status: string;
}

class DashboardService {
  async getSummary(): Promise<DashboardSummary> {
    const { data } = await api.get("/dashboard/summary");
    return data;
  }

  async getBudgetChart(): Promise<BudgetChartData> {
    const { data } = await api.get("/dashboard/budget-chart");
    return data;
  }

  async getFundChart(): Promise<FundChartData> {
    const { data } = await api.get("/dashboard/fund-chart");
    return data;
  }

  async getRecentTransactions(): Promise<RecentTransaction[]> {
    const { data } = await api.get("/dashboard/recent-transactions");
    return data;
  }

  async refreshDashboard() {
    const [summary, budgetChart, fundChart, recentTransactions] =
      await Promise.all([
        this.getSummary(),
        this.getBudgetChart(),
        this.getFundChart(),
        this.getRecentTransactions(),
      ]);

    return {
      summary,
      budgetChart,
      fundChart,
      recentTransactions,
    };
  }
}

const dashboardService = new DashboardService();

export default dashboardService;