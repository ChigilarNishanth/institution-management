'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function Navbar({ role = '', campus = '' }) {
  const router = useRouter();

  const handleLogout = () => {
    document.cookie = 'token=; Max-Age=0; path=/';
    document.cookie = 'user_role=; Max-Age=0; path=/';
    document.cookie = 'user_campus=; Max-Age=0; path=/';
    document.cookie = 'user_dept=; Max-Age=0; path=/';
    router.push('/login');
  };

  return (
    <nav className="w-full bg-slate-900/90 border-b border-slate-800 px-4 sm:px-8 py-3 flex flex-wrap items-center justify-between gap-3 text-xs">
      <div className="flex items-center gap-3">
        <Link href="/" className="font-bold text-amber-400 hover:text-amber-300">
          Chigilar Educational Institutions
        </Link>
        {role && (
          <span className="px-2.5 py-0.5 rounded bg-slate-800 border border-slate-700 text-slate-200 font-mono">
            {role}
          </span>
        )}
        {campus && (
          <span className="px-2.5 py-0.5 rounded bg-amber-500/10 border border-amber-500/30 text-amber-300">
            {campus}
          </span>
        )}
      </div>
      <div className="flex items-center gap-3">
        <Link href="/login" className="text-slate-300 hover:text-white font-semibold">
          Portal Switcher
        </Link>
        <button
          type="button"
          onClick={handleLogout}
          className="px-3 py-1.5 rounded bg-slate-800 hover:bg-slate-700 text-rose-300 font-semibold"
        >
          Logout
        </button>
      </div>
    </nav>
  );
}