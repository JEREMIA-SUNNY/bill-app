"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import { Expense } from "@/types/expense";
import { useRouter } from "next/navigation";

export default function ExpensesPage() {
  const router = useRouter();

  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [filtered, setFiltered] = useState<Expense[]>([]);

  // Filters
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");

  useEffect(() => {
    const load = async () => {
      const {
        data: { session },
      } = await supabase.auth.getSession();

      if (!session) {
        router.push("/login");
        return;
      }

      const userId = session.user.id;

      const { data, error } = await supabase
        .from("expenses")
        .select("*")
        .eq("user_id", userId)
        .order("date", { ascending: false });

      if (!error && data) {
        setExpenses(data);
        setFiltered(data);
      }
    };

    load();
  }, [router]);

  // FILTER LOGIC
  useEffect(() => {
    let result = expenses;

    if (search.trim() !== "") {
      result = result.filter((e) =>
        e.title.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (category !== "") {
      result = result.filter((e) => e.category === category);
    }

    if (dateFrom) result = result.filter((e) => e.date >= dateFrom);
    if (dateTo) result = result.filter((e) => e.date <= dateTo);

    setFiltered(result);
  }, [search, category, dateFrom, dateTo, expenses]);

  return (
    <div className="max-w-2xl mx-auto p-4 space-y-4">
      <h1 className="text-3xl font-semibold mb-2">All Expenses</h1>

      {/* Filters */}
      <div className="space-y-2 bg-white p-4 rounded shadow">
        <input
          className="w-full p-2 border rounded"
          placeholder="Search by title..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          className="w-full p-2 border rounded"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="">All Categories</option>
          <option>Food</option>
          <option>Travel</option>
          <option>Bills</option>
          <option>Shopping</option>
          <option>Other</option>
        </select>

        <div className="flex gap-2">
          <input
            type="date"
            className="w-full p-2 border rounded"
            value={dateFrom}
            onChange={(e) => setDateFrom(e.target.value)}
          />
          <input
            type="date"
            className="w-full p-2 border rounded"
            value={dateTo}
            onChange={(e) => setDateTo(e.target.value)}
          />
        </div>
      </div>

      {/* ALL EXPENSE ITEMS */}
      <div className="space-y-3">
        {filtered.map((exp) => (
          <div
            key={exp.id}
            onClick={() => router.push(`/expenses/${exp.id}`)}
            className="p-3 border rounded bg-white flex justify-between cursor-pointer"
          >
            <div>
              <p className="font-medium">{exp.title}</p>
              <p className="text-xs text-gray-500">
                {new Date(exp.date).toLocaleDateString()}
              </p>
            </div>

            <p className="font-bold text-green-600">₹{exp.amount}</p>
          </div>
        ))}

        {filtered.length === 0 && (
          <p className="text-center text-gray-500 mt-6">No expenses found.</p>
        )}
      </div>
    </div>
  );
}
