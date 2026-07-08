export default function ScrollIndicator() {
  return (
    <div className="absolute bottom-8 left-1/2 -translate-x-1/2">

      <div className="flex flex-col items-center">

        <span className="mb-2 text-xs uppercase tracking-[0.35em] text-slate-500">
          Scroll
        </span>

        <div className="flex h-10 w-6 justify-center rounded-full border border-white/20">

          <div className="mt-2 h-2 w-2 animate-bounce rounded-full bg-violet-400" />

        </div>

      </div>

    </div>
  );
}