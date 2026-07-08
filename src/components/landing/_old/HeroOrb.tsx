"use client";

import { useEffect, useState } from "react";

export default function HeroOrb() {
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const [thinking, setThinking] = useState(true);

  useEffect(() => {
    const move = (e: MouseEvent) => {
      setMouse({
        x: (e.clientX / window.innerWidth - 0.5) * 2,
        y: (e.clientY / window.innerHeight - 0.5) * 2,
      });
    };

    window.addEventListener("mousemove", move);

    // simulate AI "thinking cycles"
    const interval = setInterval(() => {
      setThinking((prev) => !prev);
    }, 3000);

    return () => {
      window.removeEventListener("mousemove", move);
      clearInterval(interval);
    };
  }, []);

  return (
    <div className="relative flex items-center justify-center">

      {/* Outer rotating energy field */}
      <div
        className="absolute h-80 w-80 rounded-full border border-purple-500/20 animate-spin"
        style={{ animationDuration: "18s" }}
      />

      <div
        className="absolute h-64 w-64 rounded-full border border-blue-400/20 animate-spin"
        style={{ animationDuration: "12s", animationDirection: "reverse" }}
      />

      {/* AI pulse field */}
      <div
        className={`absolute h-52 w-52 rounded-full blur-3xl transition-all duration-700 ${
          thinking ? "bg-purple-500/30 scale-110" : "bg-blue-500/20 scale-95"
        }`}
      />

      {/* CORE ORB */}
      <div
        className="relative h-36 w-36 rounded-full transition-all duration-300"
        style={{
          transform: `
            translate(${mouse.x * 10}px, ${mouse.y * 10}px)
            scale(${thinking ? 1.08 : 1})
          `,
          background:
            "radial-gradient(circle at 30% 30%, #a855f7, #6366f1, #0ea5e9)",
          boxShadow: thinking
            ? "0 0 90px rgba(168,85,247,0.8)"
            : "0 0 50px rgba(59,130,246,0.5)",
        }}
      />

      {/* inner core glow */}
      <div className="absolute h-20 w-20 rounded-full bg-white/10 blur-xl animate-pulse" />
    </div>
  );
}