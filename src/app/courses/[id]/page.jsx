import { CourseEditModal } from '@/components/ui/CourseEditModal';
import { DeleteAlert } from '@/components/ui/DeleteAlert';
import Image from 'next/image';
import { HiOutlineClock, HiOutlineBookOpen, HiOutlineUserGroup, HiOutlineCheckCircle, HiOutlinePencilAlt, HiOutlineTrash } from 'react-icons/hi';

const features = ['Lifetime Access', 'Expert Guidance', 'Verified Certificate'];

const CourseDetailsPage = async ({ params }) => {
    const { id } = await params;

    const res = await fetch(`http://localhost:5000/courses/${id}`);
    const course = await res.json();

    const {
        thumbnail,
        title,
        description,
        category,
        price,
        duration,
        instructor = 'Mentora Instructor',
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
                    <div className="rounded-[2rem] border border-white/70 bg-white/90 p-8 shadow-[0_30px_70px_-25px_rgba(37,99,235,0.35)] backdrop-blur-xl">
                        <p className="text-xs font-black uppercase tracking-[0.25em] text-slate-400">Course price</p>
                        <p className="mt-2 text-5xl font-black text-blue-600">${price}</p>

                        <p className="mt-6 text-sm text-slate-600">
                            <span className="font-bold text-slate-900">Instructor:</span> {instructor}
                        </p>

                        <div className="my-6 h-px bg-slate-100" />

                        <ul className="space-y-3">
                            {features.map((f) => (
                                <li key={f} className="flex items-center gap-3 text-sm font-semibold text-slate-700">
                                    <HiOutlineCheckCircle className="text-lg text-blue-600" /> {f}
                                </li>
                            ))}
                        </ul>

                        <button
                            type="button"
                            className="mt-8 w-full rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 py-4 font-bold text-white shadow-lg shadow-blue-300/60 transition hover:-translate-y-0.5 hover:shadow-blue-400/70"
                        >
                            Enroll Now
                        </button>

                        {/* Admin actions */}
                        <div className="mt-4 grid grid-cols-2 gap-3">
                            <CourseEditModal course={course} />
                            <DeleteAlert course={course}/>
                        </div>

                        <p className="mt-4 text-center text-xs font-semibold text-slate-400">
                            30-Day Money-Back Guarantee • Secure Payment
                        </p>
                    </div>
                </aside>
            </div>
        </main>
    );
};

export default CourseDetailsPage;