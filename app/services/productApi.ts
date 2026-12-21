import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

// Core
import { API_URL, PRODUCTS_PATH } from '@config';

// Types
import { Product } from '@app-types/product';

export const productApi = createApi({
  reducerPath: 'productApi',
  baseQuery: fetchBaseQuery({ baseUrl: API_URL, timeout: 15000 }),
  endpoints: (builder) => ({
    getProducts: builder.query<Product[], void>({
      // raw.githubusercontent.com sends text/plain, so parse it as json explicitly
      query: () => ({ url: PRODUCTS_PATH, responseHandler: 'json' }),
      transformResponse: (response: { products: Product[] }) => response.products ?? [],
    }),
  }),
});

export const { useGetProductsQuery } = productApi;
