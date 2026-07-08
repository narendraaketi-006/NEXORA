"use client";

type Props = {
  active: boolean;
};

export default function VoiceWave({ active }: Props) {
  if (!active) return null;

  const bars = Array.from({ length: 9 });

  return (
    <div className="flex items-end justify-center gap-1 h-10 py-1">
      {bars.map((_, index) => (
        <span
          key={index}
          className="voice-bar w-1 rounded-full bg-gradient-to-t from-violet-500 via-fuchsia-400 to-cyan-300"
          style={{
            animationDelay: `${index * 0.12}s`,
          }}
        />
      ))}
    </div>
  );
}