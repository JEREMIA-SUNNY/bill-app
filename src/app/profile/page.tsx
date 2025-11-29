"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";

export default function ProfilePage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<any>(null);

  const [displayName, setDisplayName] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    (async () => {
      const {
        data: { session },
      } = await supabase.auth.getSession();

      if (!session) {
        router.push("/login");
        return;
      }

      setUser(session.user);
      setDisplayName(session.user.user_metadata?.name || "");
      setLoading(false);
    })();
  }, [router]);

  async function updateName() {
    setMessage("");

    const { error } = await supabase.auth.updateUser({
      data: { name: displayName },
    });

    if (error) return setMessage(error.message);

    setMessage("Name updated successfully!");
  }

  async function sendPasswordReset() {
    const email = user?.email;
    if (!email) return;

    let { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${location.origin}/reset-password`,
    });

    if (error) return setMessage(error.message);

    setMessage("Password reset email sent!");
  }

  async function logout() {
    await supabase.auth.signOut();
    router.push("/login");
  }

  if (loading) return <p className="text-center mt-10">Loading profile…</p>;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-lg mx-auto p-6 bg-white dark:bg-zinc-900 rounded-2xl shadow border mt-6"
    >
      <h1 className="text-2xl font-bold mb-4 text-center">My Profile</h1>

      {/* Avatar */}
      <div className="flex justify-center mb-4">
        <img
          src={`https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(
            user.email
          )}&backgroundColor=3b82f6&fontSize=36`}
          alt="avatar"
          className="w-20 h-20 rounded-full shadow"
        />
      </div>

      {/* Email */}
      <div className="mb-4">
        <p className="text-sm text-zinc-500">Email</p>
        <p className="text-lg font-medium">{user.email}</p>
      </div>

      {/* Created */}
      <div className="mb-6">
        <p className="text-sm text-zinc-500">Account Created</p>
        <p className="text-lg font-medium">
          {new Date(user.created_at).toLocaleDateString()}
        </p>
      </div>

      {/* Update Name */}
      <div className="mb-6">
        <label className="text-sm text-zinc-500">Display Name</label>
        <input
          className="w-full border p-3 rounded mt-1 bg-transparent"
          value={displayName}
          onChange={(e) => setDisplayName(e.target.value)}
          placeholder="Enter name"
        />
        <button
          onClick={updateName}
          className="mt-3 w-full bg-blue-600 text-white p-3 rounded-lg shadow hover:bg-blue-700"
        >
          Update Name
        </button>
      </div>

      {/* Password reset */}
      <div className="mb-6">
        <button
          onClick={sendPasswordReset}
          className="w-full border p-3 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800"
        >
          Send Password Reset Email
        </button>
      </div>

      {/* Logout */}
      <button
        onClick={logout}
        className="w-full bg-red-600 text-white p-3 rounded-lg shadow hover:bg-red-700"
      >
        Logout
      </button>

      {message && (
        <p className="text-center text-sm text-green-600 mt-4">{message}</p>
      )}
    </motion.div>
  );
}
