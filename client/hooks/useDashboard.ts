import { useEffect, useState } from "react";
import dashboardService from "../services/dashboard.service";

export function useDashboard() {
  const [summary, setSummary] = useState<any>(null);
  const [budgetChart, setBudgetChart] = useState<any[]>([]);
  const [fundChart, setFundChart] = useState<any[]>([]);
  const [recentTransactions, setRecentTransactions] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadDashboard = async () => {
    try {
      setLoading(true);
      setError(null);

      const [summaryData, budgetData, fundData, transactionData] =
        await Promise.all([
          dashboardService.getSummary(),
          dashboardService.getBudgetChart(),
          dashboardService.getFundChart(),
          dashboardService.getRecentTransactions(),
        ]);

      setSummary(summaryData);
      setBudgetChart(budgetData);
      setFundChart(fundData);
      setRecentTransactions(transactionData);
    } catch (err: any) {
      setError(err.message || "Failed to load dashboard.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  return {
    summary,
    budgetChart,
    fundChart,
    recentTransactions,
    loading,
    error,
    refresh: loadDashboard,
  };
}