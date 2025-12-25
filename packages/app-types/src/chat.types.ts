import { z } from 'zod';

import { chatSchema } from 'schemas';
import { FILE_STATUS } from 'enums';

export type ChatParams = z.infer<typeof chatSchema>;

export interface UploadedFile {
  fileName: string;
  originalName: string | null;
  size: number;
  mimetype: string | null;
}

export interface FileInfo {
  fileName: string;
  originalName: string;
  size: number;
  uploadedAt: Date;
  status: FILE_STATUS;
}
