export default function HeroBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden">

      {/* Main Purple Glow */}
      <div className="absolute left-1/2 top-36 h-[650px] w-[650px] -translate-x-1/2 rounded-full bg-purple-600/20 blur-[220px] animate-pulse" />

      {/* Blue Glow */}
      <div className="absolute right-[-100px] top-60 h-[450px] w-[450px] rounded-full bg-blue-500/15 blur-[180px] animate-pulse" />

      {/* Violet Glow */}
      <div className="absolute left-[-100px] bottom-10 h-[380px] w-[380px] rounded-full bg-violet-500/15 blur-[170px] animate-pulse" />

      {/* Pink Glow */}
      <div className="absolute left-1/4 top-1/3 h-[250px] w-[250px] rounded-full bg-pink-500/10 blur-[140px]" />

      {/* Cyan Glow */}
      <div className="absolute right-1/4 bottom-20 h-[220px] w-[220px] rounded-full bg-cyan-400/10 blur-[120px]" />

      {/* Grid */}
      <div
        className="
          absolute inset-0
          opacity-[0.05]
          bg-[linear-gradient(to_right,#ffffff22_1px,transparent_1px),linear-gradient(to_bottom,#ffffff22_1px,transparent_1px)]
          bg-[size:80px_80px]
        "
      />

      {/* Noise */}
      <div className="absolute inset-0 bg-[radial-gradient(circle,#ffffff08_1px,transparent_1px)] bg-[size:22px_22px] opacity-20" />

    </div>
  );
}