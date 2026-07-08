"use client";

const cards = [
  {
    title: "Coding",
    icon: "💻",
    position:
      "left-0 top-16 animate-[float_6s_ease-in-out_infinite]",
  },
  {
    title: "Vision",
    icon: "👁️",
    position:
      "right-0 top-20 animate-[float_7s_ease-in-out_infinite]",
  },
  {
    title: "Memory",
    icon: "🧠",
    position:
      "left-10 bottom-10 animate-[float_8s_ease-in-out_infinite]",
  },
  {
    title: "Voice",
    icon: "🎙️",
    position:
      "right-10 bottom-6 animate-[float_9s_ease-in-out_infinite]",
  },
];

export default function FloatingCards() {
  return (
    <div className="absolute inset-0 pointer-events-none">

      {cards.map((card) => (
        <div
          key={card.title}
          className={`
            absolute
            ${card.position}
            rounded-2xl
            border
            border-white/10
            bg-white/5
            backdrop-blur-xl
            px-6
            py-4
            shadow-[0_0_40px_rgba(124,58,237,.2)]
          `}
        >
          <div className="text-3xl">
            {card.icon}
          </div>

          <div className="mt-2 text-sm font-semibold text-white">
            {card.title}
          </div>
        </div>
      ))}

    </div>
  );
}