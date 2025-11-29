"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import ExpensePie from "@/components/ExpensePie";
import RecentExpenses from "@/components/RecentExpenses";
import { Expense } from "@/types/expense";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import PageWrapper from "@/components/PageWrapper";
import SkeletonCard from "@/components/SkeletonCard";
import WeeklyChart from "@/components/WeeklyChart";
import MonthlyChart from "@/components/MonthlyChart";

// Helper to calculate start of month
function getMonthRange() {
  const now = new Date();
  const start = new Date(now.getFullYear(), now.getMonth(), 1)
    .toISOString()
    .split("T")[0];
  const end = new Date(now.getFullYear(), now.getMonth() + 1, 0)
    .toISOString()
    .split("T")[0];
  return { start, end };
}

export default function DashboardPage() {
  const router = useRouter();
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [loading, setLoading] = useState(true);
  const [userId, setUserId] = useState<string | null>(null);

  useEffect(() => {
    const load = async () => {
      const {
        data: { session },
      } = await supabase.auth.getSession();

      if (!session) {
        router.push("/login");
        return;
      }

      const uid = session.user.id;
      setUserId(uid);

      const { start, end } = getMonthRange();

      // Fetch all expenses this month
      const { data, error } = await supabase
        .from("expenses")
        .select("*")
        .gte("date", start)
        .lte("date", end)
        .eq("user_id", uid)
        .order("date", { ascending: false });

      if (!error && data) {
        setExpenses(data);
      }
      setLoading(false);
    };

    load();
  }, [router]);

  if (loading) {
    return (
      <div className="p-4 space-y-4 max-w-2xl mx-auto">
        <SkeletonCard />
        <SkeletonCard />
        <SkeletonCard />
      </div>
    );
  }

  if (!userId) {
    return null; // Will redirect
  }

  // Total for this month
  const total = expenses.reduce(
    (sum: number, e: Expense) => sum + Number(e.amount),
    0
  );

  // Group by category
  const categoryTotals: Record<string, number> = {};

  expenses.forEach((e: Expense) => {
    if (!categoryTotals[e.category]) categoryTotals[e.category] = 0;
    categoryTotals[e.category] += Number(e.amount);
  });

  const pieData = Object.keys(categoryTotals).map((cat) => ({
    name: cat,
    value: categoryTotals[cat],
  }));

  const recent = expenses.slice(0, 5); // last 5

  return (
    <PageWrapper>
      <div className="max-w-2xl mx-auto p-4 space-y-6">
        <h1 className="text-3xl font-semibold text-center">Dashboard</h1>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-6 rounded-2xl shadow-lg bg-gradient-to-br from-blue-600 to-purple-600 text-white"
        >
          <p className="text-sm opacity-80">Total Spent This Month</p>
          <p className="text-4xl font-bold mt-2">₹{total}</p>
        </motion.div>

        {/* Pie chart */}
        {pieData.length > 0 && (
          <div className="bg-white dark:bg-zinc-900 rounded-xl shadow-xl p-6 border border-white/20 dark:border-zinc-800 glow">
            <ExpensePie data={pieData} />
          </div>
        )}

        {/* Analytics Charts */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <WeeklyChart />
          <MonthlyChart />
        </div>

        {/* Recent expenses */}
        <div>
          <h2 className="text-xl font-semibold mb-2">Recent Expenses</h2>
          <RecentExpenses expenses={recent} />
        </div>
      </div>
    </PageWrapper>
  );
}
