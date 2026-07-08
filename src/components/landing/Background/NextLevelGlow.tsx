"use client";

import { useEffect, useState } from "react";

export default function NextLevelGlow() {
  const [position, setPosition] = useState({ x: 50, y: 50 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth) * 100;
      const y = (e.clientY / window.innerHeight) * 100;

      setPosition({ x, y });
    };

    window.addEventListener("mousemove", handleMouseMove);

    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden -z-10">

      {/* Base Dark Layer */}
      <div className="absolute inset-0 bg-[#05060a]" />

      {/* Moving Aurora Core */}
      <div
        className="absolute w-[600px] h-[600px] rounded-full blur-[120px] opacity-40 transition-all duration-300"
        style={{
          left: `${position.x}%`,
          top: `${position.y}%`,
          transform: "translate(-50%, -50%)",
          background:
            "radial-gradient(circle, rgba(124,58,237,0.8), rgba(37,99,235,0.4), transparent 70%)",
        }}
      />

      {/* Secondary Glow Layer */}
      <div
        className="absolute w-[500px] h-[500px] rounded-full blur-[140px] opacity-30 animate-pulse"
        style={{
          left: `${100 - position.x}%`,
          top: `${100 - position.y}%`,
          transform: "translate(-50%, -50%)",
          background:
            "radial-gradient(circle, rgba(236,72,153,0.5), rgba(124,58,237,0.3), transparent 70%)",
        }}
      />

      {/* Floating Grain Overlay */}
      <div className="absolute inset-0 opacity-[0.05] bg-[url('/noise.png')]" />

    </div>
  );
}