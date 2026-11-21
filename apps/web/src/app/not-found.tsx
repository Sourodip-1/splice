import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
      <h2 className="text-4xl font-extrabold text-white mb-2 font-mono">404</h2>
      <p className="text-slate-400 mb-6 text-sm">Resource or page not found</p>
      <Link
        href="/"
        className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold transition"
      >
        Return to Home
      </Link>
    </div>
  );
}

