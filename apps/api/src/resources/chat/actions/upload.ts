import { FILE_STATUS } from 'enums';

import { validateMiddleware } from 'middlewares';
import { parserService, storage } from 'services';

import ioEmitter from 'io-emitter';

import { uploadSchema } from 'schemas';
import { AppKoaContext, AppRouter, BackendFile } from 'types';

async function handler(ctx: AppKoaContext<{ file: BackendFile }>) {
  const { file } = ctx.validatedData;
  const { user } = ctx.state;

  const originalName = file.originalFilename ?? 'file';
  const { fileName, path: filePath } = await storage.saveRaw(file, originalName);

  await storage.updateFileStatus(fileName, FILE_STATUS.PROCESSING);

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

    await storage.saveParsed(fileName, text);

    await storage.updateFileStatus(fileName, FILE_STATUS.READY);

    ioEmitter.publishToUser(userId, 'file:status', {
      fileName,
      status: FILE_STATUS.READY,
    });
  } catch (error) {
    await storage.updateFileStatus(fileName, FILE_STATUS.ERROR);

    ioEmitter.publishToUser(userId, 'file:status', {
      fileName,
      status: FILE_STATUS.ERROR,
      error: error instanceof Error ? error.message : 'Unknown error',
    });
  }
}

export default (router: AppRouter) => {
  router.post('/upload', validateMiddleware(uploadSchema), handler);
};
