// Product data is hosted on AWS S3. Can be pointed to another host
// with EXPO_PUBLIC_API_URL (the folder that has products.json, without a trailing slash).
const DEFAULT_API_URL = 'https://swapconnect-assets.s3.eu-central-1.amazonaws.com';

export const API_URL = process.env.EXPO_PUBLIC_API_URL?.replace(/\/+$/, '') || DEFAULT_API_URL;

export const PRODUCTS_PATH = 'products.json';

export const RICK_AND_MORTY_URL = 'https://rickandmortyapi.com/api';

// how long a request can take before we give up (ms)
export const REQUEST_TIMEOUT = 10000;

export const DEFAULT_PRODUCT_ID = 'tiger-medium-red';
