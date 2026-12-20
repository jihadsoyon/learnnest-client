export default function Loading() {
  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-gradient-to-br from-white via-blue-50 to-indigo-100 overflow-hidden">
      <style>{`
        @keyframes orbit {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes orbit-reverse {
          from { transform: rotate(360deg); }
          to { transform: rotate(0deg); }
        }
        @keyframes pulse-core {
          0%, 100% { transform: scale(1); box-shadow: 0 0 30px 8px rgba(37, 99, 235, 0.45); }
          50% { transform: scale(1.12); box-shadow: 0 0 60px 18px rgba(99, 102, 241, 0.55); }
        }
        @keyframes shimmer-text {
          0% { background-position: -200% center; }
          100% { background-position: 200% center; }
        }
        @keyframes bounce-dot {
          0%, 80%, 100% { transform: translateY(0); opacity: 0.4; }
          40% { transform: translateY(-8px); opacity: 1; }
        }
        @keyframes progress-slide {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(300%); }
        }
      `}</style>

      {/* Background glow blobs */}
      <div className="pointer-events-none absolute -top-32 -left-32 h-96 w-96 rounded-full bg-blue-400/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-indigo-400/20 blur-3xl" />

      {/* Orbit loader */}
      <div className="relative h-40 w-40">
        {/* Outer ring */}
        <div
          className="absolute inset-0 rounded-full border-4 border-transparent border-t-blue-600 border-r-indigo-500"
          style={{ animation: "orbit 1.6s linear infinite" }}
        />
        {/* Middle ring */}
        <div
          className="absolute inset-4 rounded-full border-4 border-transparent border-b-cyan-500 border-l-blue-400"
          style={{ animation: "orbit-reverse 1.2s linear infinite" }}
        />
        {/* Inner ring */}
        <div
          className="absolute inset-8 rounded-full border-2 border-dashed border-indigo-300"
          style={{ animation: "orbit 3s linear infinite" }}
        />

        {/* Orbiting dot */}
        <div
          className="absolute inset-0"
          style={{ animation: "orbit 1s linear infinite" }}
        >
          <span className="absolute -top-1 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-blue-600 shadow-lg shadow-blue-500/60" />
        </div>

        {/* Pulsing core */}
        <div className="absolute inset-[3.25rem] flex items-center justify-center">
          <div
            className="h-8 w-8 rounded-full bg-gradient-to-br from-blue-600 to-indigo-600"
            style={{ animation: "pulse-core 2s ease-in-out infinite" }}
          />
        </div>
      </div>

      {/* Brand text */}
      <div className="mt-10 flex items-center gap-1 text-3xl font-extrabold tracking-tight">
        <span className="text-slate-900">learn</span>
        <span
          className="bg-gradient-to-r from-blue-600 via-indigo-500 to-blue-600 bg-[length:200%_auto] bg-clip-text text-transparent"
          style={{ animation: "shimmer-text 2.5s linear infinite" }}
        >
          nest
        </span>
      </div>

      <p className="mt-3 text-sm font-medium text-slate-500">
        Preparing your learning experience
      </p>

      {/* Bouncing dots */}
      <div className="mt-6 flex gap-2">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="h-2.5 w-2.5 rounded-full bg-blue-600"
            style={{ animation: `bounce-dot 1.2s ease-in-out ${i * 0.15}s infinite` }}
          />
        ))}
      </div>

      {/* Progress bar */}
      <div className="mt-8 h-1 w-56 overflow-hidden rounded-full bg-blue-100">
        <div
          className="h-full w-1/3 rounded-full bg-gradient-to-r from-blue-500 to-indigo-600"
          style={{ animation: "progress-slide 1.4s ease-in-out infinite" }}
        />
      </div>
    </div>
  );
}