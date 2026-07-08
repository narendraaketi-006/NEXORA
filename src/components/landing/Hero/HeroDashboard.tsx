"use client";

export default function HeroDashboard() {
  return (
    <div
      className="
      mx-auto
      mt-24
      w-full
      max-w-5xl
      rounded-3xl
      border
      border-white/10
      bg-white/5
      backdrop-blur-2xl
      p-8
      shadow-[0_0_80px_rgba(124,58,237,.2)]
    "
    >
      <div className="flex items-center gap-2">

        <div className="h-3 w-3 rounded-full bg-red-500" />

        <div className="h-3 w-3 rounded-full bg-yellow-500" />

        <div className="h-3 w-3 rounded-full bg-green-500" />

      </div>

      <div className="mt-8 space-y-5">

        <div className="h-4 w-2/3 rounded-full bg-white/10" />

        <div className="h-4 w-full rounded-full bg-white/10" />

        <div className="h-4 w-5/6 rounded-full bg-white/10" />

        <div className="mt-10 grid grid-cols-3 gap-5">

          <div className="h-36 rounded-2xl bg-gradient-to-br from-purple-500/20 to-transparent" />

          <div className="h-36 rounded-2xl bg-gradient-to-br from-blue-500/20 to-transparent" />

          <div className="h-36 rounded-2xl bg-gradient-to-br from-fuchsia-500/20 to-transparent" />

        </div>

      </div>
    </div>
  );
}