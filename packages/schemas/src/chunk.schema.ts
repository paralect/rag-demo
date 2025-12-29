import { z } from 'zod';

import dbSchema from './db.schema';

export const chunkSchema = dbSchema.extend({
  chunkId: z.string().min(1, 'Chunk ID is required'),
  fileId: z.string().min(1, 'File ID is required'),
  text: z.string().min(1, 'Text is required'),
  index: z.number().int().min(0, 'Index must be non-negative'),
  embedding: z.array(z.number()).optional(),
});
