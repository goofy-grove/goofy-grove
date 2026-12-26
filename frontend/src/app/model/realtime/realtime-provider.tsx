import { useQueryClient } from '@tanstack/react-query';
import { useEffect, type PropsWithChildren } from 'react';

import { subscribeCharacterEvents } from '@entities/character';
import { subscribePersonaEvents } from '@entities/persona';

export const RealtimeProvider = ({ children }: PropsWithChildren) => {
  const queryClient = useQueryClient();

  useEffect(() => {
    const unsubscribes = [
      subscribePersonaEvents(queryClient),
      subscribeCharacterEvents(queryClient),
    ];

    return () => unsubscribes.forEach((unsubscribe) => unsubscribe());
  }, [queryClient]);

  return <>{children}</>;
};
