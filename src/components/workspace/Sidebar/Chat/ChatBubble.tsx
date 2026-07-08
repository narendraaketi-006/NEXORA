"use client";

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

type Props = {
  sender: "user" | "ai";
  message: string;
};

export default function ChatBubble({ sender, message }: Props) {
  const isUser = sender === "user";

  const isTyping = sender === "ai" && message === "";

  return (
    <div
      className={`flex w-full mb-4 ${
        isUser ? "justify-end" : "justify-start"
      }`}
    >
      <div
        className={`max-w-[75%] px-4 py-3 rounded-2xl text-sm leading-7 shadow-md ${
          isUser
            ? "bg-purple-600 text-white rounded-br-md"
            : "bg-white/10 text-white border border-white/10 rounded-bl-md"
        }`}
      >

        {/* 🧠 TYPING STATE */}
        {isTyping ? (
          <div className="flex gap-1 items-center">
            <span className="w-2 h-2 bg-white rounded-full animate-bounce"></span>
            <span className="w-2 h-2 bg-white rounded-full animate-bounce [animation-delay:0.1s]"></span>
            <span className="w-2 h-2 bg-white rounded-full animate-bounce [animation-delay:0.2s]"></span>
          </div>
        ) : (
          <ReactMarkdown remarkPlugins={[remarkGfm]}>
            {message}
          </ReactMarkdown>
        )}
      </div>
    </div>
  );
}