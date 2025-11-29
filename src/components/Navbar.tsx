import Link from "next/link";

export default function Navbar() {
  return (
    <header className="w-full px-6 py-4 backdrop-blur-xl bg-white/40 dark:bg-black/40 border-b border-zinc-200/60 dark:border-zinc-800/60 flex justify-between items-center sticky top-0 z-50">
      <h1 className="text-xl font-bold tracking-tight">My Bill App</h1>

      <Link
        href="/profile"
        className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 shadow-md"
      />
    </header>
  );
}
