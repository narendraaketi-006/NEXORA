"use client";

import { WorkspaceChildProps } from "./types";
import { useMounted } from "@/hooks/useMounted";

export default function WorkspaceHeader({ isActive }: WorkspaceChildProps) {
  const mounted = useMounted();

  if (!mounted) return <div className="p-4 text-white/30">Loading...</div>;

  return (
    <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
      <div className="text-white font-semibold">NEXORA WORKSPACE</div>

      <div
        className={`text-xs px-3 py-1 rounded-full transition-all ${
          isActive ? "bg-green-500/20 text-green-300" : "bg-white/10 text-white/40"
        }`}
      >
        {isActive ? "LIVE SYSTEM" : "IDLE"}
      </div>
    </div>
  );
}