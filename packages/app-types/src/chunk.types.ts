import { z } from 'zod';

import { chunkSchema } from 'schemas';

export type Chunk = z.infer<typeof chunkSchema>;
