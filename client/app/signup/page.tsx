"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { register } from "@/services/auth.service";

export default function SignupPage() {
  const router = useRouter();

  const [form, setForm] = useState({
    first_name: "",
    middle_name: "",
    last_name: "",
    username: "",
    email: "",
    password: "",
    role: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      setLoading(true);

      await register(form);

      alert("Registration submitted successfully.");

      router.push("/login");
    } catch (error: any) {
      alert(error.response?.data?.message || "Registration failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-100">
      <form
        onSubmit={handleSignup}
        className="bg-white p-8 rounded-xl shadow-lg w-full max-w-lg"
      >
        <h1 className="text-3xl font-bold text-center mb-6">
          Create Account
        </h1>

        <input
          name="first_name"
          placeholder="First Name"
          onChange={handleChange}
          className="w-full border p-3 rounded mb-3"
          required
        />

        <input
          name="middle_name"
          placeholder="Middle Name"
          onChange={handleChange}
          className="w-full border p-3 rounded mb-3"
        />

        <input
          name="last_name"
          placeholder="Last Name"
          onChange={handleChange}
          className="w-full border p-3 rounded mb-3"
          required
        />

        <input
          name="username"
          placeholder="Username"
          onChange={handleChange}
          className="w-full border p-3 rounded mb-3"
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          onChange={handleChange}
          className="w-full border p-3 rounded mb-3"
          required
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          onChange={handleChange}
          className="w-full border p-3 rounded mb-3"
          required
        />

        <select
          name="role"
          onChange={handleChange}
          className="w-full border p-3 rounded mb-5"
          required
        >
          <option value="">Select Role</option>
          <option value="Budget Officer">Budget Officer</option>
          <option value="Accounting Officer">Accounting Officer</option>
        </select>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-green-600 text-white p-3 rounded-lg"
        >
          {loading ? "Creating Account..." : "Sign Up"}
        </button>

        <p className="text-center mt-5">
          Already have an account?{" "}
          <a href="/login" className="text-blue-600 font-semibold">
            Login
          </a>
        </p>
      </form>
    </main>
  );
}