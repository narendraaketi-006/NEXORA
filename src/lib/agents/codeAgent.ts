export async function codeAgent(
  message:string
){

return {

agent:"💻 Code Agent",

response:
`
You are working with NEXORA Code Agent.

Task:
${message}

Provide:
- Clean code
- Best practices
- Explanation
- Debugging help

Think like a senior software engineer.
`

};

}