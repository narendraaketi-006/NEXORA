"use client";

import { useEffect, useState } from "react";

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  duration: number;
}

export default function Particles() {

  const [particles, setParticles] = useState<Particle[]>([]);


  useEffect(() => {

    const items = Array.from(
      { length: 70 },
      (_, index) => ({
        id: index,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 4 + 1,
        duration: Math.random() * 8 + 8,
      })
    );


    setParticles(items);

  }, []);



  return (
    <div
      className="
      fixed
      inset-0
      z-10
      pointer-events-none
      overflow-hidden
      "
    >

      {particles.map((particle) => (

        <span
          key={particle.id}

          className="
          absolute
          rounded-full
          bg-white
          opacity-40
          animate-pulse
          "

          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            animationDuration: `${particle.duration}s`,
          }}

        />

      ))}

    </div>
  );
}