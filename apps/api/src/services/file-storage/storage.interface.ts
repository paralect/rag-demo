import { FILE_STATUS } from 'enums';

import { BackendFile } from 'types';

export interface SaveRawResult {
  path: string;
  fileName: string;
}

export interface SaveParsedResult {
  path: string;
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
  saveParsed: (fileId: string, text: string) => Promise<SaveParsedResult>;
  readParsed: (fileId: string) => Promise<string>;
  delete: (fileId: string) => Promise<void>;
  listFiles: () => Promise<FileInfo[]>;
  updateFileStatus: (fileId: string, status: FILE_STATUS) => Promise<void>;
  getFileStatus: (fileId: string) => Promise<FILE_STATUS | null>;
}
