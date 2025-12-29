import { FILE_STATUS } from 'types';

export const FILE_STATUS_COLORS: Record<FILE_STATUS, string> = {
  [FILE_STATUS.READY]: 'green',
  [FILE_STATUS.PROCESSING]: 'yellow',
  [FILE_STATUS.ERROR]: 'red',
};
