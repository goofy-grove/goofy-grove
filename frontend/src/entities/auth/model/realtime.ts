import { subscribeServerEvent } from '@shared/api';

import { useAuthStore } from './store';

export const subscribeAuthEvents = () =>
  subscribeServerEvent('user:updated', (user) =>
    useAuthStore.getState().updateUser(user),
  );
