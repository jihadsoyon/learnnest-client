import Link from 'next/link';
import { HiOutlineHome, HiOutlineBookOpen, HiOutlineArrowLeft, HiOutlineSearch } from 'react-icons/hi';

export default function NotFound() {
  return (
    <main className="relative flex min-h-[calc(100vh-8rem)] items-center justify-center overflow-hidden bg-gradient-to-b from-slate-50 via-blue-50/40 to-white px-4 py-16">
      {/* Background glow */}
      <div className="pointer-events-none absolute -top-32 left-1/2 h-96 w-[40rem] -translate-x-1/2 rounded-full bg-blue-300/25 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -right-32 h-80 w-80 rounded-full bg-indigo-300/20 blur-3xl" />

      <div className="relative w-full max-w-2xl rounded-[2rem] border border-white/70 bg-white/90 p-10 text-center shadow-[0_30px_70px_-25px_rgba(37,99,235,0.35)] backdrop-blur-xl sm:p-14">
        {/* Big 404 */}
        <div className="relative inline-block">
          <h1 className="select-none bg-gradient-to-r from-blue-600 via-indigo-500 to-blue-600 bg-clip-text text-[7rem] font-black leading-none tracking-tighter text-transparent sm:text-[9rem]">
            404
          </h1>
          <span className="absolute -right-6 top-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-600 text-white shadow-lg shadow-blue-500/40">
            <HiOutlineSearch className="text-2xl" />
          </span>
        </div>

        <p className="mt-4 text-xs font-black uppercase tracking-[0.3em] text-blue-600">Page not found</p>
        <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">
          Ei page ta khuje paoa jay ni
        </h2>
        <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-slate-500">
          Link ta bhul hote pare, ba page ta move kora hoyeche. Chinta nei, niche theke onno kothao jao.
        </p>

        {/* Actions */}
        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href="/"
            className="flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 px-7 py-3 text-sm font-bold text-white shadow-lg shadow-blue-300/50 transition hover:-translate-y-0.5"
          >
            <HiOutlineHome className="text-lg" /> Home e jao
          </Link>
          <Link
            href="/courses"
            className="flex items-center gap-2 rounded-full border border-blue-200 bg-white px-7 py-3 text-sm font-bold text-blue-600 transition hover:-translate-y-0.5 hover:bg-blue-50"
          >
            <HiOutlineBookOpen className="text-lg" /> Courses dekho
          </Link>
        </div>

        <Link
          href="/dashboard"
          className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-blue-600"
        >
          <HiOutlineArrowLeft /> Dashboard e fire jao
        </Link>
      </div>
    </main>
  );
}