"use client";

export default function Aurora() {
  return (
    <div className="fixed inset-0 z-0 overflow-hidden bg-[#050816]">

      {/* Purple Aurora */}
      <div
        className="
        absolute
        -left-40
        -top-40
        h-[600px]
        w-[600px]
        rounded-full
        bg-purple-600/50
        blur-[140px]
        animate-pulse
        "
      />

      {/* Cyan Aurora */}
      <div
        className="
        absolute
        -right-40
        top-20
        h-[550px]
        w-[550px]
        rounded-full
        bg-cyan-500/40
        blur-[140px]
        animate-pulse
        "
      />

      {/* Blue Aurora */}
      <div
        className="
        absolute
        bottom-[-250px]
        left-[25%]
        h-[650px]
        w-[650px]
        rounded-full
        bg-blue-600/40
        blur-[160px]
        animate-pulse
        "
      />


      {/* Star Grid */}
      <div
        className="
        absolute
        inset-0
        opacity-30
        "
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(255,255,255,0.25) 1px, transparent 1px)",
          backgroundSize: "35px 35px",
        }}
      />

    </div>
  );
}