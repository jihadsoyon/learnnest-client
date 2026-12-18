import Image from 'next/image';
import Link from 'next/link';
import { HiOutlineClock, HiOutlineArrowRight, HiOutlineTag } from 'react-icons/hi';

const CourseCard = ({ course }) => {
    const { _id, thumbnail, title, description, category, price, duration } = course;

    return (
        <article className="group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-white/70 bg-white shadow-[0_20px_50px_-25px_rgba(37,99,235,0.35)] transition duration-500 hover:-translate-y-2 hover:shadow-[0_35px_70px_-25px_rgba(37,99,235,0.5)]">
            {/* Thumbnail */}
            <div className="relative h-52 w-full overflow-hidden">
                {thumbnail && (
                    <Image
                        src={thumbnail}
                        alt={title || 'Course thumbnail'}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover transition duration-700 group-hover:scale-110"
                    />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/10 to-transparent" />

                {category && (
                    <span className="absolute left-4 top-4 rounded-full border border-white/30 bg-white/20 px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-white backdrop-blur-md">
                        {category}
                    </span>
                )}

                {duration && (
                    <span className="absolute bottom-4 right-4 flex items-center gap-1 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-slate-800 shadow">
                        <HiOutlineClock className="text-blue-600" /> {duration}
                    </span>
                )}
            </div>

            {/* Body */}
            <div className="flex flex-1 flex-col p-6">
                <h3 className="text-xl font-black leading-snug tracking-tight text-slate-900 transition group-hover:text-blue-600">
                    {title}
                </h3>
                <p className="mt-3 line-clamp-2 flex-1 text-sm leading-relaxed text-slate-500">{description}</p>

                {/* Footer */}
                <div className="mt-6 flex items-center justify-between border-t border-dashed border-blue-100 pt-5">
                    <div className="flex items-baseline gap-1">
                        <span className="text-3xl font-black text-blue-600">${price}</span>
                    </div>
                        <Link href={`/courses/${_id}`}>
                    <span className="flex items-center gap-2 rounded-full bg-blue-50 px-4 py-2 text-sm font-bold text-blue-600 transition group-hover:bg-gradient-to-r group-hover:from-blue-600 group-hover:to-indigo-600 group-hover:text-white">
                            <HiOutlineTag className="hidden sm:block" /> Learn More <HiOutlineArrowRight className="transition group-hover:translate-x-1" />
                    </span>
                        </Link>
                </div>
            </div>
        </article>
    );
};

export default CourseCard;