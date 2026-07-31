import { useEffect, useState } from "react";
import budgetAllocationService from "../services/budgetAllocation.service";

export function useBudgetAllocation() {
  const [allocations, setAllocations] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadAllocations = async () => {
    try {
      setLoading(true);
      setError(null);

      const data = await budgetAllocationService.getAll();
      setAllocations(data);
    } catch (err: any) {
      setError(err.message || "Failed to load budget allocations.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAllocations();
  }, []);

  return {
    allocations,
    loading,
    error,
    refresh: loadAllocations,
  };
}