import type { HttpClient } from '../http';
import type { AuthResponseSchema } from './schema';
import type { InternalAxiosRequestConfig } from 'axios';
import type { z } from 'zod';

declare module 'axios' {
  export interface AxiosRequestConfig {
    skipAuth?: boolean;
  }
}

export type AuthResponse = z.infer<typeof AuthResponseSchema>;

export interface AuthApi {
  authenticate: (username: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
}

export interface CreateAuthOptions {
  http: HttpClient;
  setSocketAuth: (token: string | null) => void;
  onUnauthorized: () => void;
}

export type RetriableRequestConfig = InternalAxiosRequestConfig & {
  _authRetry?: boolean;
};
