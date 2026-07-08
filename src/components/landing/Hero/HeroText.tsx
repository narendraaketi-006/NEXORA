"use client";

export default function HeroText() {
  return (
    <div className="relative text-center max-w-4xl mx-auto px-6 pt-24">

      {/* NAV STYLE (clean floating) */}
      <div className="absolute top-6 left-1/2 -translate-x-1/2 flex gap-8 text-white/50 text-sm">
        <span className="hover:text-white transition">Features</span>
        <span className="hover:text-white transition">Roadmap</span>
        <span className="hover:text-white transition">About</span>
      </div>

      {/* BRAND */}
      <h1 className="text-6xl md:text-7xl font-black tracking-tight">
        <span className="bg-gradient-to-r from-purple-400 via-fuchsia-400 to-cyan-400 bg-clip-text text-transparent animate-pulse">
          NEXORA
        </span>
      </h1>

      {/* SUBTITLE */}
      <p className="mt-6 text-lg md:text-xl text-white/60 leading-relaxed">
        Multi-agent intelligence working together like a{" "}
        <span className="text-white">digital brain</span>.
      </p>

      {/* DESCRIPTION */}
      <p className="mt-4 text-white/40 max-w-2xl mx-auto">
        A living AI workspace where agents collaborate, generate code, analyze data,
        and create intelligent outputs in real time.
      </p>

      {/* CTA */}
      <div className="mt-10 flex justify-center gap-4">
        <button className="px-6 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold hover:scale-105 transition shadow-[0_0_40px_rgba(124,58,237,0.3)]">
          Launch →
        </button>

        <button className="px-6 py-3 rounded-xl border border-white/20 text-white/70 hover:bg-white/10 transition">
          Explore System
        </button>
      </div>

      {/* GLOW UNDER TEXT */}
      <div className="absolute inset-0 -z-10 flex justify-center">
        <div className="w-[400px] h-[400px] bg-purple-500/20 blur-[120px] rounded-full animate-pulse" />
      </div>

    </div>
  );
}