// Core
import { PRODUCTS_PATH } from '@config';

// Utils
import { productsResponse, rick } from './fixtures';
import { mockFetch } from './mockFetch';

// Happy path for both apis used by the app
export const mockApis = () =>
  mockFetch([
    { match: PRODUCTS_PATH, body: productsResponse },
    { match: 'rickandmortyapi.com', body: rick },
  ]);
