"use client";

import { useEffect, useRef, useState } from "react";

export type WorkspaceEvent = {
  id: string;
  message: string;
  type: "agent" | "system" | "code";
};

export function useWorkspaceLife(isActive: boolean) {
  const [events, setEvents] = useState<WorkspaceEvent[]>([
    {
      id: "init",
      message: "NEXORA initializing AI brain...",
      type: "system",
    },
  ]);

  const [metrics, setMetrics] = useState({
    speed: 92,
    accuracy: 95,
    agents: 3,
  });

  // ✅ prevents SSR mismatch
  const mounted = useRef(false);

  useEffect(() => {
    mounted.current = true;
  }, []);

  useEffect(() => {
    if (!isActive || !mounted.current) return;

    const interval = setInterval(() => {
      const newEvent: WorkspaceEvent = {
        id: crypto.randomUUID(), // ✅ safe replacement
        message: generateEvent(),
        type: randomType(),
      };

      setEvents((prev) => [newEvent, ...prev.slice(0, 8)]);

      setMetrics((prev) => ({
        speed: clamp(prev.speed + randomDelta(), 85, 100),
        accuracy: clamp(prev.accuracy + randomDelta(), 90, 100),
        agents: prev.agents,
      }));
    }, 2500);

    return () => clearInterval(interval);
  }, [isActive]);

  return { events, metrics };
}

// ---------------- SAFE HELPERS ----------------

function generateEvent() {
  const list = [
    "Planner agent analyzing task...",
    "Code agent generating response...",
    "System optimizing memory...",
    "Image agent processing request...",
    "Neural sync completed...",
  ];

  return list[Math.floor(Math.random() * list.length)];
}

function randomType(): "agent" | "system" | "code" {
  const types = ["agent", "system", "code"] as const;
  return types[Math.floor(Math.random() * types.length)];
}

function randomDelta() {
  return Math.random() > 0.5 ? 1 : -1;
}

function clamp(val: number, min: number, max: number) {
  return Math.max(min, Math.min(max, val));
}