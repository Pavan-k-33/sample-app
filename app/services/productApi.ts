import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

// Core
import { API_URL, PRODUCTS_PATH } from '@config';

// Types
import { Product } from '@app-types/product';

// Copy of the remote file that ships inside the app bundle. Used when GitHub
// can't be reached (offline, blocked network, timeout, rate limit).
import localProducts from '../../api/product.json';

type ProductsResponse = { products: Product[] };

const remoteQuery = fetchBaseQuery({ baseUrl: API_URL, timeout: 10000 });

export const productApi = createApi({
  reducerPath: 'productApi',
  baseQuery: remoteQuery,
  endpoints: (builder) => ({
    getProducts: builder.query<Product[], void>({
      queryFn: async (_arg, api, extraOptions) => {
        // raw.githubusercontent.com sends text/plain, so parse it as json explicitly
        const result = await remoteQuery({ url: PRODUCTS_PATH, responseHandler: 'json' }, api, extraOptions);
        const remote = result.data as ProductsResponse | undefined;

        if (!result.error && Array.isArray(remote?.products)) {
          return { data: remote.products };
        }

        if (__DEV__) {
          console.warn('Remote products not available, using bundled product.json', result.error);
        }
        return { data: (localProducts as ProductsResponse).products };
      },
    }),
  }),
});

export const { useGetProductsQuery } = productApi;
