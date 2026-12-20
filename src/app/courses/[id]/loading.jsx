export default function CourseDetailsLoading() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-gradient-to-b from-slate-50 via-white to-white">
      <div className="pointer-events-none absolute -top-40 left-1/2 h-96 w-[48rem] -translate-x-1/2 rounded-full bg-blue-300/20 blur-3xl" />

      <div className="relative mx-auto grid max-w-6xl gap-10 px-4 py-14 lg:grid-cols-3">
        {/* Left: media + content skeleton */}
        <div className="lg:col-span-2">
          <div className="relative h-80 w-full overflow-hidden rounded-[2rem] bg-gradient-to-br from-blue-100 to-slate-100 md:h-[26rem]">
            <div className="absolute inset-0 -translate-x-full animate-[shimmer_1.6s_infinite] bg-gradient-to-r from-transparent via-white/60 to-transparent" />
          </div>

          <div className="mt-8 h-12 w-3/4 animate-pulse rounded-xl bg-slate-200" />
          <div className="mt-4 h-5 w-full animate-pulse rounded-lg bg-slate-200" />
          <div className="mt-2 h-5 w-5/6 animate-pulse rounded-lg bg-slate-200" />

          <div className="mt-8 flex flex-wrap gap-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-10 w-32 animate-pulse rounded-full bg-slate-200" />
            ))}
          </div>
        </div>

        {/* Right: price card skeleton */}
        <aside className="lg:sticky lg:top-28 lg:self-start">
          <div className="h-80 animate-pulse rounded-[2rem] bg-white shadow-[0_30px_70px_-25px_rgba(37,99,235,0.35)]">
            <div className="m-8 space-y-4">
              <div className="h-8 w-1/2 rounded-lg bg-slate-200" />
              <div className="h-12 w-full rounded-xl bg-blue-100" />
              <div className="h-12 w-full rounded-xl bg-slate-200" />
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
}