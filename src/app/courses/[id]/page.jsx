
import EnrolledCard from '@/components/ui/EnrolledCard';
import { auth } from '@/lib/auth';
import { headers } from 'next/headers';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { HiOutlineClock, HiOutlineBookOpen, HiOutlineUserGroup, HiOutlineCheckCircle, HiOutlinePencilAlt, HiOutlineTrash } from 'react-icons/hi';

const isValidObjectId = (value) => /^[a-fA-F0-9]{24}$/.test(value);



const CourseDetailsPage = async ({ params }) => {

    const { id } = await params;

    // Backend e request jawar age invalid ID reject
    if (!isValidObjectId(id)) notFound();

    const session = await auth.api.getSession({ headers: await headers() });
    if (!session) redirect('/login');

    const { token } = await auth.api.getToken({
        headers: await headers()
    });

    // Network error hole fetch throw korbe, error.jsx dhorbe
    const res = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/courses/${id}`, {
        headers: {
            authorization: `Bearer ${token}`
        }
    });

    if (res.status === 404) notFound();
    if (res.status === 401 || res.status === 403) redirect('/login');
    if (!res.ok) throw new Error(`Failed to load course: ${res.status}`);

    const course = await res.json();

    const {
        thumbnail,
        title,
        description,
        category,
        duration,
        lessons = 20,
        students = 15,
    } = course;

    return (
        <main className="relative overflow-hidden bg-gradient-to-b from-slate-50 via-white to-white">
            <div className="pointer-events-none absolute -top-40 left-1/2 h-96 w-[48rem] -translate-x-1/2 rounded-full bg-blue-300/20 blur-3xl" />

            <div className="relative mx-auto grid max-w-6xl gap-10 px-4 py-14 lg:grid-cols-3">
                {/* Left: media + content */}
                <div className="lg:col-span-2">
                    <div className="group relative h-80 w-full overflow-hidden rounded-[2rem] shadow-[0_40px_80px_-30px_rgba(37,99,235,0.45)] md:h-[26rem]">
                        {thumbnail && (
                            <Image
                                src={thumbnail}
                                alt={title}
                                fill
                                priority
                                sizes="(max-width: 1024px) 100vw, 66vw"
                                className="object-cover transition duration-1000 group-hover:scale-105"
                            />
                        )}
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 via-transparent to-transparent" />
                        {category && (
                            <span className="absolute left-5 top-5 rounded-full border border-white/30 bg-white/20 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-white backdrop-blur-md">
                                {category}
                            </span>
                        )}
                    </div>

                    <h1 className="mt-8 text-4xl font-black leading-tight tracking-tight text-slate-900 md:text-5xl">
                        {title}
                    </h1>
                    <p className="mt-4 text-lg leading-relaxed text-slate-500">{description}</p>

                    <div className="mt-8 flex flex-wrap gap-3">
                        {duration && (
                            <span className="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-bold text-slate-700 shadow-sm">
                                <HiOutlineClock className="text-blue-600" /> {duration}
                            </span>
                        )}
                        {lessons && (
                            <span className="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-bold text-slate-700 shadow-sm">
                                <HiOutlineBookOpen className="text-blue-600" /> {lessons} Lessons
                            </span>
                        )}
                        {students && (
                            <span className="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-bold text-slate-700 shadow-sm">
                                <HiOutlineUserGroup className="text-blue-600" /> {students} Students
                            </span>
                        )}
                    </div>
                </div>

                {/* Right: sticky price card */}
                <aside className="lg:sticky lg:top-28 lg:self-start">
                    <EnrolledCard course={course} />
                </aside>
            </div>
        </main>
    );
};

export default CourseDetailsPage;