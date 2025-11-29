"use client";

import React, { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import { motion } from "framer-motion";
import CategoryBadge from "./CategoryBadge";

export default function EnhancedAddExpense() {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState<string>("");
  const [category, setCategory] = useState("");
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [notes, setNotes] = useState("");
  const [categories, setCategories] = useState<string[]>([]);
  const [showNewCategory, setShowNewCategory] = useState(false);
  const [newCategory, setNewCategory] = useState("");
  const [loading, setLoading] = useState(false);

  async function loadCategories() {
    const { data } = await supabase
      .from("categories")
      .select("name")
      .order("name", { ascending: true });
    setCategories(data?.map((c: any) => c.name) || []);
  }

  useEffect(() => {
    loadCategories();
  }, []);

  const createCategory = async () => {
    const name = newCategory.trim();
    if (!name) return;
    const { data, error } = await supabase.from("categories").insert({
      name,
      user_id: null, // global category
    });
    if (error) {
      alert(error.message);
      return;
    }
    setCategories((p) => [...p, name]);
    setCategory(name);
    setNewCategory("");
    setShowNewCategory(false);
  };

  const submit = async () => {
    if (!title.trim() || !amount) {
      alert("Enter title and amount");
      return;
    }
    setLoading(true);
    const { data: sessionData } = await supabase.auth.getSession();
    const userId = sessionData?.session?.user?.id;
    if (!userId) {
      alert("Please login");
      setLoading(false);
      return;
    }

    const { error } = await supabase.from("expenses").insert({
      user_id: userId,
      title: title.trim(),
      amount: Number(amount),
      category: category || "Other",
      date,
      notes: notes || null,
    });

    setLoading(false);
    if (error) return alert(error.message);

    // clear form
    setTitle("");
    setAmount("");
    setCategory("");
    setNotes("");
    alert("Expense added");
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="max-w-lg mx-auto p-6 bg-white dark:bg-zinc-900 rounded-2xl shadow-lg border"
    >
      <h2 className="text-xl font-semibold mb-4">Add Expense</h2>

      <div className="space-y-3">
        <input
          className="w-full border p-3 rounded bg-transparent"
          placeholder="Title (e.g., Breakfast)"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <div className="grid grid-cols-2 gap-3">
          <input
            className="w-full border p-3 rounded bg-transparent"
            placeholder="Amount"
            inputMode="numeric"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
          <input
            type="date"
            className="w-full border p-3 rounded bg-transparent"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </div>

        <div>
          <label className="text-sm font-medium mb-1 block">Category</label>
          <select
            className="w-full border p-3 rounded bg-transparent"
            value={category}
            onChange={(e) => {
              if (e.target.value === "__new__") {
                setShowNewCategory(true);
              } else {
                setCategory(e.target.value);
              }
            }}
          >
            <option value="">Select category</option>
            {categories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
            <option value="__new__">+ Add new category…</option>
          </select>

          {showNewCategory && (
            <div className="mt-3 flex gap-2">
              <input
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value)}
                placeholder="New category name"
                className="flex-1 border p-3 rounded bg-transparent"
              />
              <button
                onClick={createCategory}
                className="px-4 py-2 bg-blue-600 text-white rounded"
              >
                Save
              </button>
            </div>
          )}
        </div>

        <textarea
          className="w-full border p-3 rounded bg-transparent"
          placeholder="Notes (optional)"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
        />

        {category && (
          <div className="flex items-center gap-3">
            <span className="text-sm text-gray-500">Selected:</span>
            <CategoryBadge category={category} />
          </div>
        )}

        <div className="flex gap-3">
          <button
            onClick={submit}
            disabled={loading}
            className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white p-3 rounded-lg font-semibold shadow"
          >
            {loading ? "Saving..." : "Add Expense"}
          </button>

          <button
            onClick={() => {
              setTitle("");
              setAmount("");
              setCategory("");
              setNotes("");
            }}
            className="px-4 py-3 border rounded-lg"
          >
            Reset
          </button>
        </div>
      </div>
    </motion.div>
  );
}
