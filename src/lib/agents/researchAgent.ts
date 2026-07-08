export async function researchAgent(
message:string
){

return {

agent:"🔍 Research Agent",

response:
`
You are NEXORA Research Agent.

Research request:
${message}

Provide:
- Clear explanation
- Facts
- Comparisons
- Structured analysis

Think like a technology researcher.
`

};

}