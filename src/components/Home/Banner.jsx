'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useCallback, useEffect, useState } from 'react';
import { HiArrowLeft, HiArrowRight, HiPlay, HiStar, HiUserGroup } from 'react-icons/hi';

const slides = [
  {
    tag: 'Trending now',
    title: 'Master New Skills with',
    highlight: 'Expert-Led Courses',
    subtitle: 'Unlock your potential with 1,000+ high-quality courses taught by industry professionals.',
    image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1400&q=80',
    alt: 'Students learning together in a bright classroom',
  },
  {
    tag: 'Live cohorts',
    title: 'Learn Code That',
    highlight: 'Actually Ships',
    subtitle: 'Build real projects with mentors who review your work and help you land your first role.',
    image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1400&q=80',
    alt: 'Developer writing code on a laptop',
  },
  {
    tag: 'Certified',
    title: 'Grow Your Career,',
    highlight: 'One Lesson at a Time',
    subtitle: 'Earn certificates recognised by employers and keep learning at your own pace.',
    image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1400&q=80',
    alt: 'Person studying with a notebook and laptop',
  },
];

const INTERVAL = 6000;

const Banner = () => {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = slides.length;

  const next = useCallback(() => setIndex((i) => (i + 1) % count), [count]);
  const prev = useCallback(() => setIndex((i) => (i - 1 + count) % count), [count]);

  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = setInterval(next, INTERVAL);
    return () => clearInterval(id);
  }, [paused, next]);

  return (
    <section
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative isolate overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50/60 to-indigo-50"
    >
      {/* Cheap static glow (no blur animation = better performance) */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_15%_20%,rgba(59,130,246,0.18),transparent_45%),radial-gradient(circle_at_85%_80%,rgba(99,102,241,0.18),transparent_45%)]"
      />

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 md:py-24 lg:grid-cols-2">
        {/* Copy */}
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white px-4 py-2 text-sm font-semibold text-blue-600 shadow-sm">
            <HiStar className="text-amber-400" /> Trusted by 10,000+ students worldwide
          </span>

          <div className="relative mt-8 min-h-[16rem] md:min-h-[18rem]">
            {slides.map((s, i) => (
              <div
                key={s.title}
                aria-hidden={i !== index}
                className={`absolute inset-0 transition-opacity duration-700 ${
                  i === index ? 'opacity-100' : 'pointer-events-none opacity-0'
                }`}
              >
                <p className="mb-3 text-sm font-bold uppercase tracking-[0.25em] text-blue-600">{s.tag}</p>
                <h1 className="text-5xl font-black leading-[1.05] tracking-tight text-slate-900 md:text-6xl">
                  {s.title}{' '}
                  <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                    {s.highlight}
                  </span>
                </h1>
                <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-600">{s.subtitle}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link
              href="/courses"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 px-7 py-4 font-bold text-white shadow-lg shadow-blue-300/50 transition hover:-translate-y-0.5 hover:shadow-blue-400/70"
            >
              Explore Courses <HiArrowRight />
            </Link>
            <button
              type="button"
              className="inline-flex items-center gap-2 rounded-full px-5 py-4 font-bold text-slate-900 transition hover:text-blue-600"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white shadow">
                <HiPlay className="text-blue-600" />
              </span>
              Watch Demo
            </button>
          </div>

          {/* Dots */}
          <div className="mt-10 flex items-center gap-3">
            {slides.map((s, i) => (
              <button
                key={s.title}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Go to slide ${i + 1}`}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  i === index ? 'w-8 bg-blue-600' : 'w-2.5 bg-slate-300 hover:bg-blue-300'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Image card */}
        <div className="relative">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2.5rem] bg-slate-200 shadow-[0_40px_80px_-25px_rgba(37,99,235,0.45)] md:aspect-square">
            {slides.map((s, i) => (
              <Image
                key={s.image}
                src={s.image}
                alt={s.alt}
                fill
                priority={i === 0}
                loading={i === 0 ? undefined : 'lazy'}
                sizes="(max-width: 1024px) 100vw, 50vw"
                className={`object-cover transition-[opacity,transform] duration-[1200ms] ease-out ${
                  i === index ? 'scale-100 opacity-100' : 'scale-110 opacity-0'
                }`}
              />
            ))}

            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent" />

            {/* Arrows */}
            <button
              type="button"
              onClick={prev}
              aria-label="Previous slide"
              className="absolute left-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-slate-800 shadow-lg transition hover:bg-white"
            >
              <HiArrowLeft />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next slide"
              className="absolute right-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-slate-800 shadow-lg transition hover:bg-white"
            >
              <HiArrowRight />
            </button>
          </div>

          {/* Floating community chip */}
          <div className="absolute inset-x-6 bottom-6 flex items-center gap-4 rounded-2xl border border-white/60 bg-white/80 p-4 shadow-xl backdrop-blur-md md:inset-x-auto md:-left-10 md:w-72">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white">
              <HiUserGroup />
            </span>
            <div>
              <p className="font-bold text-slate-900">Join the community</p>
              <p className="text-sm text-slate-500">500+ new enrollments today</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Banner;