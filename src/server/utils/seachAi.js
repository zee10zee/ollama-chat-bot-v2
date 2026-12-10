import { callChosenToolData } from "../mcp/client/calledTools/callAiChoosenTool.js";
import { tools } from "../mcp/client/mcp-client.js";
import { openrouter } from "./openRouterConfig.js";


 export const getAiResult = async(model,  userContent, sysContent, userRole = "user", sysRole = "system")=> {

  // getting the selected tool by ai
 const aiSelectedToolDefinition = await useAiWith(model, sysRole, sysContent, userRole, userContent)

//  getting choosen tools definitions
 const {name, toolArgs} =  await orchestrateToolExecution(aiSelectedToolDefinition)
 

 if(!name || !toolArgs) {
  return 'NO Tools selected for response !'
 }
 
//  calling chosen tools by mcp client
const choosenToolsContentsJson =  await callChosenToolData(name, toolArgs)

// getting the friendly response from ai by providing the answer tool in json // choosenToolResponse 
  const friendlyTextResponse = await useAiWith(model, sysRole, sysContent = "turn this into plain brief and readable text", userRole, choosenToolsContentsJson)


  return friendlyTextResponse.choices[0].message.content
}


  async function orchestrateToolExecution(stream){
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

       return {name, toolArgs}
    }
  }

  return 'NOo tools were choosen !!'
  }

  function getAiMessages(userRole = "", userContent = "",  sysRole, sysContent,){
   const messages = [
  {
    role : sysRole,
    content : sysContent
  },
  {
    role: userRole,
    content : userContent
  }
];
return messages
}

async function useAiWith(model, sysRole, sysContent, userRole = "", userContent = ""){

const aiMessages = getAiMessages(userRole, userContent, sysRole, sysContent);

return await openrouter.chat.send({
  chatRequest: {
    model,
    messages : aiMessages,
    tools: tools,
    toolChoice: "auto",
    stream: false
  }
});
}