import CourseCard from '@/components/ui/CourseCard';
import React from 'react';
import { HiOutlineSearch, HiOutlineBookOpen, HiOutlineAdjustments } from 'react-icons/hi';

const CoursesPage = async () => {
  const res = await fetch('http://localhost:5000/courses');
  const courses = await res.json();

  return (
    <main className="relative overflow-hidden bg-gradient-to-b from-slate-50 via-white to-white">
      {/* Ambient glow */}
      <div className="pointer-events-none absolute -top-40 left-1/2 h-96 w-[48rem] -translate-x-1/2 rounded-full bg-blue-300/20 blur-3xl" />

      {/* Hero + search */}
      <section className="relative mx-auto max-w-4xl px-4 pb-12 pt-16 text-center">
        <p className="text-xs font-black uppercase tracking-[0.35em] text-blue-600">Browse courses</p>
        <h1 className="mt-3 text-4xl font-black tracking-tight text-slate-900 md:text-6xl">
          Explore Our <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">Premium</span> Courses
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-slate-500">
          Find the perfect course to advance your career. Learn from the best experts in the field.
        </p>

        <div className="group mx-auto mt-10 flex max-w-2xl items-center gap-2 rounded-full border border-white/70 bg-white/80 p-2 pl-6 shadow-[0_20px_50px_-20px_rgba(37,99,235,0.35)] backdrop-blur-xl transition focus-within:border-blue-400 focus-within:ring-4 focus-within:ring-blue-100">
          <HiOutlineSearch className="shrink-0 text-xl text-slate-400 transition group-focus-within:text-blue-600" />
          <input
            type="search"
            placeholder="Search for courses (e.g. Next.js, Web Design...)"
            className="flex-1 bg-transparent text-sm text-slate-800 outline-none placeholder:text-slate-400"
          />
          <button
            type="button"
            className="rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-blue-300/50 transition hover:-translate-y-0.5 hover:shadow-blue-400/70"
          >
            Search
          </button>
        </div>
      </section>

      {/* Section header */}
      <section className="relative mx-auto max-w-7xl px-4">
        <div className="flex items-center justify-between border-t border-slate-100 pt-10">
          <h2 className="flex items-center gap-2 text-xl font-black text-slate-900">
            <HiOutlineBookOpen className="text-blue-600" /> All Courses
            <span className="ml-2 rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-600">
              {courses.length}
            </span>
          </h2>
          <button
            type="button"
            className="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-bold text-slate-700 transition hover:border-blue-300 hover:text-blue-600"
          >
            <HiOutlineAdjustments /> Filters
          </button>
        </div>

        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 py-12 md:grid-cols-2 lg:grid-cols-3">
          {courses.map((course) => (
            <CourseCard key={course._id} course={course} />
          ))}
        </div>
      </section>
    </main>
  );
};

export default CoursesPage;