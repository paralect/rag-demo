import { FILE_STATUS } from 'enums';

import { BackendFile } from 'types';

export interface SaveRawResult {
  path: string;
  fileName: string;
}

export interface SaveChunksResult {
  chunkIds: string[];
}

export interface FileInfo {
  fileName: string;
  originalName: string;
  size: number;
  uploadedAt: Date;
  status: FILE_STATUS;
}

export interface Storage {
  saveRaw: (file: BackendFile, originalName: string) => Promise<SaveRawResult>;
  createFile: (fileId: string, originalName: string) => Promise<void>;
  saveChunks: (fileId: string, chunks: string[]) => Promise<SaveChunksResult>;
  getChunks: (fileId: string) => Promise<string[]>;
  delete: (fileId: string) => Promise<void>;
  listFiles: () => Promise<FileInfo[]>;
  updateFileStatus: (fileId: string, status: FILE_STATUS, error?: string) => Promise<void>;
  getFileStatus: (fileId: string) => Promise<FILE_STATUS | null>;
}
