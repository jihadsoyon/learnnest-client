import { Suspense } from 'react';
import CourseCard from '@/components/ui/CourseCard';
import { HiOutlineSearch, HiOutlineBookOpen, HiOutlineAdjustments } from 'react-icons/hi';

const CourseGrid = async () => {
  const res = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/courses`, { cache: 'no-store' });
  if (!res.ok) throw new Error(`Failed to load courses: ${res.status}`);
  const courses = await res.json();

  return (
    <>
      <div className="flex items-center justify-between border-t border-slate-100 pt-10">
        <h2 className="flex items-center gap-2 text-xl font-black text-slate-900">
          <HiOutlineBookOpen className="text-blue-600" /> All Courses
          <span className="ml-2 rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-600">
            {courses.length}
          </span>
        </h2>
      </div>

      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 py-12 md:grid-cols-2 lg:grid-cols-3">
        {courses.map((course) => (
          <CourseCard key={course._id} course={course} />
        ))}
      </div>
    </>
  );
};

const CoursesLoading = () => (
  <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 py-12 md:grid-cols-2 lg:grid-cols-3">
    {Array.from({ length: 6 }).map((_, i) => (
      <div key={i} className="h-96 animate-pulse rounded-[1.75rem] bg-gradient-to-br from-blue-100 to-slate-100" />
    ))}
  </div>
);

const CoursesPage = () => (
  <main className="relative overflow-hidden bg-gradient-to-b from-slate-50 via-white to-white">
    <div className="pointer-events-none absolute -top-40 left-1/2 h-96 w-[48rem] -translate-x-1/2 rounded-full bg-blue-300/20 blur-3xl" />

    <section className="relative mx-auto max-w-4xl px-4 pb-12 pt-16 text-center">
      {/* hero + search unchanged */}
    </section>

    <section className="relative mx-auto max-w-7xl px-4">
      <Suspense fallback={<CoursesLoading />}>
        <CourseGrid />
      </Suspense>
    </section>
  </main>
);

export default CoursesPage;