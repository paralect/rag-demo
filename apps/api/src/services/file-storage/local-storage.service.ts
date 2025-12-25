import { randomUUID } from 'node:crypto';
import { existsSync, mkdirSync } from 'node:fs';
import { copyFile, readdir, readFile, stat, unlink, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import process from 'node:process';

import { BackendFile } from 'types';

import { FileInfo, SaveParsedResult, SaveRawResult, Storage } from './storage.interface';

const RAW_DIR = join(process.cwd(), 'upload/raw');
const PARSED_DIR = join(process.cwd(), 'upload/parsed');

const ensureDirectories = () => {
  if (!existsSync(RAW_DIR)) {
    mkdirSync(RAW_DIR, { recursive: true });
  }
  if (!existsSync(PARSED_DIR)) {
    mkdirSync(PARSED_DIR, { recursive: true });
  }
};

const extractOriginalName = (fileName: string): string => {
  const uuidPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}_/i;
  if (uuidPattern.test(fileName)) {
    return fileName.replace(uuidPattern, '');
  }
  return fileName;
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

  async saveParsed(fileId: string, text: string): Promise<SaveParsedResult> {
    ensureDirectories();

    const filePath = join(PARSED_DIR, `${fileId}.txt`);
    await writeFile(filePath, text, 'utf-8');

    return {
      path: filePath,
    };
  }

  async readParsed(fileId: string): Promise<string> {
    const filePath = join(PARSED_DIR, `${fileId}.txt`);

    try {
      const content = await readFile(filePath, 'utf-8');
      return content;
    } catch (error) {
      throw new Error(`Failed to read parsed file: ${fileId}`);
    }
  }

  async delete(fileId: string): Promise<void> {
    const rawFilePath = join(RAW_DIR, fileId);
    try {
      await unlink(rawFilePath);
    } catch (error) {}

    const parsedFilePath = join(PARSED_DIR, `${fileId}.txt`);
    try {
      await unlink(parsedFilePath);
    } catch (error) {}
  }

  async listFiles(): Promise<FileInfo[]> {
    ensureDirectories();

    try {
      const files = await readdir(RAW_DIR);

      const result = await Promise.all(
        files.map(async (safeFileName) => {
          const filePath = join(RAW_DIR, safeFileName);
          const stats = await stat(filePath);

          return {
            fileName: safeFileName,
            originalName: extractOriginalName(safeFileName),
            size: stats.size,
            uploadedAt: stats.birthtime,
          };
        }),
      );

      result.sort((a, b) => b.uploadedAt.getTime() - a.uploadedAt.getTime());

      return result;
    } catch (error) {
      return [];
    }
  }
}

export default LocalStorage;
