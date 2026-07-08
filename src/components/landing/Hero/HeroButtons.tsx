export default function HeroButtons() {
  return (
    <div className="mt-10 flex flex-wrap gap-4">

      <button
        className="
        rounded-xl
        bg-gradient-to-r
        from-violet-600
        to-blue-600
        px-8
        py-4
        font-semibold
        transition-all
        duration-300
        hover:scale-105
      "
      >
        Launch Workspace →
      </button>

      <button
        className="
        rounded-xl
        border
        border-white/10
        bg-white/5
        px-8
        py-4
        font-semibold
        backdrop-blur-xl
      "
      >
        Watch Demo
      </button>

    </div>
  );
}