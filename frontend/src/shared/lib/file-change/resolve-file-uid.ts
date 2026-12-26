import { api, type FileScope } from '@shared/api';

import type { FileChange } from './types';

export const resolveFileUid = async (
  scope: FileScope,
  fileChange: FileChange,
): Promise<string | null | undefined> => {
  if (fileChange.type === 'keep') {
    return undefined;
  }

  if (fileChange.type === 'remove') {
    return null;
  }

  const response = await api.files.upload(scope, fileChange.file);

  if (response.error) {
    throw response.data;
  }

  return response.data.uid;
};
