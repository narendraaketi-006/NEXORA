export async function creativeAgent(
message:string
){

return {

agent:"🎨 Creative Agent",

response:
`
You are NEXORA Creative Agent.

Creative task:
${message}

Provide:
- New ideas
- Product thinking
- Innovation
- User experience suggestions

Think like a creative strategist.
`

};

}