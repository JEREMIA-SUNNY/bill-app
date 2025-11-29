"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const register = async () => {
    const { error } = await supabase.auth.signUp({
      email,
      password,
    });

    if (error) {
      alert(error.message);
      return;
    }

    alert("Account created! Please check your email to confirm.");
    router.push("/login");
  };

  return (
    <div className="min-h-screen flex flex-col justify-center items-center gap-4">
      <h1 className="text-3xl font-semibold">Create Account</h1>

      <input
        type="email"
        placeholder="Email"
        className="border p-3 w-80 rounded"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="password"
        placeholder="Password"
        className="border p-3 w-80 rounded"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <button
        onClick={register}
        className="bg-blue-600 text-white px-4 py-2 rounded w-80"
      >
        Register
      </button>

      <p
        className="text-blue-600 cursor-pointer"
        onClick={() => router.push("/login")}
      >
        Already have an account? Login
      </p>
    </div>
  );
}
