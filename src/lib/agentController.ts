import { coreAgent } from "./agents/coreAgent";
import { codeAgent } from "./agents/codeAgent";
import { researchAgent } from "./agents/researchAgent";
import { creativeAgent } from "./agents/creativeAgent";


export async function runAgent(
  agent:string,
  message:string
){


switch(agent){


case "code":

return await codeAgent(message);



case "research":

return await researchAgent(message);



case "creative":

return await creativeAgent(message);



default:

return await coreAgent(message);


}


}