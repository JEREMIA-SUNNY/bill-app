"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function MobileNav() {
  const pathname = usePathname();

  const links = [
    { label: "Home", href: "/dashboard" },
    { label: "Add", href: "/add" },
    { label: "Expenses", href: "/expenses" },
    { label: "Profile", href: "/profile" },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white shadow-md border-t p-2 flex justify-around md:hidden">
      {links.map((item) => {
        const active = pathname.startsWith(item.href);

        return (
          <Link
            key={item.href}
            href={item.href}
            className={`text-sm ${
              active ? "font-bold text-blue-600" : "text-gray-600"
            }`}
          >
            {item.label}
          </Link>
        );
      })}
    </div>
  );
}
