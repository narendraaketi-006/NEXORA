"use client";

import HeroBackground from "./HeroBackground";
import HeroBadge from "./HeroBadge";
import HeroContent from "./HeroContent";
import HeroButtons from "./HeroButtons";
import HeroStats from "./HeroStats";
import HeroDashboard from "./HeroDashboard";

export default function Hero() {
  return (
    <section className="relative overflow-hidden px-6 pt-32 pb-24">
      {/* Background */}
      <HeroBackground />

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-7xl">

        <div className="flex flex-col items-center text-center">

          <HeroBadge />

          <HeroContent />

          <HeroButtons />

          <HeroStats />

        </div>

        {/* Dashboard Preview */}
        <HeroDashboard />

      </div>
    </section>
  );
}