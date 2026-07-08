"use client";

import { WorkspaceChildProps } from "./types";
import { useMounted } from "@/hooks/useMounted";

export default function ImagePreview({ isActive }: WorkspaceChildProps) {
  const mounted = useMounted();

  if (!mounted) return null;

  return (
    <div className="p-5 rounded-2xl bg-black/30 border border-white/10">
      <h3 className="text-white font-semibold mb-2">Image AI</h3>

      <div
        className={`h-28 rounded-lg flex items-center justify-center ${
          isActive ? "bg-purple-500/20" : "bg-white/5"
        }`}
      >
        <span className="text-white/40 text-sm">
          {isActive ? "Generating visuals..." : "Idle"}
        </span>
      </div>
    </div>
  );
}