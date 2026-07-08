import { useEffect, useRef } from "react";
import type { Message } from "../../../../types/chat";

export default function ChatWindow({
  messages,
}: {
  messages: Message[];
}) {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <div className="flex-1 overflow-y-auto p-4 space-y-3">
      {messages.map((msg) => (
        <div
          key={msg.id}
          className={`max-w-[70%] p-3 rounded-xl ${
            msg.role === "user"
              ? "ml-auto bg-blue-600"
              : "mr-auto bg-gray-700"
          }`}
        >
          {msg.content}
        </div>
      ))}

      <div ref={bottomRef} />
    </div>
  );
}