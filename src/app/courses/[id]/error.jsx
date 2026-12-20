'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { HiOutlineExclamation, HiOutlineRefresh } from 'react-icons/hi';

export default function CourseError({ error, reset }) {
    useEffect(() => {
        // Production e ekhane Sentry ba onno logging service e pathano jabe
        console.error(error);
    }, [error]);

    return (
        <main className="flex min-h-[70vh] items-center justify-center px-4 py-16">
            <div className="w-full max-w-lg rounded-[2rem] border border-white/70 bg-white/90 p-10 text-center shadow-[0_30px_70px_-25px_rgba(244,63,94,0.25)] backdrop-blur-xl">
                <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-rose-50 text-rose-500">
                    <HiOutlineExclamation className="text-3xl" />
                </span>

                <h2 className="mt-6 text-2xl font-black text-slate-900">Kichu ekta problem hoyeche</h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-500">
                    Course ta load kora jacche na. Abar try koro, na holey kichu pore abar cheshta koro.
                </p>

                {error?.digest && (
                    <p className="mt-4 text-xs text-slate-400">Error code: {error.digest}</p>
                )}

                <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                    <button
                        onClick={() => reset()}
                        className="flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-blue-300/50 transition hover:-translate-y-0.5"
                    >
                        <HiOutlineRefresh className="text-lg" /> Abar try koro
                    </button>
                    <Link
                        href="/courses"
                        className="rounded-full border border-blue-200 bg-white px-6 py-3 text-sm font-bold text-blue-600 transition hover:bg-blue-50"
                    >
                        Courses e fire jao
                    </Link>
                </div>
            </div>
        </main>
    );
}