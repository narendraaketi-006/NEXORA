"use client";

import { WorkspaceChildProps } from "./types";
import { useMounted } from "@/hooks/useMounted";

export default function ActivityFeed({ isActive }: WorkspaceChildProps) {
  const mounted = useMounted();

  if (!mounted) return null;

  return (
    <div className="p-5 border-t border-white/10 bg-black/20">
      <h3 className="text-white font-semibold mb-2">Activity Feed</h3>

      <p className="text-sm text-white/40">
        {isActive ? "AI processing live tasks..." : "No activity"}
      </p>
    </div>
  );
}