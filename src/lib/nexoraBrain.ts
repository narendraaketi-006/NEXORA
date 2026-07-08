import { askGroq } from "@/lib/ai/groq";


export async function getNexoraResponse(
  userText: string,
  memory: string[] = [],
  agent: string = "core"
) {


  const text = userText.toLowerCase();


  const context = memory
    .slice(-10)
    .join(" | ");



  // Core quick responses

  if (
    text.includes("hello") ||
    text.includes("hi")
  ) {

    return `
Hey Balu 👋

I am NEXORA 🧠

Memory:
${context || "No previous memory"}

How can I help you?
`;

  }



  if (
    text.includes("your name")
  ) {

    return `
I am NEXORA —
a futuristic multi-agent AI workspace 🧠⚡
`;

  }



  if (
    text.includes("help")
  ) {

    return `
I can help with:

💻 Coding
🔍 Research
🎨 Creative ideas
🚀 Projects
`;

  }




  // Real AI response

  return await askGroq(
    userText,
    memory,
    agent
  );


}