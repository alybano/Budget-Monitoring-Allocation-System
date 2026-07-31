import { useEffect, useState } from "react";
import rbudService from "../services/rbud.service";

export function useRBUD() {
  const [rbud, setRBUD] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadRBUD = async () => {
    try {
      setLoading(true);
      setError(null);

      const data = await rbudService.getAll();
      setRBUD(data);
    } catch (err: any) {
      setError(err.message || "Failed to load RBUD.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadRBUD();
  }, []);

  return {
    rbud,
    loading,
    error,
    refresh: loadRBUD,
  };
}