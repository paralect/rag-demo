import LocalStorage from './local-storage.service';
import { Storage } from './storage.interface';

// Export the interface for future implementations
export type { FileInfo, SaveChunksResult, SaveRawResult, Storage } from './storage.interface';

// To switch to DigitalOceanStorage in the future, simply:
// 1. Create digital-ocean-storage.service.ts implementing Storage interface
// 2. Replace the line below with: export const storage: Storage = new DigitalOceanStorage();
export const storage: Storage = new LocalStorage();
