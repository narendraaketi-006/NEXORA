"use client";

import { LANDING_THEME } from "@/constants/theme";

export default function Aurora() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none -z-40">

      {/* Aurora Layer 1 */}
      <div
        className="
          absolute
          left-[-10%]
          top-[-10%]
          h-[700px]
          w-[700px]
          rounded-full
          blur-[140px]
          opacity-30
          animate-[auroraOne_18s_ease-in-out_infinite]
        "
        style={{
          background: `radial-gradient(circle, ${LANDING_THEME.hero.primary} 0%, transparent 70%)`,
        }}
      />

      {/* Aurora Layer 2 */}
      <div
        className="
          absolute
          right-[-10%]
          top-[15%]
          h-[650px]
          w-[650px]
          rounded-full
          blur-[140px]
          opacity-25
          animate-[auroraTwo_22s_ease-in-out_infinite]
        "
        style={{
          background: `radial-gradient(circle, ${LANDING_THEME.hero.secondary} 0%, transparent 70%)`,
        }}
      />

      {/* Aurora Layer 3 */}
      <div
        className="
          absolute
          left-[20%]
          bottom-[-15%]
          h-[800px]
          w-[800px]
          rounded-full
          blur-[170px]
          opacity-20
          animate-[auroraThree_30s_ease-in-out_infinite]
        "
        style={{
          background: `radial-gradient(circle, ${LANDING_THEME.hero.glow} 0%, transparent 70%)`,
        }}
      />

      {/* Top Glow */}
      <div
        className="
          absolute
          left-0
          top-0
          h-[300px]
          w-full
          blur-[120px]
          opacity-20
        "
        style={{
          background: `linear-gradient(to bottom, ${LANDING_THEME.hero.primary}, transparent)`,
        }}
      />

      {/* Bottom Glow */}
      <div
        className="
          absolute
          bottom-0
          left-0
          h-[300px]
          w-full
          blur-[120px]
          opacity-20
        "
        style={{
          background: `linear-gradient(to top, ${LANDING_THEME.hero.secondary}, transparent)`,
        }}
      />
    </div>
  );
}