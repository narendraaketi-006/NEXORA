"use client";

import { useState } from "react";

import ChatMessage from "./ChatMessage";
import ChatInput from "./ChatInput";

import {
  loadMemory,
  saveMemory,
} from "@/lib/nexoraMemory";

interface Props {
  agent: string;
}

interface Message {
  role: "user" | "ai";
  content: string;
}

export default function ChatWindow({
  agent,
}: Props) {
  const [messages, setMessages] = useState<Message[]>([]);

  const [input, setInput] = useState("");

  const [loading, setLoading] = useState(false);

  async function sendMessage() {
    const text = input.trim();

    if (!text || loading) return;

    setMessages((prev) => [
      ...prev,
      {
        role: "user",
        content: text,
      },
    ]);

    setInput("");

    saveMemory(text);

    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          message: text,
          memory: loadMemory(),
          agent,
        }),
      });

      const data = await res.json();

      setMessages((prev) => [
        ...prev,
        {
          role: "ai",
          content:
            data.reply ??
            "NEXORA couldn't generate a response.",
        },
      ]);
    } catch (error) {
      console.error(error);

      setMessages((prev) => [
        ...prev,
        {
          role: "ai",
          content:
            "Something went wrong while contacting NEXORA.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex h-full flex-col">
      <div
        className="
        flex-1
        space-y-5
        overflow-y-auto
        pr-2
        "
      >
        {messages.map((message, index) => (
          <ChatMessage
            key={index}
            role={message.role}
            content={message.content}
            agent={agent}
          />
        ))}

        {loading && (
          <div className="text-sm text-cyan-400">
            🧠 NEXORA is thinking...
          </div>
        )}
      </div>

      <div className="mt-5">
        <ChatInput
          value={input}
          onChange={setInput}
          onSend={sendMessage}
          loading={loading}
          placeholder={`Ask ${agent} agent...`}
        />
      </div>
    </div>
  );
}