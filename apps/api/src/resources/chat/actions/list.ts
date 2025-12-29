import { storage } from 'services';

import { AppKoaContext, AppRouter } from 'types';

async function handler(ctx: AppKoaContext) {
  const files = await storage.listFiles();

  ctx.body = files;
}

export default (router: AppRouter) => {
  router.get('/files', handler);
};
