export interface BudgetAllocation {
  id: number;
  office: string;
  fundSource: string;
  amount: number;
  remainingBalance: number;
  fiscalYear: number;
}