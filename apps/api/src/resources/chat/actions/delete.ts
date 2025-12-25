import { unlink } from 'node:fs/promises';
import { join } from 'node:path';
import process from 'node:process';

import { AppKoaContext, AppRouter } from 'types';

const UPLOAD_DIR = join(process.cwd(), 'upload');

async function handler(ctx: AppKoaContext) {
  const { fileName } = ctx.params;

  const decodedFileName = decodeURIComponent(fileName);
  const filePath = join(UPLOAD_DIR, decodedFileName);

  try {
    await unlink(filePath);
    ctx.status = 204;
  } catch (error) {
    ctx.throw(404, 'File not found');
  }
}

export default (router: AppRouter) => {
  router.delete('/files/:fileName', handler);
};
