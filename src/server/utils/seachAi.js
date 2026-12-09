import { callChosenToolData } from "../mcp/client/calledTools/callAiChoosenTool.js";
import { client, tools } from "../mcp/client/mcp-client.js";
import { openrouter } from "./openRouterConfig.js";


async function useAiWith1(model, userRole, userContent, sysContent = "", sysRole = ""){
  const messages = [
  {
    // role: "system",
    role : sysRole,
    content : sysContent
    // content: `
      // You are a TPMS expert for the Ministry of Finance.

      // Answer in the language used by the user.

      // Use the available tools to retrieve TPMS information.
      // Do not invent system information.
      // If the tools cannot find the answer, say so clearly.
    // `
  },
  {
    role: userRole,
    content : userContent
    // content: question
  }
];

return await openrouter.chat.send({
  chatRequest: {
    model,
    messages,
    tools: tools,
    toolChoice: "auto",
    stream: false
  }
});
}

 export const useAiWith = async(model, question)=> {

  


//    let response = "";
// for(const chunk of stream) {
  const choosenTools = stream.choices[0]?.message.toolCalls

  if(choosenTools?.length > 0){
    for(const tool of choosenTools){
       const {name, arguments : args} = tool.function;

      const parsedArgs = typeof args === "string" ? JSON.parse(args) : args;
       if (!parsedArgs || typeof parsedArgs !== "object" || Array.isArray(parsedArgs)) {
         throw new Error(`Invalid arguments returned for tool ${name}`);
       }

       const toolArgs = {
         ...parsedArgs,
         q: parsedArgs.q ?? parsedArgs.query,
       };

      const result = await callChosenToolData(name, toolArgs)

       console.log(result)
      return result
    }
  }
}