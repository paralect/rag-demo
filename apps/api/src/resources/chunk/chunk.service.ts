import db from 'db';

import { DATABASE_DOCUMENTS } from 'app-constants';
import { chunkSchema } from 'schemas';
import { Chunk } from 'types';

const service = db.createService<Chunk>(DATABASE_DOCUMENTS.CHUNKS, {
  schemaValidator: (obj) => chunkSchema.parseAsync(obj),
});

service.createIndex({ fileId: 1, index: 1 });
service.createIndex({ chunkId: 1 }, { unique: true });

export default service;
