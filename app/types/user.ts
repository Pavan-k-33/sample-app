export type CharacterStatus = 'Alive' | 'Dead' | 'unknown';

interface LocationRef {
  name: string;
  url: string;
}

// Shape of /character/:id from the Rick and Morty API
export interface Character {
  id: number;
  name: string;
  status: CharacterStatus;
  species: string;
  type: string;
  gender: string;
  origin: LocationRef;
  location: LocationRef;
  image: string;
  episode: string[];
  url: string;
  created: string;
}
