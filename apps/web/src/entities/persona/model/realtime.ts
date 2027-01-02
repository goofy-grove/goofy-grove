import { subscribeServerEvent } from '@shared/api';
import type { Persona } from '@shared/api';

import { PERSONAS_QUERY_KEY } from './constants';

import type { QueryClient } from '@tanstack/react-query';

export const applyPersonaCreated = (
  queryClient: QueryClient,
  persona: Persona,
) =>
  queryClient.setQueryData<Persona[]>([PERSONAS_QUERY_KEY], (old) => {
    if (!old) {
      return old;
    }

    const exists = old.some((item) => item.uid === persona.uid);

    return exists
      ? old.map((item) => (item.uid === persona.uid ? persona : item))
      : [...old, persona];
  });

export const applyPersonaUpdated = (
  queryClient: QueryClient,
  persona: Persona,
) =>
  queryClient.setQueryData<Persona[]>([PERSONAS_QUERY_KEY], (old) =>
    old?.map((item) => (item.uid === persona.uid ? persona : item)),
  );

export const applyPersonaDeleted = (queryClient: QueryClient, uid: string) =>
  queryClient.setQueryData<Persona[]>([PERSONAS_QUERY_KEY], (old) =>
    old?.filter((item) => item.uid !== uid),
  );

export const subscribePersonaEvents = (queryClient: QueryClient) => {
  const unsubscribes = [
    subscribeServerEvent('persona:created', (persona) =>
      applyPersonaCreated(queryClient, persona),
    ),
    subscribeServerEvent('persona:updated', (persona) =>
      applyPersonaUpdated(queryClient, persona),
    ),
    subscribeServerEvent('persona:deleted', ({ uid }) =>
      applyPersonaDeleted(queryClient, uid),
    ),
  ];

  return () => unsubscribes.forEach((unsubscribe) => unsubscribe());
};
