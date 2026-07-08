"use client";

export default function NeuralGrid() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">

      {/* Vertical Lines */}
      <div
        className="
          absolute
          inset-0
          opacity-[0.06]
          [background-image:linear-gradient(to_right,rgba(255,255,255,0.12)_1px,transparent_1px)]
          [background-size:80px_80px]
          animate-grid
        "
      />

      {/* Horizontal Lines */}
      <div
        className="
          absolute
          inset-0
          opacity-[0.06]
          [background-image:linear-gradient(to_bottom,rgba(255,255,255,0.12)_1px,transparent_1px)]
          [background-size:80px_80px]
          animate-grid
        "
      />

    </div>
  );
}