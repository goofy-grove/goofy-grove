import { useQuery } from '@tanstack/react-query';

import { api } from '@shared/api';

import { PERSONAS_QUERY_KEY } from './constants';

export const usePersonasQuery = () =>
  useQuery({
    staleTime: Infinity,
    gcTime: Infinity,
    queryKey: [PERSONAS_QUERY_KEY],
    queryFn: async () => {
      const response = await api.personas.getAll();

      if (response.error) {
        throw response.data;
      }

      return response.data;
    },
  });
