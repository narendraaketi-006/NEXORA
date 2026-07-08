"use client";

export default function Header() {
  return (
    <header className="fixed left-0 right-0 top-0 z-50 border-b border-white/10 bg-black/20 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <h1 className="text-xl font-bold text-white">NEXORA</h1>

        <nav className="flex items-center gap-6 text-sm text-slate-300">
          <a href="#">Features</a>
          <a href="#">Roadmap</a>
          <a href="#">About</a>
        </nav>
      </div>
    </header>
  );
}