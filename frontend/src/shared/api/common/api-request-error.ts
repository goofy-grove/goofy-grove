import type { KnownApiErrorData, RawApiErrorData } from './validation/types';
import type { TFunction } from 'i18next';

export class KnownApiRequestError extends Error {
  readonly data: KnownApiErrorData;

  constructor(data: KnownApiErrorData) {
    super(data.code);
    this.name = 'KnownApiRequestError';
    this.data = data;
  }
}

export class UnknownApiRequestError extends Error {
  readonly data: RawApiErrorData;

  constructor(data: RawApiErrorData) {
    super(data.code);
    this.name = 'UnknownApiRequestError';
    this.data = data;
  }
}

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
  if (error instanceof UnknownApiRequestError) {
    return t('common.errors.save_failed');
  }

  if (!(error instanceof KnownApiRequestError)) {
    return t('common.errors.save_failed');
  }

  const data = error.data;

  switch (data.code) {
    case 'file_invalid_size':
      return t('common.errors.file_too_large', {
        maxSize: formatBytes(data.params.max_size),
      });
    case 'file_invalid_content_type':
      return t('common.errors.file_invalid_type');
    default:
      return t('common.errors.save_failed');
  }
};
