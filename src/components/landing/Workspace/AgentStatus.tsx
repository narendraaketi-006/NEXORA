"use client";

import { WorkspaceChildProps } from "./types";
import { useMounted } from "@/hooks/useMounted";

export default function AgentStatus({ isActive }: WorkspaceChildProps) {
  const mounted = useMounted();

  if (!mounted) return null;

  return (
    <div className="p-5 rounded-2xl bg-black/30 border border-white/10">
      <h3 className="text-white font-semibold mb-2">Agent Status</h3>

      <p className={isActive ? "text-green-300" : "text-white/40"}>
        {isActive ? "3 AI agents active" : "Agents offline"}
      </p>
    </div>
  );
}