"use client";

import { useEffect, useState } from "react";

export default function HeroText() {
  const [index, setIndex] = useState(0);

  const lines = [
    "An AI system that thinks, builds, and evolves in real time.",
    "Multi-agent intelligence working together like a digital brain.",
    "Your next-generation AI workspace — not just a chatbot.",
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % lines.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-6 text-center">

      {/* Brand */}
      <h1 className="text-5xl md:text-7xl font-black tracking-tight">
        <span className="bg-gradient-to-r from-purple-400 via-fuchsia-400 to-cyan-400 bg-clip-text text-transparent">
          NEXORA
        </span>
      </h1>

      {/* Dynamic AI thinking line */}
      <div className="h-10 flex items-center justify-center">
        <p className="text-gray-400 text-lg md:text-xl transition-all duration-700 ease-in-out">
          {lines[index]}
        </p>
      </div>

      {/* Sub text */}
      <p className="text-gray-500 max-w-2xl mx-auto text-base md:text-lg leading-relaxed">
        A living AI workspace where agents collaborate, generate code,
        analyze data, and create intelligent outputs in real time.
      </p>

      {/* subtle glow underline */}
      <div className="flex justify-center">
        <div className="h-[2px] w-40 bg-gradient-to-r from-purple-500 via-blue-500 to-cyan-500 opacity-60 blur-[0.5px]" />
      </div>
    </div>
  );
}