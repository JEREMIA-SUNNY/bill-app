import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import MobileNav from "@/components/MobileNav";
import Navbar from "@/components/Navbar";
import AddButton from "@/components/AddButton";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "My Bill App",
  description: "Track your expenses easily",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-gradient-to-b from-zinc-50 to-zinc-200 dark:from-black dark:to-zinc-900`}
      >
        <Navbar />
        <main className="pb-[120px]">{children}</main>
        <AddButton />
        <MobileNav />
      </body>
    </html>
  );
}
