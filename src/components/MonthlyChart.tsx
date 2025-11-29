"use client";

import React, { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

function getMonthLabels(last = 6) {
  const arr = [];
  const now = new Date();
  for (let i = last - 1; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    arr.push({ 
      year: d.getFullYear(), 
      month: d.getMonth(), 
      label: d.toLocaleString(undefined, { month: "short", year: "numeric" }) 
    });
  }
  return arr;
}

export default function MonthlyChart() {
  const [data, setData] = useState<{ name: string; total: number }[]>([]);

  useEffect(() => {
    (async () => {
      const { data: sessionData } = await supabase.auth.getSession();
      const userId = sessionData?.session?.user?.id;
      if (!userId) return;

      const months = getMonthLabels(6);
      const start = new Date(months[0].year, months[0].month, 1);
      const end = new Date(months[months.length - 1].year, months[months.length - 1].month + 1, 0);

      const { data: expenses } = await supabase
        .from("expenses")
        .select("amount,date")
        .gte("date", start.toISOString().split("T")[0])
        .lte("date", end.toISOString().split("T")[0])
        .eq("user_id", userId);

      const series = months.map((m) => {
        const s = new Date(m.year, m.month, 1);
        const e = new Date(m.year, m.month + 1, 0);
        const total = (expenses || []).reduce((sum: number, ex: any) => {
          const d = new Date(ex.date);
          if (d >= s && d <= e) return sum + Number(ex.amount);
          return sum;
        }, 0);
        return { name: m.label, total };
      });

      setData(series);
    })();
  }, []);

  return (
    <div className="w-full h-56 bg-white dark:bg-zinc-900 rounded-xl p-4 shadow">
      <h3 className="font-semibold mb-2">Last 6 months</h3>
      <ResponsiveContainer width="100%" height="80%">
        <LineChart data={data}>
          <XAxis dataKey="name" tick={{ fontSize: 11 }} />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="total" stroke="#7C3AED" strokeWidth={3} dot={{ r: 3 }} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
