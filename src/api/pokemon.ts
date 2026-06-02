import type { Pokemon, PokemonListResponse } from '@/types/pokemon';

const BASE_URL = 'https://pokeapi.co/api/v2';

async function fetchJSON<T>(url: string): Promise<T> {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status}: ${url}`);
  return res.json() as Promise<T>;
}

export function fetchPokemonList(limit = 20, offset = 0): Promise<PokemonListResponse> {
  return fetchJSON(`${BASE_URL}/pokemon?limit=${limit}&offset=${offset}`);
}

export function fetchPokemon(nameOrId: string | number): Promise<Pokemon> {
  return fetchJSON(`${BASE_URL}/pokemon/${nameOrId}`);
}
