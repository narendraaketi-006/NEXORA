export function loadMemory(): string[] {
  if (typeof window === "undefined") return [];
  const data = localStorage.getItem("nexora_memory");
  return data ? JSON.parse(data) : [];
}

export function saveMemory(memory: string[]) {
  if (typeof window === "undefined") return;
  localStorage.setItem("nexora_memory", JSON.stringify(memory));
}