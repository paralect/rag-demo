import { FILE_STATUS } from 'enums';
import { randomUUID } from 'node:crypto';
import { existsSync, mkdirSync } from 'node:fs';
import { copyFile, stat, unlink } from 'node:fs/promises';
import { join } from 'node:path';
import process from 'node:process';

import { chunkService } from 'resources/chunk';
import { fileService } from 'resources/file';

import { BackendFile } from 'types';

import { FileInfo, SaveChunksResult, SaveRawResult, Storage } from './storage.interface';

const RAW_DIR = join(process.cwd(), 'upload/raw');

const ensureDirectories = () => {
  if (!existsSync(RAW_DIR)) {
    mkdirSync(RAW_DIR, { recursive: true });
  }
};

class LocalStorage implements Storage {
  constructor() {
    ensureDirectories();
  }

  async saveRaw(file: BackendFile, originalName: string): Promise<SaveRawResult> {
    ensureDirectories();

    const fileName = `${randomUUID()}_${originalName}`;
    const filePath = join(RAW_DIR, fileName);

    await copyFile(file.filepath as string, filePath);

    return {
      path: filePath,
      fileName,
    };
  }

  async createFile(fileId: string, originalName: string): Promise<void> {
    await fileService.insertOne({
      _id: fileId,
      originalName,
      status: FILE_STATUS.PROCESSING,
      uploadedAt: new Date(),
    });
  }

  async saveChunks(fileId: string, chunks: string[]): Promise<SaveChunksResult> {
    const chunkIds: string[] = [];

    await Promise.all(
      chunks.map(async (text, index) => {
        const chunkId = randomUUID();
        chunkIds.push(chunkId);

        await chunkService.insertOne({
          chunkId,
          fileId,
          text,
          index,
        });
      }),
    );

    return {
      chunkIds,
    };
  }

  async getChunks(fileId: string): Promise<string[]> {
    const result = await chunkService.find({ fileId }, {}, { sort: { index: 1 } });
    return result.results.map((chunk) => chunk.text);
  }

  async delete(fileId: string): Promise<void> {
    const rawFilePath = join(RAW_DIR, fileId);
    try {
      await unlink(rawFilePath);
    } catch (error) {}

    await chunkService.deleteSoft({ fileId });

    await fileService.deleteSoft({ _id: fileId as unknown as never });
  }

  async listFiles(): Promise<FileInfo[]> {
    ensureDirectories();

    try {
      const filesResult = await fileService.find({}, {}, { sort: { uploadedAt: -1 } });
      const files = filesResult.results as Array<{
        _id: string;
        originalName: string;
        uploadedAt: Date;
        status: FILE_STATUS;
      }>;

      const result = await Promise.all(
        files.map(async (file) => {
          const filePath = join(RAW_DIR, file._id);
          let size = 0;

          try {
            const stats = await stat(filePath);
            size = stats.size;
          } catch (error) {
            // File might not exist in filesystem
          }

          return {
            fileName: file._id,
            originalName: file.originalName,
            size,
            uploadedAt: file.uploadedAt,
            status: file.status,
          };
        }),
      );

      return result;
    } catch (error) {
      return [];
    }
  }

  async updateFileStatus(fileId: string, status: FILE_STATUS, error?: string): Promise<void> {
    const updateData: Partial<{ status: FILE_STATUS; error?: string }> = { status };
    if (error) {
      updateData.error = error;
    }

    await fileService.updateOne({ _id: fileId as unknown as never }, () => updateData);
  }

  async getFileStatus(fileId: string): Promise<FILE_STATUS | null> {
    const file = await fileService.findOne({ _id: fileId as unknown as never });
    return (file as { status: FILE_STATUS } | null)?.status || null;
  }
}

export default LocalStorage;
