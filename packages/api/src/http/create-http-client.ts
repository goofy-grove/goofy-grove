import axios from 'axios';

import type { CreateHttpClientConfig, HttpClient } from './types';

export const createHttpClient = ({
  baseURL,
  getSocketId,
}: CreateHttpClientConfig): HttpClient => {
  const http = axios.create({
    baseURL,
    withCredentials: true,
  });

  http.interceptors.request.use((config) => {
    const socketId = getSocketId();

    if (socketId) {
      config.headers['x-socket-id'] = socketId;
    }

    return config;
  });

  return http;
};
