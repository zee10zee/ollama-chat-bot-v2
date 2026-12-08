
import { useAiWith } from "./seachAi.js"

let currentModel = "nvidia/nemotron-3-ultra-550b-a55b:free"

const generateResponseContent = 
(
  question,
  selectedLang, 
  {
    conversation, 
    errorMessagesJson, 
    systemInfoAnswers, 
    locationJson,
    tasnifJson, 
    ...others
  }
)=>{

   console.log('should translate in ', selectedLang)

const safe = (v)=> v === null ? "N/A" : JSON.stringify(v, null, 2) 

return `You are a payroll system expert for Ministry of Finance.

USER QUESTION: "${question}"

ANSWER STRICTLY BASED ON THESE INFORMATIONS WITH NO SELF INFO: in ${selectedLang} language.

1. ERROR/ISSUE:
${safe(errorMessagesJson)}

2. SYSTEM/MENU DATABASE:
${safe(systemInfoAnswers)}

3. CODE/TASNEEF DATABASE (for tasneef/object codes): if three options check the question and the choose the best possible one otherwise say not found 
   
${safe(tasnifJson)}

4. CODE/LOCATION DATABASE (for districts and provinces codes): if three options check the question and the choose the best possible one otherwise say not found 
   
${safe(locationJson)}

6: PREVOUS CHAT HISTORY: ${safe(conversation)}

INSTRUCTIONS:

1. CLASSIFY the question type:
   - Type A: Error/Problem (e.g., "چرا معاش دانلود نمیشه؟", "error during save")
   - Type B: System Navigation (e.g., "کجا امتیازات کارکن است؟", "where to create department")
   - Type C: Codes/Locations (e.g., "کود دوشی چیست؟", "tasneef code for Dushi district")
   - Type D: General/Other

3. SEARCH CRITERIA:
   For Type A: Match with "question_dari", "tags", "error_signature"
   For Type B: Match with "title_dari", "key_points", "workflow"  
   For Type C: Match exact code names/numbers
   For Type D: Broad search in all sources

4. IF NO MATCH in primary source, check OTHER sources.

NOW ANSWER:`
}



export const generateAiResponse = async(
  {question, 
  selectedLang, 
   ...sources
  }
)=>{

    const content = 
    generateResponseContent(
      question, 
      selectedLang,
      sources
    )
    
    try{
      const result = await useAiWith(currentModel, 'user', content)

      console.log(result, 'result of the anaswer generation')

      return result;
    }catch(err){
      console.log(err)
      throw err
    }
}