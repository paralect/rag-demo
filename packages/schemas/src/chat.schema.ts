import { z } from 'zod';

export const chatSchema = z.object({
  content: z.string().min(1, 'Content is required').max(10000, 'Content must be less than 10000 characters.'),
});

