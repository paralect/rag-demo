import { FILE_STATUS } from 'enums';

import { chunkService } from 'resources/chunk';

import { validateMiddleware } from 'middlewares';
import { getEmbeddings, parserService, storage } from 'services';
import { textUtil } from 'utils';

import ioEmitter from 'io-emitter';

import { uploadSchema } from 'schemas';
import { AppKoaContext, AppRouter, BackendFile } from 'types';

async function handler(ctx: AppKoaContext<{ file: BackendFile }>) {
  const { file } = ctx.validatedData;
  const { user } = ctx.state;

  const originalName = file.originalFilename ?? 'file';
  const { fileName, path: filePath } = await storage.saveRaw(file, originalName);

  await storage.createFile(fileName, originalName);

  ioEmitter.publishToUser(user._id, 'file:status', {
    fileName,
    status: FILE_STATUS.PROCESSING,
  });

  parseFileAsync(fileName, filePath, originalName, user._id).catch((error) => {
    console.error(`[Upload] Failed to parse file ${fileName}:`, error);
  });

  ctx.body = {
    fileName,
    originalName,
    size: file.size,
    mimetype: file.mimetype,
    status: FILE_STATUS.PROCESSING,
  };
}

async function parseFileAsync(fileName: string, filePath: string, originalName: string, userId: string): Promise<void> {
  try {
    const text = await parserService.parse(filePath, originalName);

    const chunks = textUtil.chunkText(text);
    await storage.saveChunks(fileName, chunks);

    const savedChunksCount = await chunkService.countDocuments({ fileId: fileName });

    if (savedChunksCount !== chunks.length) {
      const errorMessage = `Failed to save all chunks. Expected ${chunks.length}, saved ${savedChunksCount}`;
      await storage.updateFileStatus(fileName, FILE_STATUS.ERROR, errorMessage);

      ioEmitter.publishToUser(userId, 'file:status', {
        fileName,
        status: FILE_STATUS.ERROR,
        error: errorMessage,
      });
      return;
    }

    const embeddings = await getEmbeddings(chunks);

    const savedChunks = await chunkService.find({ fileId: fileName }, {}, { sort: { index: 1 } });

    await Promise.all(
      savedChunks.results.map(async (chunk, index) => {
        await chunkService.updateOne({ chunkId: chunk.chunkId }, () => ({
          embedding: embeddings[index],
        }));
      }),
    );

    await storage.updateFileStatus(fileName, FILE_STATUS.READY);

    ioEmitter.publishToUser(userId, 'file:status', {
      fileName,
      status: FILE_STATUS.READY,
    });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    await storage.updateFileStatus(fileName, FILE_STATUS.ERROR, errorMessage);

    ioEmitter.publishToUser(userId, 'file:status', {
      fileName,
      status: FILE_STATUS.ERROR,
      error: errorMessage,
    });
  }
}

export default (router: AppRouter) => {
  router.post('/upload', validateMiddleware(uploadSchema), handler);
};
