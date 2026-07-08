"use client";

import { KeyboardEvent } from "react";

interface ChatInputProps {
  value: string;
  onChange: (value: string) => void;
  onSend: () => void;
  loading?: boolean;
  placeholder?: string;
}

export default function ChatInput({
  value,
  onChange,
  onSend,
  loading = false,
  placeholder = "Ask NEXORA anything...",
}: ChatInputProps) {
  function handleKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter" && !loading) {
      onSend();
    }
  }

  return (
    <div
      className="
        flex
        items-center
        gap-3
        rounded-2xl
        border
        border-white/10
        bg-white/5
        p-3
        backdrop-blur-xl
      "
    >
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder={placeholder}
        className="
          flex-1
          bg-transparent
          px-3
          py-2
          text-white
          placeholder:text-gray-400
          outline-none
        "
      />

      <button
        onClick={onSend}
        disabled={loading || !value.trim()}
        className="
          rounded-xl
          bg-cyan-500
          px-6
          py-2
          font-semibold
          text-black
          transition
          hover:bg-cyan-400
          disabled:cursor-not-allowed
          disabled:opacity-50
        "
      >
        {loading ? "Thinking..." : "Send"}
      </button>
    </div>
  );
}