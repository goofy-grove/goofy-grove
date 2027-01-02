import { subscribeServerEvent } from '@shared/api';
import type { Character } from '@shared/api';

import { CHARACTERS_QUERY_KEY } from './constants';

import type { QueryClient } from '@tanstack/react-query';

export const applyCharacterCreated = (
  queryClient: QueryClient,
  character: Character,
) =>
  queryClient.setQueryData<Character[]>([CHARACTERS_QUERY_KEY], (old) => {
    if (!old) {
      return old;
    }

    const exists = old.some((item) => item.uid === character.uid);

    return exists
      ? old.map((item) => (item.uid === character.uid ? character : item))
      : [...old, character];
  });

export const applyCharacterUpdated = (
  queryClient: QueryClient,
  character: Character,
) =>
  queryClient.setQueryData<Character[]>([CHARACTERS_QUERY_KEY], (old) =>
    old?.map((item) => (item.uid === character.uid ? character : item)),
  );

export const applyCharacterDeleted = (queryClient: QueryClient, uid: string) =>
  queryClient.setQueryData<Character[]>([CHARACTERS_QUERY_KEY], (old) =>
    old?.filter((item) => item.uid !== uid),
  );

export const subscribeCharacterEvents = (queryClient: QueryClient) => {
  const unsubscribes = [
    subscribeServerEvent('character:created', (character) =>
      applyCharacterCreated(queryClient, character),
    ),
    subscribeServerEvent('character:updated', (character) =>
      applyCharacterUpdated(queryClient, character),
    ),
    subscribeServerEvent('character:deleted', ({ uid }) =>
      applyCharacterDeleted(queryClient, uid),
    ),
  ];

  return () => unsubscribes.forEach((unsubscribe) => unsubscribe());
};
