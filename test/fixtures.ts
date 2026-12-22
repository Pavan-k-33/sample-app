// Same file that is published to the remote url, so tests run against real data
import data from '../api/products.json';

// Types
import { Character } from '@app-types/user';
import { Product } from '@app-types/product';

export const productsResponse = data as { products: Product[] };
export const products = productsResponse.products;

export const getProduct = (id: string) => {
  const product = products.find((p) => p.id === id);
  if (!product) throw new Error(`No fixture for product ${id}`);
  return product;
};

export const rick: Character = {
  id: 1,
  name: 'Rick Sanchez',
  status: 'Alive',
  species: 'Human',
  type: '',
  gender: 'Male',
  origin: { name: 'Earth (C-137)', url: '' },
  location: { name: 'Citadel of Ricks', url: '' },
  image: 'https://rickandmortyapi.com/api/character/avatar/1.jpeg',
  episode: ['https://rickandmortyapi.com/api/episode/1'],
  url: 'https://rickandmortyapi.com/api/character/1',
  created: '2017-11-04T18:48:46.250Z',
};
