import db from 'db';

import { DATABASE_DOCUMENTS } from 'app-constants';
import { fileDocumentSchema } from 'schemas';
import { File } from 'types';

const service = db.createService<File>(DATABASE_DOCUMENTS.FILES, {
  schemaValidator: (obj) => fileDocumentSchema.parseAsync(obj),
});

service.createIndex({ _id: 1 }, { unique: true });
service.createIndex({ uploadedAt: -1 });

export default service;
