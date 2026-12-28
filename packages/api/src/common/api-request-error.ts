import type { KnownApiErrorData, RawApiErrorData } from './validation/types';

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
