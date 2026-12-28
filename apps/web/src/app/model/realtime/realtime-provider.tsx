import { useQueryClient } from '@tanstack/react-query';
import { useEffect, useRef, type PropsWithChildren } from 'react';

import { subscribeAuthEvents, useAuth } from '@entities/auth';
import { subscribeCharacterEvents } from '@entities/character';
import { subscribePersonaEvents } from '@entities/persona';

import { socket, subscribeSocketConnect } from '@shared/api';

export const RealtimeProvider = ({ children }: PropsWithChildren) => {
  const queryClient = useQueryClient();
  const { user } = useAuth();
  const userId = user?.uid;
  const previousUserId = useRef(userId);
  const hasConnected = useRef(false);

  useEffect(() => {
    const unsubscribes = [
      subscribeAuthEvents(),
      subscribePersonaEvents(queryClient),
      subscribeCharacterEvents(queryClient),
    ];

    return () => unsubscribes.forEach((unsubscribe) => unsubscribe());
  }, [queryClient]);

  useEffect(() => {
    if (previousUserId.current && previousUserId.current !== userId) {
      queryClient.clear();
    }

    previousUserId.current = userId;
  }, [queryClient, userId]);

  useEffect(() => {
    if (socket.connected) {
      hasConnected.current = true;
    }

    return subscribeSocketConnect(() => {
      if (hasConnected.current) {
        void queryClient.invalidateQueries({ refetchType: 'active' });
      }

      hasConnected.current = true;
    });
  }, [queryClient]);

  return <>{children}</>;
};
