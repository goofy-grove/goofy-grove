import { useQuery } from '@tanstack/react-query';

import { api, subscribeServerEvent } from '@shared/api';
import type { Character } from '@shared/api';
import { queryClient } from '@shared/lib';

import { CHARACTERS_QUERY_KEY } from './constants';

export const useCharactersQuery = () =>
  useQuery({
    queryKey: [CHARACTERS_QUERY_KEY],
    queryFn: async () => {
      const response = await api.characters.getAll();

      if (response.error) {
        throw response.data;
      }

      return response.data;
    },
  });

subscribeServerEvent('character:created', (character) => {
  queryClient.setQueryData<Character[]>([CHARACTERS_QUERY_KEY], (old) =>
    old ? [...old, character] : [character],
  );
});

subscribeServerEvent('character:updated', (character) => {
  queryClient.setQueryData<Character[]>(
    [CHARACTERS_QUERY_KEY],
    (old) =>
      old?.map((item) => (item.uid !== character.uid ? item : character)) || [],
  );
});

subscribeServerEvent('character:deleted', (payload) => {
  queryClient.setQueryData<Character[]>(
    [CHARACTERS_QUERY_KEY],
    (old) => old?.filter((item) => item.uid !== payload.uid) || [],
  );
});
