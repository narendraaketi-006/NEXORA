"use client";

import { useEffect, useState } from "react";
import { WorkspaceChildProps } from "./types";

export default function WorkspaceHeader({ isActive }: WorkspaceChildProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
        <div className="text-white/40">Loading...</div>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
      <div className="text-white font-semibold">NEXORA Workspace</div>

      <div
        className={`text-xs px-3 py-1 rounded-full transition-all duration-500 ${
          isActive ? "bg-green-500/20 text-green-300" : "bg-white/10 text-white/40"
        }`}
      >
        {isActive ? "LIVE SYSTEM ACTIVE" : "IDLE"}
      </div>
    </div>
  );
}