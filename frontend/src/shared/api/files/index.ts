import { getBlob } from './get';
import { upload } from './upload';

export { FILE_SCOPES } from './constants';
export type { FileScope } from './types';

export const files = {
  getBlob,
  upload,
};
