import { validateMiddleware } from 'middlewares';
import { storage } from 'services';

import { uploadSchema } from 'schemas';
import { AppKoaContext, AppRouter, BackendFile } from 'types';

async function handler(ctx: AppKoaContext<{ file: BackendFile }>) {
  const { file } = ctx.validatedData;

  const originalName = file.originalFilename ?? 'file';
  const { fileName } = await storage.saveRaw(file, originalName);

  ctx.body = {
    fileName,
    originalName,
    size: file.size,
    mimetype: file.mimetype,
  };
}

export default (router: AppRouter) => {
  router.post('/upload', validateMiddleware(uploadSchema), handler);
};
