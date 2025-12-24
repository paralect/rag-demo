import { validateMiddleware } from 'middlewares';
import { chatService } from 'services';

import { chatSchema } from 'schemas';
import { AppKoaContext, AppRouter } from 'types';

async function handler(ctx: AppKoaContext<{ content: string }>) {
  const { content } = ctx.validatedData;

  const response = await chatService.generateContent(content);

  ctx.body = response;
}

export default (router: AppRouter) => {
  router.post('/chat', validateMiddleware(chatSchema), handler);
};
