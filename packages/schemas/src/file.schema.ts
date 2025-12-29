import { FILE_STATUS } from 'enums';
import { z } from 'zod';

import dbSchema from './db.schema';

export const fileDocumentSchema = dbSchema.extend({
  _id: z.string().min(1, 'File ID is required'),
  originalName: z.string().min(1, 'Original name is required'),
  status: z.nativeEnum(FILE_STATUS),
  error: z.string().optional(),
  uploadedAt: z.date(),
});
