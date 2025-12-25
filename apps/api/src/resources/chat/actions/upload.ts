import { randomUUID } from 'node:crypto';
import { existsSync, mkdirSync } from 'node:fs';
import { copyFile } from 'node:fs/promises';
import { join } from 'node:path';
import process from 'node:process';

import { validateMiddleware } from 'middlewares';

import { uploadSchema } from 'schemas';
import { AppKoaContext, AppRouter, BackendFile } from 'types';

const UPLOAD_DIR = join(process.cwd(), 'upload');

if (!existsSync(UPLOAD_DIR)) {
  mkdirSync(UPLOAD_DIR, { recursive: true });
}

async function handler(ctx: AppKoaContext<{ file: BackendFile }>) {
  const { file } = ctx.validatedData;

  const originalName = file.originalFilename ?? 'file';
  const safeFileName = `${randomUUID()}_${originalName}`;
  const filePath = join(UPLOAD_DIR, safeFileName);

  await copyFile(file.filepath as string, filePath);

  ctx.body = {
    fileName: safeFileName,
    originalName,
    size: file.size,
    mimetype: file.mimetype,
  };
}

export default (router: AppRouter) => {
  router.post('/upload', validateMiddleware(uploadSchema), handler);
};
