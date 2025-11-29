"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";

export default function ResetPasswordPage() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleReset() {
    setMessage("");

    if (password !== confirmPassword) {
      setMessage("Passwords do not match");
      return;
    }

    if (password.length < 6) {
      setMessage("Password must be at least 6 characters");
      return;
    }

    setLoading(true);

    const { error } = await supabase.auth.updateUser({
      password: password,
    });

    setLoading(false);

    if (error) {
      setMessage(error.message);
      return;
    }

    setMessage("Password updated successfully! Redirecting...");
    setTimeout(() => {
      router.push("/dashboard");
    }, 2000);
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-md mx-auto p-6 bg-white dark:bg-zinc-900 rounded-2xl shadow border mt-20"
    >
      <h1 className="text-2xl font-bold mb-6 text-center">Reset Password</h1>

      <div className="space-y-4">
        <div>
          <label className="text-sm text-zinc-500">New Password</label>
          <input
            type="password"
            className="w-full border p-3 rounded mt-1 bg-transparent"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter new password"
          />
        </div>

        <div>
          <label className="text-sm text-zinc-500">Confirm Password</label>
          <input
            type="password"
            className="w-full border p-3 rounded mt-1 bg-transparent"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="Confirm new password"
          />
        </div>

        <button
          onClick={handleReset}
          disabled={loading}
          className="w-full bg-blue-600 text-white p-3 rounded-lg shadow hover:bg-blue-700 disabled:opacity-50"
        >
          {loading ? "Updating..." : "Update Password"}
        </button>

        {message && (
          <p
            className={`text-center text-sm mt-4 ${
              message.includes("success") ? "text-green-600" : "text-red-600"
            }`}
          >
            {message}
          </p>
        )}
      </div>
    </motion.div>
  );
}
