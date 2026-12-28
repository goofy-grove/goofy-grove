import { useQueryClient } from '@tanstack/react-query';
import { useEffect } from 'react';

import { AuthContext, useAuthStore } from '@entities/auth/model';

import { api } from '@shared/api';

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const queryClient = useQueryClient();
  const user = useAuthStore((state) => state.currentUser);
  const loginUser = useAuthStore((state) => state.login);
  const logoutUser = useAuthStore((state) => state.logout);

  useEffect(
    () =>
      api.onUnauthorized(() => {
        logoutUser();
        queryClient.clear();
      }),
    [logoutUser, queryClient],
  );

  const login = async (username: string, password: string) => {
    await api.auth.authenticate(username, password);
    const currentUser = await api.users.getMe();

    if (currentUser.error) {
      throw currentUser.data;
    }

    loginUser(currentUser.data);
  };

  const getMe = async () => {
    const currentUser = await api.users.getMe();

    if (currentUser.error) {
      logoutUser();

      throw currentUser.data;
    }

    loginUser(currentUser.data);
  };

  const logout = async () => {
    try {
      await api.auth.logout();
    } finally {
      logoutUser();
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        getMe,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
