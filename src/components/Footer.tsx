"use client";

export default function Footer() {
  return (
    <footer className="relative z-20 px-6 py-20">

      <div
        className="
        mx-auto
        max-w-6xl
        rounded-3xl
        border
        border-white/10
        bg-white/10
        p-10
        text-center
        backdrop-blur-xl
        "
      >

        <h2
          className="
          text-4xl
          font-black
          bg-gradient-to-r
          from-cyan-400
          to-purple-500
          bg-clip-text
          text-transparent
          "
        >
          NEXORA
        </h2>


        <p
          className="
          mt-5
          text-gray-300
          "
        >
          Building the next generation of intelligent AI experiences.
        </p>


        <div
          className="
          mt-8
          flex
          justify-center
          gap-8
          text-gray-400
          "
        >

          <span className="hover:text-white cursor-pointer">
            GitHub
          </span>

          <span className="hover:text-white cursor-pointer">
            Research
          </span>

          <span className="hover:text-white cursor-pointer">
            Contact
          </span>

        </div>


        <p
          className="
          mt-10
          text-sm
          text-gray-500
          "
        >
          © 2026 July NEXORA. The Ascent begins here.
        </p>


      </div>

    </footer>
  );
}