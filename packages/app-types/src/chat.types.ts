import { z } from 'zod';

import { chatSchema } from 'schemas';

export type ChatParams = z.infer<typeof chatSchema>;
