import Link from "next/link";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <div className="max-w-xl mx-auto px-4 py-20 text-center">
      <p className="text-sm text-gray-500">404</p>
      <h1 className="mt-2 text-2xl font-bold text-gray-900">There is no page at this address</h1>
      <p className="mt-3 text-gray-600">A profile link may point at a record that has since been merged.</p>
      <div className="mt-6 flex justify-center gap-3">
        <Link href="/" className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-700">Screen a name</Link>
        <Link href="/search" className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium hover:border-gray-400">Search the database</Link>
      </div>
    </div>
  );
}
