import { useQuery } from '@tanstack/react-query';

import { api } from '@shared/api';

import { CHARACTERS_QUERY_KEY } from './constants';

export const useCharactersQuery = () =>
  useQuery({
    staleTime: Infinity,
    gcTime: Infinity,
    queryKey: [CHARACTERS_QUERY_KEY],
    queryFn: async () => {
      const response = await api.characters.getAll();

      if (response.error) {
        throw response.data;
      }

      return response.data;
    },
  });
