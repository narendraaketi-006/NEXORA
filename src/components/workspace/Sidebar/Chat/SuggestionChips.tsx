"use client";

const suggestions = [
  "What is recursion?",
  "Fix Python error",
  "Build UI idea",
  "Explain JavaScript",
];

export default function SuggestionChips() {
  return (
    <div className="flex flex-wrap justify-center gap-3 mt-6">
      {suggestions.map((item) => (
        <button
          key={item}
          type="button"
          className="px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 text-sm"
        >
          {item}
        </button>
      ))}
    </div>
  );
}