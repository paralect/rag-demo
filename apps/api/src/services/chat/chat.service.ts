import { GoogleGenAI } from '@google/genai';

import config from 'config';

const ai = new GoogleGenAI({ apiKey: config.OPENAI_API_KEY });

export const generateContent = async (content: string) => {
  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: content,
  });
  return response.text;
};
