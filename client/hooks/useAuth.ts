import { useState } from "react";
import { login as loginService } from "@/services/auth.service";

export function useAuth() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

const login = async (username: string, password: string) => {
  try {
    setLoading(true);
    setError(null);

    return await loginService({
      username,
      password,
    });
  } catch (err: any) {
    setError(err.response?.data?.message || "Login failed.");
    throw err;
  } finally {
    setLoading(false);
  }
};

  return {
    login,
    loading,
    error,
  };
}