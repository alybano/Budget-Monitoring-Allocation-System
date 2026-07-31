"use client";

import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { User, Lock, ArrowRight, Eye, EyeOff } from "lucide-react";
import { login } from "@/services/auth.service";

export default function LoginPage() {
  const router = useRouter();

  const [showPassword, setShowPassword] = useState(false);

  const [form, setForm] = useState({
    username: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      setLoading(true);

      const response = await login(form);

      localStorage.setItem("token", response.token);
      localStorage.setItem("user", JSON.stringify(response.user));

      router.push("/dashboard");
    } catch (error: any) {
      alert(error.response?.data?.message || "Login Failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center px-6 py-10">
      <div className="grid w-full max-w-6xl overflow-hidden rounded-[32px] border border-slate-200 bg-white shadow-2xl lg:grid-cols-2">

        {/* LEFT */}

        <div className="relative hidden overflow-hidden bg-gradient-to-br from-[#0B2D89] via-[#1546B0] to-[#2C6CF6] lg:flex lg:flex-col lg:justify-between p-12 text-white">

          <div className="absolute -left-20 -top-20 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
          <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-cyan-300/10 blur-3xl" />

          <div className="relative z-10">

            <div className="flex items-center gap-4">

              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white p-2 shadow-xl">
                <Image
                  src="/logo.png"
                  alt="University Logo"
                  width={52}
                  height={52}
                />
              </div>

              <div>
                <h2 className="text-2xl font-bold">
                  University of Abra
                </h2>

                <p className="text-sm text-blue-100">
                  Budget Monitoring and Allocation System
                </p>
              </div>

            </div>

            <div className="mt-24">

              <h1 className="text-5xl font-bold leading-tight">
                Welcome
                <br />
                Back.
              </h1>

              <p className="mt-6 max-w-md text-lg leading-8 text-blue-100">
                Securely manage budgets, monitor allocations,
                track obligations, and generate financial reports
                in one centralized platform.
              </p>

            </div>

          </div>

          <div className="relative z-10 text-sm text-blue-100">
            © 2026 University of Abra • Financial Management System
          </div>

        </div>

        {/* RIGHT */}

        <div className="flex items-center justify-center bg-white px-8 py-12 lg:px-16">

          <div className="w-full max-w-md">

            <div className="mb-10">

              <h2 className="text-4xl font-bold text-slate-900">
                Sign In
              </h2>

              <p className="mt-3 text-slate-500">
                Enter your credentials to access your account.
              </p>

            </div>

            <form
              onSubmit={handleLogin}
              className="space-y-6"
            >

              <div>

                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Username
                </label>

                <div className="relative">

                  <User
                    size={20}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <input
                    type="text"
                    name="username"
                    value={form.username}
                    onChange={handleChange}
                    placeholder="Enter your username"
                    required
                    className="h-14 w-full rounded-2xl border border-slate-300 bg-slate-50 pl-12 pr-4 text-slate-800 outline-none transition-all duration-300 focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-100"
                  />

                </div>

              </div>

              <div>

                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Password
                </label>

                <div className="relative">

                  <Lock
                    size={20}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={form.password}
                    onChange={handleChange}
                    placeholder="Enter your password"
                    required
                    className="h-14 w-full rounded-2xl border border-slate-300 bg-slate-50 pl-12 pr-14 text-slate-800 outline-none transition-all duration-300 focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-100"
                  />

                  <button
                    type="button"
                    onClick={() =>
                      setShowPassword(!showPassword)
                    }
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-blue-600"
                  >
                    {showPassword ? (
                      <EyeOff size={20} />
                    ) : (
                      <Eye size={20} />
                    )}
                  </button>

                </div>

              </div>

              <button
                type="submit"
                disabled={loading}
                className="flex h-14 w-full items-center justify-center gap-3 rounded-2xl bg-[#0B2D89] text-base font-semibold text-white shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#1546B0] hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "Signing In..." : "Sign In"}

                {!loading && <ArrowRight size={20} />}
              </button>

            </form>

          </div>

        </div>

      </div>
    </main>
  );
}