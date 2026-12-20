import { CourseDeleteAlert } from '@/components/ui/CourseDeleteAlert';
import { auth } from '@/lib/auth';
import { headers } from 'next/headers';
import Image from 'next/image';
import Link from 'next/link';
import { HiOutlineBookOpen, HiOutlineClock, HiOutlineMail, HiOutlineArrowRight } from 'react-icons/hi';

const DashboardPage = async () => {
    const session = await auth.api.getSession({ headers: await headers() });
    const user = session?.user;
    const { token } = await auth.api.getToken({
        headers: await headers()
    })
    const res = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/enrolledCourse/${user?.id}`, { cache: 'no-store', headers: {
        authorization: `Bearer ${token}`
    } });
    const enrolled = await res.json();

    // Show each course once, even if it was stored more than once
    const courses = [...new Map(enrolled.map((c) => [c.courseID, c])).values()];


    return (
        <main className="relative min-h-screen overflow-hidden bg-gradient-to-b from-slate-50 via-blue-50/40 to-white px-4 py-14">
            <div className="pointer-events-none absolute -top-40 left-1/2 h-96 w-[48rem] -translate-x-1/2 rounded-full bg-blue-300/20 blur-3xl" />

            <div className="relative mx-auto grid max-w-6xl gap-8 lg:grid-cols-[300px_1fr]">
                {/* Left: user card */}
                <aside className="lg:sticky lg:top-28 lg:self-start">
                    <div className="rounded-[2rem] border border-white/70 bg-white/90 p-8 text-center shadow-[0_30px_70px_-25px_rgba(37,99,235,0.35)] backdrop-blur-xl">
                        <div className="mx-auto h-28 w-28 overflow-hidden rounded-full ring-4 ring-blue-100">
                            {user?.image ? (
                                <Image
                                    width={800}
                                    height={800}
                                    src={user.image}
                                    alt={user.name}
                                    referrerPolicy="no-referrer"
                                    className=""
                                />
                            ) : (
                                <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-blue-600 to-indigo-600 text-3xl font-black text-white">
                                    {user?.name?.charAt(0)}
                                </div>
                            )}
                        </div>

                        <h2 className="mt-5 text-xl font-black text-slate-900">{user?.name}</h2>
                        <p className="mt-1 flex items-center justify-center gap-2 text-sm text-slate-500">
                            <HiOutlineMail className="text-blue-600" /> {user?.email}
                        </p>

                        <div className="mt-8 grid grid-cols-2 gap-3">
                            <div className="rounded-2xl bg-blue-50 p-4">
                                <p className="text-2xl font-black text-blue-600">{courses.length}</p>
                                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Enrolled</p>
                            </div>
                            <div className="rounded-2xl bg-indigo-50 p-4">
                                <p className="text-2xl font-black text-indigo-600">
                                    {new Set(courses.map((c) => c.courseCategory)).size}
                                </p>
                                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Categories</p>
                            </div>
                        </div>
                    </div>
                </aside>

                {/* Right: enrolled courses */}
                <section>
                    <div className="mb-6 flex items-end justify-between">
                        <div>
                            <p className="text-xs font-black uppercase tracking-[0.3em] text-blue-600">Your learning</p>
                            <h1 className="mt-2 text-4xl font-black tracking-tight text-slate-900">My Enrolled Courses</h1>
                        </div>
                    </div>

                    {courses.length === 0 && (
                        <div className="flex flex-col items-center gap-4 rounded-[2rem] border-2 border-dashed border-blue-200 bg-white/70 p-14 text-center">
                            <HiOutlineBookOpen className="text-5xl text-blue-600" />
                            <h2 className="text-2xl font-black text-slate-800">No courses yet</h2>
                            <Link href="/courses" className="rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-3 font-bold text-white">
                                Browse Courses
                            </Link>
                        </div>
                    )}

                    <div className="space-y-5">
                        {courses.map((course) => (
                            <article
                                key={course._id}
                                className="group grid overflow-hidden rounded-[1.75rem] border border-white/70 bg-white/90 shadow-[0_20px_50px_-25px_rgba(37,99,235,0.3)] backdrop-blur-xl transition duration-300 hover:-translate-y-1 sm:grid-cols-[200px_1fr]"
                            >
                                <div className="relative h-44 sm:h-auto">
                                    {course.courseThumbnail && (
                                        <Image
                                            src={course.courseThumbnail}
                                            alt={course.courseTitle}
                                            fill
                                            sizes="(max-width: 640px) 100vw, 200px"
                                            className="object-cover transition duration-700 group-hover:scale-110"
                                        />
                                    )}
                                    <span className="absolute left-4 top-4 rounded-full border border-white/30 bg-white/20 px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-white backdrop-blur-md">
                                        {course.courseCategory}
                                    </span>
                                </div>

                                <div className="flex flex-col justify-between gap-5 p-6">
                                    <div>
                                        <h3 className="text-2xl font-black leading-tight text-slate-900">{course.courseTitle}</h3>
                                        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-500">
                                            {course.courseDescription}
                                        </p>
                                        <span className="mt-4 inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1.5 text-xs font-bold text-blue-600">
                                            <HiOutlineClock /> {course.courseDuration}
                                        </span>
                                    </div>

                                    <div className="flex flex-wrap items-center justify-end gap-3 border-t border-dashed border-blue-100 pt-4">
                                        <CourseDeleteAlert course={course} />
                                        <Link
                                            href={`/courses/${course.courseID}`}
                                            className="flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-blue-300/50 transition hover:-translate-y-0.5"
                                        >
                                            Continue <HiOutlineArrowRight />
                                        </Link>
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>
                </section>
            </div>
        </main>
    );
};

export default DashboardPage;