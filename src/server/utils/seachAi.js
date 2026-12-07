import { openrouter } from "./openRouterConfig.js";


 export const useAiWith = async(model,role, content)=> {
 const stream = await openrouter.chat.send({
  chatRequest: {
    model: model,
    messages: [
      {
        role: role,
        content: content
      }
    ],
    stream: true
  }
});

   let response = "";
for await (const chunk of stream) {
  const content = chunk.choices[0]?.delta?.content;
  if (content) {
    response += content;
    process.stdout.write(content);
  }


  // Usage information comes in the final chunk
  if (chunk.usage) {
    console.log("\nReasoning tokens:", chunk.usage.completionTokensDetails?.reasoningTokens);
  }
}

    
    if (!response) {
      console.log('ai no response error ! ',  response);
      throw new Error('AI returned empty response');
    }
  console.log('the message ',  response);
  return response
}