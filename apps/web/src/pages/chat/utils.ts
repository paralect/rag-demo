import { MessageType } from './types';

export const formatFileSize = (bytes: number): string => {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${Math.round((bytes / k ** i) * 100) / 100} ${sizes[i]}`;
};

export const getFormattedPrompt = (messages: MessageType[], lastUserMessage: string) => {
  const formattedHistory = messages
    .slice(-6)
    .map((m) => (m.role === 'user' ? `User: ${m.text}` : `Assistant: ${m.text}`))
    .join('\n');

  const prompt = `
    You are a helpful assistant.

    Conversation:
    ${formattedHistory}

    User: ${lastUserMessage}
    `;

  return prompt;
};
