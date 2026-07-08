"use client";

import { useEffect, useState } from "react";

import Header from "../landing/_old/Header";
import Sidebar from "../workspace/Sidebar/Sidebar";
import ChatWindow from "../workspace/Sidebar/Chat/ChatWindow";
import ChatInput from "../workspace/Sidebar/Chat/ChatInput";

import { getNexoraResponse } from "@/lib/nexoraBrain";
import { loadMemory, saveMemory } from "@/lib/nexoraMemory";

import type { Message } from "@/types/chat";

export default function AppLayout() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [memory, setMemory] = useState<string[]>([]);

  // LOAD MEMORY
  useEffect(() => {
    setMemory(loadMemory());
  }, []);

  // SAVE MEMORY
  useEffect(() => {
    saveMemory(memory);
  }, [memory]);

  // STREAM FUNCTION
  const streamText = async (text: string, id: string) => {
    let output = "";

    for (let i = 0; i < text.length; i++) {
      output += text[i];

      setMessages((prev) =>
        prev.map((m) =>
          m.id === id ? { ...m, content: output } : m
        )
      );

      await new Promise((r) => setTimeout(r, 10));
    }
  };

  const handleSend = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    const userMsg: Message = {
      id: crypto.randomUUID(),
      role: "user",
      content: trimmed,
      createdAt: Date.now(),
    };

    setMessages((prev) => [...prev, userMsg]);

    const updatedMemory = [...memory, trimmed];
    setMemory(updatedMemory);

    setInput("");

    const aiId = crypto.randomUUID();

    setMessages((prev) => [
      ...prev,
      {
        id: aiId,
        role: "assistant",
        content: "Thinking...",
        createdAt: Date.now(),
      },
    ]);

    await new Promise((r) => setTimeout(r, 200));

    const response = getNexoraResponse(trimmed, updatedMemory);

    setMessages((prev) =>
      prev.map((m) =>
        m.id === aiId ? { ...m, content: "" } : m
      )
    );

    await streamText(response, aiId);
  };

  return (
    <div className="flex h-screen bg-[#0B0F19] text-white overflow-hidden">
      <Sidebar />

      <div className="flex flex-1 flex-col">
        <Header />

        <ChatWindow messages={messages} />

        <ChatInput
          value={input}
          onChange={setInput}
          onSend={handleSend}
        />
      </div>
    </div>
  );
}