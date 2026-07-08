export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#05060a] py-10">
      <div className="mx-auto max-w-7xl px-6 flex flex-col items-center justify-between gap-4 md:flex-row">
        <div>
          <h2 className="text-xl font-bold text-white">NEXORA</h2>
          <p className="mt-2 text-sm text-gray-400">
            The next generation AI workspace.
          </p>
        </div>

        <div className="flex items-center gap-6 text-sm text-gray-400">
          <a
            href="#features"
            className="transition hover:text-white"
          >
            Features
          </a>

          <a
            href="#roadmap"
            className="transition hover:text-white"
          >
            Roadmap
          </a>

          <a
            href="#vision"
            className="transition hover:text-white"
          >
            Vision
          </a>
        </div>

        <p className="text-sm text-gray-500">
          © {new Date().getFullYear()} NEXORA. All rights reserved.
        </p>
      </div>
    </footer>
  );
}