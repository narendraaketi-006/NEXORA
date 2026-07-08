"use client";

import MarkdownMessage from "./MarkdownMessage";

interface ChatMessageProps {
  role: "user" | "ai";
  content: string;
  agent?: string;
}

export default function ChatMessage({
  role,
  content,
  agent = "core",
}: ChatMessageProps) {
  const isUser = role === "user";

  return (
    <div
      className={`flex ${
        isUser ? "justify-end" : "justify-start"
      }`}
    >
      <div
        className={`
          max-w-[80%]
          rounded-2xl
          px-5
          py-4
          shadow-lg
          ${
            isUser
              ? "bg-cyan-500 text-black"
              : "bg-white/10 border border-white/10 text-white backdrop-blur-xl"
          }
        `}
      >
        {!isUser && (
          <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-cyan-400">
            🧠 {agent} Agent
          </div>
        )}

        {isUser ? (
          <p className="whitespace-pre-wrap">{content}</p>
        ) : (
          <div className="prose prose-invert max-w-none">
            <MarkdownMessage content={content} />
          </div>
        )}
      </div>
    </div>
  );
}