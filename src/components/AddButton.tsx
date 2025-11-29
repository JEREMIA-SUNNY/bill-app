"use client";

import Link from "next/link";
import { Plus } from "lucide-react";

export default function AddButton() {
  return (
    <Link
      href="/add"
      className="fixed bottom-20 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-blue-600 text-white shadow-xl transition-all hover:scale-105 active:scale-95 md:bottom-10 md:right-10"
    >
      <Plus className="h-8 w-8" />
    </Link>
  );
}
