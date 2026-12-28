import { withValidation } from '../common';

import { FileUploadResponseSchema } from './schema';

import type { HttpClient } from '../http';
import type { FileScope } from './types';

export { FILE_SCOPES } from './constants';
export type { FileScope } from './types';

export const createFilesApi = (http: HttpClient) => ({
  getBlob: async (uid: string): Promise<Blob> => {
    const response = await http.get(`/files/${uid}`, {
      responseType: 'blob',
    });

    return response.data as Blob;
  },
  upload: withValidation(
    FileUploadResponseSchema,
    async (scope: FileScope, file: File) => {
      const formData = new FormData();

      formData.append('file', file);

      const response = await http.post('/files', formData, {
        params: { scope },
      });

      return response.data as unknown;
    },
  ),
});
