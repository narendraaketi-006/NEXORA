"use client";

export default function Grid() {
  return (
    <>
      {/* Main Grid */}
      <div
        className="
          absolute
          inset-0
          -z-30
          opacity-[0.08]
        "
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,.08) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,.08) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
        }}
      />

      {/* Radial Fade */}
      <div
        className="
          absolute
          inset-0
          -z-20
        "
        style={{
          background:
            "radial-gradient(circle at center, transparent 35%, #05060a 100%)",
        }}
      />
    </>
  );
}
