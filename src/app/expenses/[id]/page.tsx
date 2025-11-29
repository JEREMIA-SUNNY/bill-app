"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import { useRouter, useParams } from "next/navigation";
import { Expense } from "@/types/expense";

export default function ExpenseDetail() {
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;

  const [expense, setExpense] = useState<Expense | null>(null);

  useEffect(() => {
    const load = async () => {
      const { data } = await supabase
        .from("expenses")
        .select("*")
        .eq("id", id)
        .single();

      setExpense(data);
    };

    load();
  }, [id]);

  const updateExpense = async () => {
    if (!expense) return;

    const { error } = await supabase
      .from("expenses")
      .update({
        title: expense.title,
        amount: expense.amount,
        category: expense.category,
        date: expense.date,
        notes: expense.notes,
      })
      .eq("id", id);

    if (!error) {
      alert("Updated!");
      router.push("/expenses");
    }
  };

  const deleteExpense = async () => {
    await supabase.from("expenses").delete().eq("id", id);
    alert("Deleted");
    router.push("/expenses");
  };

  if (!expense) return <p>Loading...</p>;

  return (
    <div className="max-w-xl mx-auto p-4 space-y-4">
      <h1 className="text-2xl font-semibold">Edit Expense</h1>

      <input
        value={expense.title}
        onChange={(e) => setExpense({ ...expense, title: e.target.value })}
        className="w-full border p-2 rounded"
      />

      <input
        type="number"
        value={expense.amount}
        onChange={(e) =>
          setExpense({ ...expense, amount: Number(e.target.value) })
        }
        className="w-full border p-2 rounded"
      />

      <select
        value={expense.category}
        onChange={(e) => setExpense({ ...expense, category: e.target.value })}
        className="w-full border p-2 rounded"
      >
        <option>Food</option>
        <option>Travel</option>
        <option>Bills</option>
        <option>Shopping</option>
        <option>Other</option>
      </select>

      <input
        type="date"
        value={expense.date}
        onChange={(e) => setExpense({ ...expense, date: e.target.value })}
        className="w-full border p-2 rounded"
      />

      <textarea
        value={expense.notes || ""}
        onChange={(e) => setExpense({ ...expense, notes: e.target.value })}
        className="w-full border p-2 rounded"
      />

      <div className="flex gap-2">
        <button
          onClick={updateExpense}
          className="bg-blue-600 text-white px-4 py-2 rounded w-full"
        >
          Save Changes
        </button>

        <button
          onClick={deleteExpense}
          className="bg-red-600 text-white px-4 py-2 rounded w-full"
        >
          Delete
        </button>
      </div>
    </div>
  );
}
