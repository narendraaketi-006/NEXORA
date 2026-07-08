"use client";

export default function Navbar() {
  return (
    <nav className="w-full border-b border-white/10">
      <div className="mx-auto flex max-w-6xl items-center justify-between p-4">

        <h1 className="text-xl font-bold">NEXORA</h1>

        <button
          type="button"
          suppressHydrationWarning
          className="rounded-full bg-purple-600 px-5 py-2 font-semibold hover:bg-purple-500 transition"
        >
          Get Started
        </button>

      </div>
    </nav>
  );
}