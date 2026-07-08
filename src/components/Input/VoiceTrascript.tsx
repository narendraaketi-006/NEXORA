"use client";

import { useEffect, useRef } from "react";

type Props = {
  transcript: string;
  editable: boolean;
  onChange: (value: string) => void;
};

export default function VoiceTranscript({
  transcript,
  editable,
  onChange,
}: Props) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (!textareaRef.current) return;

    textareaRef.current.style.height = "auto";
    textareaRef.current.style.height =
      textareaRef.current.scrollHeight + "px";
  }, [transcript]);

  return (
    <div
      className="
      w-full
      rounded-3xl
      border
      border-white/10
      bg-white/5
      backdrop-blur-xl
      p-5
      transition-all
      duration-300
      shadow-lg"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-3">

        <div className="flex items-center gap-2">

          <div className="w-2 h-2 rounded-full bg-violet-400 animate-pulse" />

          <p className="text-xs uppercase tracking-[0.2em] text-violet-300">
            Voice Transcript
          </p>

        </div>

        <span className="text-xs text-white/40">
          {transcript.length} chars
        </span>

      </div>

      {/* Editable transcript */}
      <textarea
        ref={textareaRef}
        value={transcript}
        readOnly={!editable}
        onChange={(e) => onChange(e.target.value)}
        rows={1}
        placeholder="Your voice will appear here..."
        className="
          w-full
          resize-none
          bg-transparent
          outline-none
          text-white
          leading-7
          text-[15px]
          placeholder:text-white/30"
      />

      {/* Footer */}
      <div className="mt-4 flex justify-between text-xs text-white/40">

        <span>
          Review before sending
        </span>

        <span>
          Editable
        </span>

      </div>

    </div>
  );
}