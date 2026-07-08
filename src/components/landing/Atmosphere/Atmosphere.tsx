"use client";

import Aurora from "./Aurora";
import GradientMesh from "./GradientMesh";
import Stars from "./Stars";
import NeuralGrid from "./NeuralGrid";

export default function Atmosphere() {
  return (
    <div className="absolute inset-0 -z-10 overflow-hidden">

      <GradientMesh />

      <Aurora />

      <NeuralGrid />

      <Stars />

    </div>
  );
}