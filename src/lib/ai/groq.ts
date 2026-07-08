import Groq from "groq-sdk";
import { agentPrompts } from "@/lib/prompts/agents";

const client = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

export async function askGroq(
  message: string,
  memory: string[] = [],
  agent: string = "core"
) {
  try {
    const completion = await client.chat.completions.create({
    model: "llama-3.1-8b-instant",

      messages: [
        {
          role: "system",
          content: agentPrompts[agent as keyof typeof agentPrompts] ?? agentPrompts.core,
        },
        {
          role: "user",
          content: `
Memory:
${memory.join("\n")}

User:
${message}
          `,
        },
      ],
    });

    return (
      completion.choices?.[0]?.message?.content ??
      "NEXORA failed to respond."
    );
  } catch (error) {
    console.error("Groq Error:", error);

    return "❌ Unable to contact the AI model. Please check the server logs.";
  }
}