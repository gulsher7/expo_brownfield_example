import type { Character } from '../types/character';

const API_BASE_URL = 'https://thesimpsonsapi.com/api';

export async function fetchCharacters(): Promise<Character[]> {
  const response = await fetch(`${API_BASE_URL}/characters`);
  if (!response.ok) {
    throw new Error(`Failed with status ${response.status}`);
  }

  const data: unknown = await response.json();

  if (Array.isArray(data)) {
    return data as Character[];
  }
  if (isRecord(data) && Array.isArray(data.results)) {
    return data.results as Character[];
  }
  if (isRecord(data) && Array.isArray(data.data)) {
    return data.data as Character[];
  }

  return [];
}

export async function fetchCharacterById(id: string): Promise<Character> {
  const response = await fetch(`${API_BASE_URL}/characters/${id}`);
  if (!response.ok) {
    throw new Error(`Failed with status ${response.status}`);
  }

  const data: unknown = await response.json();
  if (isRecord(data)) {
    return data as Character;
  }

  throw new Error('Unexpected response format');
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}
