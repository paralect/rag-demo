import { storage } from 'services';

import { AppKoaContext, AppRouter } from 'types';

async function handler(ctx: AppKoaContext) {
  const { fileName } = ctx.params;

  const decodedFileName = decodeURIComponent(fileName);

  try {
    await storage.delete(decodedFileName);
    ctx.status = 204;
  } catch (error) {
    ctx.throw(404, 'File not found');
  }
}

export default (router: AppRouter) => {
  router.delete('/files/:fileName', handler);
};
