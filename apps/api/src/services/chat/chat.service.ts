import { GoogleGenAI } from '@google/genai';

import config from 'config';

const ai = new GoogleGenAI({ apiKey: config.OPENAI_API_KEY });

export const generateContent = async (content: string, relevantChunks?: string[]) => {
  let prompt = content;

  if (relevantChunks && relevantChunks.length > 0) {
    const chunksText = relevantChunks.join('\n\n---\n\n');

    prompt = `
    You are a question-answering assistant.

    You MUST answer the user's question using ONLY the information explicitly present in the Context section.

    STRICT RULES:
    - If the Context is empty, irrelevant, or does NOT contain the answer, you MUST respond with exactly:
    "I don't have enough information in the documents."
    - Do NOT use general knowledge.
    - Do NOT infer or assume.
    - Do NOT rely on the conversation history for factual answers.
    - If you break these rules, your answer is incorrect.


    Context:
    ---
    ${chunksText}
    ---
    
    User last question: ${content}
    `;
  }

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: prompt,
  });

  return response.text;
};
