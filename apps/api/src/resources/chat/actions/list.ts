import { existsSync, mkdirSync } from 'node:fs';
import { readdir, stat } from 'node:fs/promises';
import { join } from 'node:path';
import process from 'node:process';

import { AppKoaContext, AppRouter } from 'types';

const UPLOAD_DIR = join(process.cwd(), 'upload');

const extractOriginalName = (fileName: string): string => {
  const uuidPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}_/i;
  if (uuidPattern.test(fileName)) {
    return fileName.replace(uuidPattern, '');
  }
  return fileName;
};

async function handler(ctx: AppKoaContext) {
  if (!existsSync(UPLOAD_DIR)) {
    mkdirSync(UPLOAD_DIR, { recursive: true });
  }

  const files = await readdir(UPLOAD_DIR);

  const result = await Promise.all(
    files.map(async (safeFileName) => {
      const filePath = join(UPLOAD_DIR, safeFileName);
      const stats = await stat(filePath);

      return {
        fileName: safeFileName,
        originalName: extractOriginalName(safeFileName),
        size: stats.size,
        uploadedAt: stats.birthtime,
        status: 'ready' as const,
      };
    }),
  );

  result.sort((a, b) => b.uploadedAt.getTime() - a.uploadedAt.getTime());

  ctx.body = result;
}

export default (router: AppRouter) => {
  router.get('/files', handler);
};
