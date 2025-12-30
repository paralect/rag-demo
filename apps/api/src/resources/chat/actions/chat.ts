import { validateMiddleware } from 'middlewares';
import { chatService, getEmbedding, vectorSearch } from 'services';

import { chatSchema } from 'schemas';
import { AppKoaContext, AppRouter } from 'types';

async function handler(
  ctx: AppKoaContext<{
    content: string;
    selectedFileIds?: string[];
  }>,
) {
  const { content, selectedFileIds } = ctx.validatedData;

  const queryEmbedding = await getEmbedding(content);

  let relevantChunks: string[] = [];
  if (selectedFileIds && selectedFileIds.length > 0) {
    const searchResults = await vectorSearch(queryEmbedding, selectedFileIds, 10);
    relevantChunks = searchResults.map((result) => result.text);
  }

  const response = await chatService.generateContent(content, relevantChunks);

  ctx.body = response;
}

export default (router: AppRouter) => {
  router.post('/', validateMiddleware(chatSchema), handler);
};
