"use client";

const stats = [
  {
    value: "50+",
    label: "AI Models",
  },
  {
    value: "100K+",
    label: "Prompts",
  },
  {
    value: "24/7",
    label: "AI Assistant",
  },
];

export default function HeroStats() {
  return (
    <div className="mt-14 flex flex-wrap justify-center gap-12">

      {stats.map((item) => (
        <div
          key={item.label}
          className="
            group
            text-center
            transition-all
            duration-500
            hover:-translate-y-2
          "
        >
          <h2 className="text-4xl font-bold text-white group-hover:text-purple-400 transition-colors">
            {item.value}
          </h2>

          <p className="mt-2 text-gray-400">
            {item.label}
          </p>
        </div>
      ))}

    </div>
  );
}