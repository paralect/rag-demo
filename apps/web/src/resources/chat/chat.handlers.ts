import { socketService } from 'services';

import queryClient from 'query-client';

import { FileInfo } from 'types';

interface FileStatusUpdate {
  fileName: string;
  status: string;
  error?: string;
}

socketService.on('file:status', (data) => {
  const update = data as FileStatusUpdate;
  const files = queryClient.getQueryData<FileInfo[]>(['chat', 'files']) || [];

  const fileIndex = files.findIndex((file) => file.fileName === update.fileName);

  if (fileIndex !== -1) {
    const updatedFiles = files.map((file) => {
      if (file.fileName === update.fileName) {
        return {
          ...file,
          status: update.status as FileInfo['status'],
        };
      }
      return file;
    });

    queryClient.setQueryData<FileInfo[]>(['chat', 'files'], updatedFiles);
  } else {
    queryClient.invalidateQueries({ queryKey: ['chat', 'files'] });
  }
});
