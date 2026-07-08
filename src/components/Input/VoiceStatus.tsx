"use client";

import {
  Loader2,
  Mic,
  CheckCircle2,
  AlertTriangle,
  Volume2,
} from "lucide-react";

type VoiceStatusType =
  | "idle"
  | "listening"
  | "processing"
  | "ready"
  | "speaking"
  | "error";

type Props = {
  status: VoiceStatusType;
  error?: string;
};

export default function VoiceStatus({
  status,
  error,
}: Props) {
  const getStatus = () => {
    switch (status) {
      case "idle":
        return {
          icon: (
            <Mic className="w-5 h-5 text-white/60" />
          ),
          title: "Voice Ready",
          subtitle: "Tap the microphone to start speaking.",
          color: "border-white/10",
        };

      case "listening":
        return {
          icon: (
            <Mic className="w-5 h-5 text-violet-400 animate-pulse" />
          ),
          title: "Listening...",
          subtitle: "Speak naturally. NEXUS is capturing your voice.",
          color: "border-violet-500/40",
        };

      case "processing":
        return {
          icon: (
            <Loader2 className="w-5 h-5 text-cyan-400 animate-spin" />
          ),
          title: "Understanding...",
          subtitle: "Converting speech into text.",
          color: "border-cyan-500/40",
        };

      case "ready":
        return {
          icon: (
            <CheckCircle2 className="w-5 h-5 text-green-400" />
          ),
          title: "Transcript Ready",
          subtitle: "Review or edit before sending.",
          color: "border-green-500/40",
        };

      case "speaking":
        return {
          icon: (
            <Volume2 className="w-5 h-5 text-blue-400 animate-pulse" />
          ),
          title: "NEXUS Speaking",
          subtitle: "Generating and presenting a response.",
          color: "border-blue-500/40",
        };

      case "error":
        return {
          icon: (
            <AlertTriangle className="w-5 h-5 text-red-400" />
          ),
          title: "Voice Error",
          subtitle:
            error || "Something went wrong. Please try again.",
          color: "border-red-500/40",
        };

      default:
        return {
          icon: (
            <Mic className="w-5 h-5 text-white/60" />
          ),
          title: "Voice Ready",
          subtitle: "Tap the microphone.",
          color: "border-white/10",
        };
    }
  };

  const current = getStatus();

  return (
    <div
      className={`
        w-full
        rounded-2xl
        border
        ${current.color}
        bg-white/5
        backdrop-blur-xl
        px-4
        py-3
        transition-all
        duration-300
      `}
    >
      <div className="flex items-center gap-3">
        {current.icon}

        <div>
          <h3 className="text-sm font-semibold text-white">
            {current.title}
          </h3>

          <p className="text-xs text-white/60 mt-1">
            {current.subtitle}
          </p>
        </div>
      </div>
    </div>
  );
}