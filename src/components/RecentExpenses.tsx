"use client";

import React from "react";
import { Expense } from "@/types/expense";
import CategoryBadge from "./CategoryBadge";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { categoryIcon } from "@/lib/colors";

interface Props {
  expenses: Expense[];
}

export default function RecentExpenses({ expenses }: Props) {
  const router = useRouter();

  return (
    <div className="space-y-3">
      {expenses.map((exp) => (
        <motion.div
          key={exp.id}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex justify-between items-center p-4 bg-white dark:bg-zinc-900 rounded-xl shadow-sm border border-zinc-200 dark:border-zinc-800"
        >
          <div className="flex items-start gap-3">
            <div className="w-12 h-12 rounded-lg bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center text-xl">
              <span>{categoryIcon[exp.category] ?? "🔖"}</span>
            </div>

            <div>
              <p className="font-semibold">{exp.title}</p>
              <p className="text-xs text-zinc-500">
                {new Date(exp.date).toLocaleDateString()}
              </p>
              <div className="mt-2">
                <CategoryBadge category={exp.category} />
              </div>
            </div>
          </div>

          <div className="flex flex-col items-end gap-2">
            <div className="text-lg font-bold text-green-600">₹{exp.amount}</div>
            <div className="flex gap-2">
              <button
                onClick={() => router.push(`/expenses/${exp.id}`)}
                className="text-xs text-blue-600 hover:underline"
              >
                Edit
              </button>
            </div>
          </div>
        </motion.div>
      ))}

      {expenses.length === 0 && (
        <p className="text-center text-zinc-500">No expenses found.</p>
      )}
    </div>
  );
}


