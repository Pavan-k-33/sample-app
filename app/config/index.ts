// Product data is hosted on GitHub (raw file). Can be pointed to another host
// (S3 bucket etc.) with EXPO_PUBLIC_API_URL, without a trailing slash.
const DEFAULT_API_URL = 'https://raw.githubusercontent.com/Pavan-k-33/sample-data/main';

export const API_URL = process.env.EXPO_PUBLIC_API_URL?.replace(/\/+$/, '') || DEFAULT_API_URL;

export const PRODUCTS_PATH = 'product.json';

export const RICK_AND_MORTY_URL = 'https://rickandmortyapi.com/api';

// how long a request can take before we give up (ms)
export const REQUEST_TIMEOUT = 10000;

export const DEFAULT_PRODUCT_ID = 'tiger-medium-red';
