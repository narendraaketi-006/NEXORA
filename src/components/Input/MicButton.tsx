"use client";

type Props = {
  isListening: boolean;
  disabled?: boolean;
  onStart: () => void;
  onStop: () => void;
};

export default function MicButton({
  isListening,
  disabled = false,
  onStart,
  onStop,
}: Props) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={isListening ? onStop : onStart}
      aria-label={isListening ? "Stop voice input" : "Start voice input"}
      className={`
        relative
        flex
        items-center
        justify-center
        w-12
        h-12
        rounded-full
        transition-all
        duration-300
        select-none
        overflow-hidden
        ${
          disabled
            ? "opacity-50 cursor-not-allowed"
            : "cursor-pointer hover:scale-105 active:scale-95"
        }
        ${
          isListening
            ? "bg-red-500 text-white shadow-[0_0_25px_rgba(239,68,68,.5)]"
            : "bg-gradient-to-br from-violet-600 to-indigo-600 text-white shadow-[0_0_25px_rgba(124,58,237,.45)]"
        }
      `}
    >
      {/* OUTER PULSE */}
      {isListening && (
        <>
          <span className="absolute inset-0 rounded-full border border-red-300 animate-ping opacity-60" />
          <span className="absolute -inset-2 rounded-full border border-red-400/40 animate-pulse" />
        </>
      )}

      {/* IDLE GLOW */}
      {!isListening && (
        <span className="absolute inset-0 rounded-full bg-white/10 opacity-0 hover:opacity-100 transition-opacity duration-300" />
      )}

      {/* ICON */}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="currentColor"
        className="relative z-10 w-5 h-5"
      >
        <path d="M12 14a3 3 0 0 0 3-3V5a3 3 0 0 0-6 0v6a3 3 0 0 0 3 3Zm7-3a1 1 0 1 0-2 0 5 5 0 0 1-10 0 1 1 0 1 0-2 0 7 7 0 0 0 6 6.92V20H9a1 1 0 1 0 0 2h6a1 1 0 1 0 0-2h-2v-2.08A7 7 0 0 0 19 11Z" />
      </svg>

      {/* LIVE INDICATOR */}
      {isListening && (
        <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-white animate-pulse" />
      )}
    </button>
  );
}