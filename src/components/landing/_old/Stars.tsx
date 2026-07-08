"use client";

export default function Stars() {
  const stars = Array.from({ length: 120 });

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none -z-50">
      {stars.map((_, i) => {
        const size = Math.random() * 3 + 1;
        const left = Math.random() * 100;
        const top = Math.random() * 100;
        const delay = Math.random() * 8;
        const duration = Math.random() * 5 + 4;

        return (
          <span
            key={i}
            className="absolute rounded-full bg-white"
            style={{
              width: `${size}px`,
              height: `${size}px`,
              left: `${left}%`,
              top: `${top}%`,
              opacity: Math.random() * 0.8 + 0.2,
              animation: `starTwinkle ${duration}s ease-in-out ${delay}s infinite`,
            }}
          />
        );
      })}
    </div>
  );
}