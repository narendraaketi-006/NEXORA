import { LANDING_THEME } from "@/constants/theme";

export default function HeroGlow() {
  return (
    <>
      {/* Main Background Glow */}
      <div
        className="absolute left-1/2 top-1/2 -z-10 h-[650px] w-[650px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[140px] animate-pulse"
        style={{
          background: `radial-gradient(circle, ${LANDING_THEME.hero.glow} 0%, transparent 70%)`,
        }}
      />

      {/* Secondary Glow */}
      <div
        className="absolute left-1/2 top-1/2 -z-20 h-[900px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-60 blur-[220px]"
        style={{
          background: `radial-gradient(circle, ${LANDING_THEME.hero.secondary}22 0%, transparent 75%)`,
        }}
      />

      {/* Ambient Light */}
      <div
        className="absolute inset-0 -z-30"
        style={{
          background: `
            radial-gradient(
              circle at center,
              ${LANDING_THEME.hero.primary}10 0%,
              transparent 65%
            )
          `,
        }}
      />
    </>
  );
}