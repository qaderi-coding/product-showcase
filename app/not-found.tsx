import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center px-4">
      <h1 className="text-6xl font-bold text-brand mb-4">404</h1>
      <p className="text-gray-500 mb-8">Product not found.</p>
      <Link
        href="/"
        className="bg-brand text-white px-6 py-3 rounded-xl font-medium hover:bg-brand-light transition-colors"
      >
        Back to Home
      </Link>
    </div>
  );
}
