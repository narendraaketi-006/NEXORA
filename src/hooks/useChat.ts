"use client";

import { useEffect, useRef, useState } from "react";

export type Message = {
  sender: "user" | "ai";
  message: string;
  timestamp?: number;
};

export function useChat() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(false);

  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    setMessages([
      {
        sender: "ai",
        message: "👋 NEXUS is ready.",
        timestamp: Date.now(),
      },
    ]);
  }, []);

  const sendMessage = async (text: string) => {
    if (!text?.trim() || loading) return;

    const userMessage: Message = {
      sender: "user",
      message: text,
      timestamp: Date.now(),
    };

    const updated = [...messages, userMessage];

    setMessages(updated);
    setLoading(true);

    // 🧠 thinking message
    setMessages((prev) => [
      ...prev,
      {
        sender: "ai",
        message: "⏳ thinking",
        timestamp: Date.now(),
      },
    ]);

    try {
      abortRef.current = new AbortController();

      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ messages: updated }),
        signal: abortRef.current.signal,
      });

      if (!response.body) throw new Error("No stream");

      const reader = response.body.getReader();
      const decoder = new TextDecoder();

      let fullText = "";

      // remove thinking
      setMessages((prev) =>
        prev.filter((m) => m.message !== "⏳ thinking")
      );

      // add AI bubble
      setMessages((prev) => [
        ...prev,
        { sender: "ai", message: "", timestamp: Date.now() },
      ]);

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;

        fullText += decoder.decode(value, { stream: true });

        setMessages((prev) => {
          const copy = [...prev];
          const last = copy.length - 1;

          copy[last] = {
            sender: "ai",
            message: fullText,
            timestamp: Date.now(),
          };

          return copy;
        });
      }

      setLoading(false);
    } catch (err: any) {
      if (err.name === "AbortError") {
        setLoading(false);
        return;
      }

      setMessages((prev) => [
        ...prev,
        {
          sender: "ai",
          message: "⚠️ error",
          timestamp: Date.now(),
        },
      ]);

      setLoading(false);
    }
  };

  const stopGenerating = () => {
    abortRef.current?.abort();
    abortRef.current = null;
    setLoading(false);
  };

  return {
    messages,
    loading,
    sendMessage,
    stopGenerating,
  };
}