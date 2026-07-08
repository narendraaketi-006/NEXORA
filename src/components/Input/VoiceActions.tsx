"use client";

import {
  RotateCcw,
  Pencil,
  Trash2,
  SendHorizontal,
} from "lucide-react";

type Props = {
  transcript: string;
  isListening: boolean;
  onRetry: () => void;
  onEdit: () => void;
  onCancel: () => void;
  onSend: () => void;
};

type ActionButtonProps = {
  icon: React.ReactNode;
  label: string;
  onClick: () => void;
  variant?: "default" | "danger" | "success";
  disabled?: boolean;
};

function ActionButton({
  icon,
  label,
  onClick,
  variant = "default",
  disabled = false,
}: ActionButtonProps) {
  let classes =
    "bg-white/5 hover:bg-white/10 border border-white/10";

  if (variant === "danger") {
    classes =
      "bg-red-500/10 hover:bg-red-500/20 border border-red-500/30";
  }

  if (variant === "success") {
    classes =
      "bg-violet-600 hover:bg-violet-500 border border-violet-500";
  }

  return (
    <button
      disabled={disabled}
      onClick={onClick}
      className={`
        flex
        flex-col
        items-center
        justify-center
        gap-2
        rounded-2xl
        p-4
        transition-all
        duration-300
        hover:scale-105
        active:scale-95
        disabled:opacity-40
        disabled:cursor-not-allowed
        ${classes}
      `}
    >
      <div className="text-white">
        {icon}
      </div>

      <span className="text-xs text-white/80">
        {label}
      </span>
    </button>
  );
}

export default function VoiceActions({
  transcript,
  isListening,
  onRetry,
  onEdit,
  onCancel,
  onSend,
}: Props) {
  const disabled =
    transcript.trim().length === 0;

  return (
    <div className="w-full mt-5">

      <div
        className="
          grid
          grid-cols-4
          gap-3
        "
      >
        {/* Retry */}

        <ActionButton
          label="Retry"
          onClick={onRetry}
          disabled={isListening}
          icon={
            <RotateCcw size={20} />
          }
        />

        {/* Edit */}

        <ActionButton
          label="Edit"
          onClick={onEdit}
          disabled={disabled}
          icon={
            <Pencil size={20} />
          }
        />

        {/* Cancel */}

        <ActionButton
          label="Discard"
          onClick={onCancel}
          disabled={disabled}
          variant="danger"
          icon={
            <Trash2 size={20} />
          }
        />

        {/* Send */}

        <ActionButton
          label="Ask NEXUS"
          onClick={onSend}
          disabled={disabled}
          variant="success"
          icon={
            <SendHorizontal size={20} />
          }
        />
      </div>
    </div>
  );
}