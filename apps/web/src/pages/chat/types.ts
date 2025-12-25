export enum ROLE {
  ASSISTANT = 'assistant',
  USER = 'user',
}

export interface MessageType {
  role: ROLE;
  text: string;
}
