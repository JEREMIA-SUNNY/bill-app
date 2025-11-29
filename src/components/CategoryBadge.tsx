"use client";

import React from "react";
import { categoryColor, categoryIcon } from "@/lib/colors";

export default function CategoryBadge({ category }: { category: string }) {
  const color = categoryColor[category] ?? "bg-zinc-100 text-zinc-700";
  const icon = categoryIcon[category] ?? "🔖";

  return (
    <span
      className={`inline-flex items-center gap-2 px-2 py-1 rounded-full text-xs font-semibold ${color}`}
    >
      <span>{icon}</span>
      <span className="leading-none">{category}</span>
    </span>
  );
}
