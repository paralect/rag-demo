import { z } from 'zod';

import { fileDocumentSchema } from 'schemas';

export type File = z.infer<typeof fileDocumentSchema>;
