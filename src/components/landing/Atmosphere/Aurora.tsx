"use client";

export default function Aurora() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Top Aurora */}
      <div
        className="
        absolute
        -top-40
        left-1/2
        h-[700px]
        w-[900px]
        -translate-x-1/2
        rounded-full
        blur-[140px]
        opacity-40
        animate-aurora
        bg-gradient-to-r
        from-violet-700
        via-blue-600
        to-cyan-500
      "
      />

      {/* Bottom Aurora */}
      <div
        className="
        absolute
        bottom-[-300px]
        right-[-150px]
        h-[650px]
        w-[750px]
        rounded-full
        blur-[160px]
        opacity-25
        animate-aurora-slow
        bg-gradient-to-r
        from-cyan-500
        via-blue-700
        to-violet-700
      "
      />
    </div>
  );
}