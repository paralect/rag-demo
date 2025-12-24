import { MessageType } from '.';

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
