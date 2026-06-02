import { useQuery } from '@tanstack/react-query';
import { fetchPokemonList } from '@/api/pokemon';

export function usePokemonList(limit = 20, offset = 0) {
  return useQuery({
    queryKey: ['pokemon-list', limit, offset],
    queryFn: () => fetchPokemonList(limit, offset),
    staleTime: 1000 * 60 * 5,
  });
}
