"use client";

import React, { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

function startOfWeek(d: Date) {
  const wd = new Date(d);
  const day = wd.getDay();
  wd.setDate(wd.getDate() - day + 1); // week start Monday
  wd.setHours(0, 0, 0, 0);
  return wd;
}

function formatWeekLabel(d: Date) {
  const start = new Date(d);
  const end = new Date(d);
  end.setDate(start.getDate() + 6);
  return `${start.toLocaleDateString()} - ${end.toLocaleDateString()}`;
}

export default function WeeklyChart() {
  const [data, setData] = useState<{ name: string; total: number }[]>([]);

  useEffect(() => {
    (async () => {
      const { data: sessionData } = await supabase.auth.getSession();
      const userId = sessionData?.session?.user?.id;
      if (!userId) return;

      // compute 4 week ranges (start dates)
      const today = new Date();
      const startThisWeek = startOfWeek(today);
      const weeks = [];
      for (let i = 3; i >= 0; i--) {
        const s = new Date(startThisWeek);
        s.setDate(s.getDate() - i * 7);
        weeks.push(s);
      }

      // fetch all expenses for last 28 days
      const earliest = new Date(weeks[0]);
      const latest = new Date(weeks[weeks.length - 1]);
      latest.setDate(latest.getDate() + 6);

      const { data: expenses } = await supabase
        .from("expenses")
        .select("amount,date")
        .gte("date", earliest.toISOString().split("T")[0])
        .lte("date", latest.toISOString().split("T")[0])
        .eq("user_id", userId);

      const series = weeks.map((s) => {
        const eStart = s;
        const eEnd = new Date(s);
        eEnd.setDate(eStart.getDate() + 6);

        const total = (expenses || []).reduce((sum: number, ex: any) => {
          const d = new Date(ex.date);
          if (d >= eStart && d <= eEnd) return sum + Number(ex.amount);
          return sum;
        }, 0);

        return { name: formatWeekLabel(s), total };
      });

      setData(series);
    })();
  }, []);

  return (
    <div className="w-full h-56 bg-white dark:bg-zinc-900 rounded-xl p-4 shadow">
      <h3 className="font-semibold mb-2">Last 4 weeks</h3>
      <ResponsiveContainer width="100%" height="80%">
        <BarChart data={data}>
          <XAxis dataKey="name" tick={{ fontSize: 10 }} />
          <YAxis />
          <Tooltip />
          <Bar dataKey="total" fill="#60A5FA" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
