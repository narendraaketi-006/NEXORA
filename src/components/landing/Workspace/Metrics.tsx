"use client";

import { WorkspaceChildProps } from "./types";
import { useMounted } from "@/hooks/useMounted";

export default function Metrics({ isActive }: WorkspaceChildProps) {
  const mounted = useMounted();

  if (!mounted) return null;

  return (
    <div className="p-5 rounded-2xl bg-black/30 border border-white/10">
      <h3 className="text-white font-semibold mb-2">System Metrics</h3>

      <div className="text-sm space-y-1">
        <p className={isActive ? "text-green-300" : "text-white/40"}>
          CPU: {isActive ? "72%" : "0%"}
        </p>

        <p className={isActive ? "text-blue-300" : "text-white/40"}>
          AI Load: {isActive ? "Active" : "Idle"}
        </p>
      </div>
    </div>
  );
}