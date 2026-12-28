import { isAxiosError } from 'axios';

import { withValidation } from '../common';

import { MILLISECONDS_IN_SECOND } from './constants';
import { AuthResponseSchema, LogoutResponseSchema } from './schema';

import type { HttpClient } from '../http';
import type {
  AuthApi,
  AuthResponse,
  CreateAuthOptions,
  RetriableRequestConfig,
} from './types';

const toError = (error: unknown): Error =>
  error instanceof Error ? error : new Error('Unknown error', { cause: error });

const createAuthenticateRequest = (http: HttpClient) =>
  withValidation(
    AuthResponseSchema,
    async (username: string, password: string) => {
      const response = await http.post(
        '/auth/login',
        { password, username },
        { skipAuth: true },
      );

      return response.data as unknown;
    },
  );

const createRefreshRequest = (http: HttpClient) =>
  withValidation(AuthResponseSchema, async () => {
    const response = await http.post('/auth/refresh', {}, { skipAuth: true });

    return response.data as unknown;
  });

const createLogoutRequest = (http: HttpClient) =>
  withValidation(LogoutResponseSchema, async () => {
    const response = await http.post('/auth/logout', {}, { skipAuth: true });

    return response.data as unknown;
  });

export const createAuth = ({
  http,
  setSocketAuth,
  onUnauthorized,
}: CreateAuthOptions): AuthApi => {
  const authenticateRequest = createAuthenticateRequest(http);
  const refreshRequest = createRefreshRequest(http);
  const logoutRequest = createLogoutRequest(http);

  let token = '';
  let exp = 0;
  let refreshPromise: Promise<void> | null = null;

  const clearSession = () => {
    token = '';
    exp = 0;
    setSocketAuth(null);
  };

  const setSession = (data: AuthResponse) => {
    token = data.token;
    exp = data.exp;
    setSocketAuth(data.token);
  };

  const getToken = () => {
    if (!token || Date.now() > exp * MILLISECONDS_IN_SECOND) {
      return null;
    }

    return token;
  };

  const refresh = () => {
    if (!refreshPromise) {
      refreshPromise = (async () => {
        const result = await refreshRequest();

        if (result.error) {
          clearSession();
          onUnauthorized();
          throw result.data;
        }

        setSession(result.data);
      })().finally(() => {
        refreshPromise = null;
      });
    }

    return refreshPromise;
  };

  const authenticate = async (username: string, password: string) => {
    const result = await authenticateRequest(username, password);

    if (result.error) {
      throw result.data;
    }

    setSession(result.data);
  };

  const logout = async () => {
    try {
      await logoutRequest();
    } finally {
      clearSession();
    }
  };

  http.interceptors.request.use(async (config) => {
    if (config.skipAuth) {
      return config;
    }

    if (!getToken()) {
      await refresh();
    }

    const currentToken = getToken();

    if (currentToken) {
      config.headers.Authorization = `Bearer ${currentToken}`;
    }

    return config;
  });

  http.interceptors.response.use(
    (response) => response,
    async (error: unknown) => {
      if (!isAxiosError(error)) {
        return Promise.reject(toError(error));
      }

      const config = error.config as RetriableRequestConfig | undefined;

      if (
        error.response?.status !== 401 ||
        !config ||
        config.skipAuth ||
        config._authRetry
      ) {
        return Promise.reject(error);
      }

      config._authRetry = true;

      try {
        await refresh();
      } catch (refreshError) {
        return Promise.reject(toError(refreshError));
      }

      return http.request(config);
    },
  );

  return { authenticate, logout };
};
