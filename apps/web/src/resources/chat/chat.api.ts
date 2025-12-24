import { useMutation } from '@tanstack/react-query';

import { apiService } from 'services';

import { ApiError, ChatParams } from 'types';

export const useGenerateContent = <T = ChatParams>() =>
  useMutation<string, ApiError, T>({
    mutationFn: (data: T) => apiService.post('/chat', data),
  });
