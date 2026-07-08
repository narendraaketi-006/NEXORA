"use client";

import Link from "next/link";

export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 z-50 w-full">
      <nav
        className="
          mx-auto
          flex
          h-20
          max-w-7xl
          items-center
          justify-between
          px-6
        "
      >
        {/* Logo */}

        <Link
          href="/"
          className="
            text-2xl
            font-black
            tracking-[0.25em]
            text-white
            transition
            hover:text-violet-400
          "
        >
          NEXORA
        </Link>

        {/* Navigation */}

        <div className="hidden items-center gap-8 md:flex">
          <a
            href="#features"
            className="text-gray-300 transition hover:text-white"
          >
            Features
          </a>

          <a
            href="#roadmap"
            className="text-gray-300 transition hover:text-white"
          >
            Roadmap
          </a>

          <a
            href="#about"
            className="text-gray-300 transition hover:text-white"
          >
            About
          </a>
        </div>

        {/* Button */}

        <button
          className="
            rounded-full
            bg-violet-600
            px-5
            py-2
            font-semibold
            text-white
            transition
            hover:scale-105
            hover:bg-violet-500
          "
        >
          Launch →
        </button>
      </nav>
    </header>
  );
}