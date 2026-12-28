import type { AxiosInstance } from 'axios';

export type HttpClient = AxiosInstance;

export interface CreateHttpClientConfig {
  baseURL: string;
  getSocketId: () => string | undefined;
}
