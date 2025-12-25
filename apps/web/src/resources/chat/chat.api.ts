import { useMutation, useQuery, UseQueryOptions } from '@tanstack/react-query';

import { apiService } from 'services';

import queryClient from 'query-client';

import { ApiError, ChatParams, FileInfo, UploadedFile } from 'types';

export const useGenerateContent = <T = ChatParams>() =>
  useMutation<string, ApiError, T>({
    mutationFn: (data: T) => apiService.post('/chat', data),
  });

export const useUploadFile = () =>
  useMutation<UploadedFile, ApiError, File>({
    mutationFn: (file: File) => {
      const formData = new FormData();
      formData.append('file', file);

      return apiService.post('/chat/upload', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      }) as Promise<UploadedFile>;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['chat', 'files'] });
    },
  });

export const useListFiles = (options: Partial<UseQueryOptions<FileInfo[], ApiError>> = {}) =>
  useQuery<FileInfo[], ApiError>({
    queryKey: ['chat', 'files'],
    queryFn: () => apiService.get('/chat/files') as Promise<FileInfo[]>,
    ...options,
  });

export const useDeleteFile = () =>
  useMutation<void, ApiError, string>({
    mutationFn: (fileName: string) => apiService.delete(`/chat/files/${encodeURIComponent(fileName)}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['chat', 'files'] });
    },
  });
