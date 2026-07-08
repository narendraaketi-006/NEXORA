"use client";

import { WorkspaceChildProps } from "./types";
import { useMounted } from "@/hooks/useMounted";

export default function CodePreview({ isActive }: WorkspaceChildProps) {
  const mounted = useMounted();

  if (!mounted) return null;

  return (
    <div className="p-5 rounded-2xl bg-black/30 border border-white/10 font-mono text-xs">
      <h3 className="text-white font-semibold mb-2">Code Stream</h3>

      <pre className={isActive ? "text-blue-300" : "text-white/30"}>
{`function buildAI() {
  return "NEXORA ENGINE";
}`}
      </pre>
    </div>
  );
}