import { GoogleGenAI } from '@google/genai';

import config from 'config';

const ai = new GoogleGenAI({ apiKey: config.GEMINI_API_KEY });

const BATCH_SIZE = 15;

export const getEmbeddings = async (texts: string[]): Promise<number[][]> => {
  const embeddings: number[][] = [];

  for (let i = 0; i < texts.length; i += BATCH_SIZE) {
    const batch = texts.slice(i, i + BATCH_SIZE);

    try {
      const response = await ai.models.embedContent({
        model: 'gemini-embedding-001',
        contents: batch,
      });

      response.embeddings?.forEach((embedding) => {
        embeddings.push(embedding.values || []);
      });
    } catch (error) {
      throw new Error(
        `Failed to get embeddings for batch: ${error instanceof Error ? error.message : 'Unknown error'}`,
      );
    }
  }

  return embeddings;
};

export const getEmbedding = async (text: string): Promise<number[]> => {
  const embeddings = await getEmbeddings([text]);
  return embeddings[0] || [];
};
