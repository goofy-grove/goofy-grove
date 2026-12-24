import { api } from '@shared/api/axios';
import { withValidation } from '@shared/api/common';

import { FileUploadResponseSchema } from './schema';

import type { FileScope } from './types';

export const upload = withValidation(
  FileUploadResponseSchema,
  async (scope: FileScope, file: File) => {
    const formData = new FormData();

    formData.append('file', file);

    const response = await api.post('/files', formData, {
      params: { scope },
    });

    return response.data as unknown;
  },
);
