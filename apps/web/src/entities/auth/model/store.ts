import { create } from 'zustand';

import type { AuthStore } from './types';

export const useAuthStore = create<AuthStore>((set) => ({
  currentUser: null,

  login: (user) => set({ currentUser: user }),
  updateUser: (user) =>
    set((state) =>
      state.currentUser?.uid === user.uid ? { currentUser: user } : state,
    ),
  logout: () => set({ currentUser: null }),
}));
