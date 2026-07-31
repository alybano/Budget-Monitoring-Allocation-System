import { useEffect, useState } from "react";
import raodService from "../services/raod.service";

export function useRAOD() {
  const [raod, setRAOD] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadRAOD = async () => {
    try {
      setLoading(true);
      setError(null);

      const data = await raodService.getAll();
      setRAOD(data);
    } catch (err: any) {
      setError(err.message || "Failed to load RAOD.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadRAOD();
  }, []);

  return {
    raod,
    loading,
    error,
    refresh: loadRAOD,
  };
}