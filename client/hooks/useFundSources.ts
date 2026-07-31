import { useEffect, useState } from "react";
import fundSourcesService from "../services/fundSources.service";

export function useFundSources() {
  const [fundSources, setFundSources] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadFundSources = async () => {
    try {
      setLoading(true);
      setError(null);

      const data = await fundSourcesService.getAll();
      setFundSources(data);
    } catch (err: any) {
      setError(err.message || "Failed to load fund sources.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadFundSources();
  }, []);

  return {
    fundSources,
    loading,
    error,
    refresh: loadFundSources,
  };
}