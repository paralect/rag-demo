import { z } from 'zod';

import { ONE_MB_IN_BYTES } from 'app-constants';

import { fileSchema } from './common.schema';

export const chatSchema = z.object({
  content: z.string().min(1, 'Content is required').max(10000, 'Content must be less than 10000 characters.'),
  selectedFileIds: z.array(z.string()).optional(),
  recentMessages: z
    .array(
      z.object({
        role: z.enum(['user', 'assistant']),
        text: z.string(),
      }),
    )
    .optional(),
});

const CHAT_FILE_ACCEPTED_TYPES = [
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
];

export const uploadSchema = z.object({
  file: fileSchema(10 * ONE_MB_IN_BYTES, CHAT_FILE_ACCEPTED_TYPES),
});
