import { useQuery } from '@tanstack/react-query';

import { api, subscribeServerEvent } from '@shared/api';
import type { Persona } from '@shared/api';
import { queryClient } from '@shared/lib';

import { PERSONAS_QUERY_KEY } from './constants';

export const usePersonasQuery = () =>
  useQuery({
    queryKey: [PERSONAS_QUERY_KEY],
    queryFn: async () => {
      const response = await api.personas.getAll();

      if (response.error) {
        throw response.data;
      }

      return response.data;
    },
  });

subscribeServerEvent('persona:created', (persona) => {
  queryClient.setQueryData<Persona[]>([PERSONAS_QUERY_KEY], (old) =>
    old ? [...old, persona] : [persona],
  );
});

subscribeServerEvent('persona:updated', (persona) => {
  queryClient.setQueryData<Persona[]>(
    [PERSONAS_QUERY_KEY],
    (old) =>
      old?.map((item) => (item.uid !== persona.uid ? item : persona)) || [],
  );
});

subscribeServerEvent('persona:deleted', (payload) => {
  queryClient.setQueryData<Persona[]>(
    [PERSONAS_QUERY_KEY],
    (old) => old?.filter((item) => item.uid !== payload.uid) || [],
  );
});
