"use client";

export default function GradientMesh() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">

      {/* Top Left */}
      <div
        className="
          absolute
          -left-60
          -top-60
          h-[700px]
          w-[700px]
          rounded-full
          bg-violet-600/20
          blur-[180px]
        "
      />

      {/* Center */}
      <div
        className="
          absolute
          left-1/2
          top-1/3
          h-[650px]
          w-[650px]
          -translate-x-1/2
          rounded-full
          bg-blue-500/15
          blur-[200px]
        "
      />

      {/* Bottom Right */}
      <div
        className="
          absolute
          -right-60
          bottom-[-250px]
          h-[750px]
          w-[750px]
          rounded-full
          bg-cyan-500/15
          blur-[220px]
        "
      />
    </div>
  );
}