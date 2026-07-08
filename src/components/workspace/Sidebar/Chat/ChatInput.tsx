import { useState } from "react";

type Props = {
  value: string;
  onChange: (val: string) => void;
  onSend: (text: string) => void;
};

export default function ChatInput({
  value,
  onChange,
  onSend,
}: Props) {
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      onSend(value);
    }
  };

  return (
    <div className="p-4 border-t border-gray-800 flex gap-2">
      <input
        className="flex-1 p-2 rounded bg-gray-900 outline-none"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Type message..."
      />

      <button
        className="px-4 py-2 bg-blue-600 rounded"
        onClick={() => onSend(value)}
      >
        Send
      </button>
    </div>
  );
}