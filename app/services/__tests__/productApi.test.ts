// Core
import { API_URL, PRODUCTS_PATH } from '@config';
import { productApi } from '@services/productApi';
import { productsResponseSchema } from '@services/schemas';
import { AppStore, setupStore } from '@store';

// Utils
import { products, productsResponse } from '@test/fixtures';
import { mockFetch } from '@test/mockFetch';

const requestedUrl = (spy: jest.SpyInstance) => {
  const [input] = spy.mock.calls[0];
  return typeof input === 'string' ? input : input.url;
};

let stores: AppStore[] = [];

const createStore = () => {
  const store = setupStore();
  stores.push(store);
  return store;
};

// clears the rtk query cache timers so jest can exit cleanly
afterEach(() => {
  stores.forEach((store) => store.dispatch(productApi.util.resetApiState()));
  stores = [];
});

describe('productApi.getProducts', () => {
  it('requests products.json from the api url and returns the products array', async () => {
    const fetchSpy = mockFetch([{ match: PRODUCTS_PATH, body: productsResponse }]);
    const store = createStore();

    const result = await store.dispatch(productApi.endpoints.getProducts.initiate());

    expect(requestedUrl(fetchSpy)).toBe(`${API_URL}/${PRODUCTS_PATH}`);
    expect(result.data).toEqual(products);
  });

  it('loads products.json from the S3 bucket by default', async () => {
    const fetchSpy = mockFetch([{ match: PRODUCTS_PATH, body: productsResponse }]);
    const store = createStore();

    await store.dispatch(productApi.endpoints.getProducts.initiate());

    expect(requestedUrl(fetchSpy)).toBe(
      'https://swapconnect-assets.s3.eu-central-1.amazonaws.com/products.json',
    );
  });

  it('uses the bundled products.json when the remote file returns an error', async () => {
    mockFetch([{ match: PRODUCTS_PATH, status: 404, body: { message: 'Not found' } }]);
    const store = createStore();

    const result = await store.dispatch(productApi.endpoints.getProducts.initiate());

    expect(result.isError).toBe(false);
    expect(result.data).toEqual(products);
  });

  it('uses the bundled products.json when there is no internet', async () => {
    mockFetch([{ match: PRODUCTS_PATH, error: new TypeError('Network request failed') }]);
    const store = createStore();

    const result = await store.dispatch(productApi.endpoints.getProducts.initiate());

    expect(result.data).toEqual(products);
  });

  it('uses the bundled products.json when the response has no products array', async () => {
    mockFetch([{ match: PRODUCTS_PATH, body: { items: [] } }]);
    const store = createStore();

    const result = await store.dispatch(productApi.endpoints.getProducts.initiate());

    expect(result.data).toEqual(products);
  });

  it('uses the bundled products.json when a remote product has the wrong shape', async () => {
    const broken = { ...products[0], price: 'free', colors: [] };
    mockFetch([{ match: PRODUCTS_PATH, body: { products: [broken] } }]);
    const store = createStore();

    const result = await store.dispatch(productApi.endpoints.getProducts.initiate());

    expect(result.data).toEqual(products);
  });

  it('prefers the remote data when it is available', async () => {
    const remote = { products: [products[1]] };
    mockFetch([{ match: PRODUCTS_PATH, body: remote }]);
    const store = createStore();

    const result = await store.dispatch(productApi.endpoints.getProducts.initiate());

    expect(result.data).toEqual([products[1]]);
  });

  it('uses the cache for the second call', async () => {
    const fetchSpy = mockFetch([{ match: PRODUCTS_PATH, body: productsResponse }]);
    const store = createStore();

    await store.dispatch(productApi.endpoints.getProducts.initiate());
    await store.dispatch(productApi.endpoints.getProducts.initiate());

    expect(fetchSpy).toHaveBeenCalledTimes(1);
  });
});

describe('product data', () => {
  it('every related product id points to a product that exists', () => {
    const ids = new Set(products.map((p) => p.id));
    products.forEach((product) => {
      product.relatedProductIds.forEach((id) => expect(ids).toContain(id));
    });
  });

  it('the bundled products.json matches the product schema', () => {
    expect(productsResponseSchema.safeParse(productsResponse).success).toBe(true);
  });

  it('every product has at least one size and one color', () => {
    products.forEach((product) => {
      expect(product.sizes.length).toBeGreaterThan(0);
      expect(product.colors.length).toBeGreaterThan(0);
    });
  });
});
