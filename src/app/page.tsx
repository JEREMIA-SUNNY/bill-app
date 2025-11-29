import Link from "next/link";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gray-50 p-4">
      <main className="flex flex-col items-center gap-8 text-center">
        <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl">
          My Bill App
        </h1>
        <p className="text-lg leading-8 text-gray-600 max-w-md">
          Track your expenses, manage your budget, and stay on top of your bills with ease.
        </p>
        
        <div className="flex gap-4">
          <Link
            href="/dashboard"
            className="rounded-md bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            Go to Dashboard
          </Link>
          <Link
            href="/login"
            className="rounded-md bg-white px-6 py-3 text-sm font-semibold text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50"
          >
            Log In
          </Link>
        </div>
      </main>
    </div>
  );
}
