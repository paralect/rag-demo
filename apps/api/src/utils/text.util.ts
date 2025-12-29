export const chunkText = (text: string): string[] => {
  const paragraphs = text.split('\n\n').filter((p) => p.trim().length > 0);
  const chunks: string[] = [];

  if (paragraphs.length === 0) return [];

  let current = paragraphs[0];

  for (let i = 1; i < paragraphs.length; i++) {
    const p = paragraphs[i];
    const newChunk = `${current}\n\n${p}`;

    if (newChunk.length > 2000) {
      chunks.push(current);
      current = p;
    } else {
      current = newChunk;
    }
  }

  if (current) chunks.push(current);
  return chunks;
};
