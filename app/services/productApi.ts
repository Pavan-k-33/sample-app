import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

// Core
import { API_URL, PRODUCTS_PATH, REQUEST_TIMEOUT } from '@config';
import { productsResponseSchema } from './schemas';

// Types
import { Product } from '@app-types/product';

// Copy of the remote file that ships inside the app bundle. Used when GitHub
// can't be reached (offline, blocked network, timeout, rate limit) or the
// remote file doesn't match the product schema.
import localProducts from '../../api/product.json';

type ProductsResponse = { products: Product[] };

const remoteQuery = fetchBaseQuery({ baseUrl: API_URL, timeout: REQUEST_TIMEOUT });

export const productApi = createApi({
  reducerPath: 'productApi',
  baseQuery: remoteQuery,
  endpoints: (builder) => ({
    getProducts: builder.query<Product[], void>({
      queryFn: async (_arg, api, extraOptions) => {
        // raw.githubusercontent.com sends text/plain, so parse it as json explicitly
        const result = await remoteQuery({ url: PRODUCTS_PATH, responseHandler: 'json' }, api, extraOptions);
        const remote = productsResponseSchema.safeParse(result.data);

        if (!result.error && remote.success) {
          return { data: remote.data.products };
        }

        if (__DEV__) {
          console.warn(
            'Remote products not available, using bundled product.json',
            result.error ?? remote.error,
          );
        }
        return { data: (localProducts as ProductsResponse).products };
      },
    }),
  }),
});

export const { useGetProductsQuery } = productApi;
