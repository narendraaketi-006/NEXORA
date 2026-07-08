export async function coreAgent(
message:string
){

return {

agent:"🧠 NEXORA Core",

response:
`
I am NEXORA Core AI.

User request:

${message}

I will coordinate different agents
and provide the best direction.
`

};

}