import { KnownApiRequestError } from '@goofy-grove/api';

import { API_ERROR_FALLBACK_KEY, API_ERROR_MESSAGE_KEYS } from './constants';

import type { TFunction } from 'i18next';

export { API_ERROR_FALLBACK_KEY, API_ERROR_MESSAGE_KEYS } from './constants';

const formatBytes = (bytes: number): string => {
  const mb = bytes / (1024 * 1024);

  if (mb >= 1) {
    const rounded = Number.isInteger(mb) ? mb.toString() : mb.toFixed(1);

    return `${rounded} MB`;
  }

  const kb = bytes / 1024;

  if (kb >= 1) {
    const rounded = Number.isInteger(kb) ? kb.toString() : kb.toFixed(1);

    return `${rounded} KB`;
  }

  return `${bytes} B`;
};

export const getApiErrorMessage = (error: unknown, t: TFunction): string => {
  if (!(error instanceof KnownApiRequestError)) {
    return t(API_ERROR_FALLBACK_KEY);
  }

  const data = error.data;
  const messageKey = API_ERROR_MESSAGE_KEYS[data.code];

  if (data.code === 'file_invalid_size') {
    return t(messageKey, {
      maxSize: formatBytes(data.params.max_size),
    });
  }

  return t(messageKey);
};
