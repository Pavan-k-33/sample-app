// Core
import { setupStore } from '@store';
import { MAX_QUANTITY } from '@store/slices/cartSlice';
import { addToBag } from '@store/thunks/cartThunks';

// Utils
import { getProduct } from '@test/fixtures';

const product = getProduct('tiger-medium-red');
const [red, black] = product.colors;

describe('addToBag thunk', () => {
  it('adds a new line with the selected size and color', () => {
    const store = setupStore();

    const added = store.dispatch(addToBag({ product, size: 'M', color: red }));

    expect(added).toBe(true);
    expect(store.getState().cart.items).toEqual([
      expect.objectContaining({
        key: 'tiger-medium-red_M_red',
        size: 'M',
        colorName: 'Red',
        image: red.image,
        price: 250,
        quantity: 1,
      }),
    ]);
  });

  it('increases the quantity when the same product, size and color is added again', () => {
    const store = setupStore();

    store.dispatch(addToBag({ product, size: 'M', color: red }));
    store.dispatch(addToBag({ product, size: 'M', color: red }));

    const { items } = store.getState().cart;
    expect(items).toHaveLength(1);
    expect(items[0].quantity).toBe(2);
  });

  it('creates separate lines for a different size or color', () => {
    const store = setupStore();

    store.dispatch(addToBag({ product, size: 'M', color: red }));
    store.dispatch(addToBag({ product, size: 'L', color: red }));
    store.dispatch(addToBag({ product, size: 'M', color: black }));

    expect(store.getState().cart.items).toHaveLength(3);
  });

  it('falls back to the thumbnail when there is no color', () => {
    const store = setupStore();

    store.dispatch(addToBag({ product, size: 'S' }));

    expect(store.getState().cart.items[0]).toEqual(
      expect.objectContaining({ key: 'tiger-medium-red_S_default', image: product.thumbnail, colorName: '' }),
    );
  });

  it('returns false and does nothing once the max quantity is reached', () => {
    const store = setupStore();
    for (let i = 0; i < MAX_QUANTITY; i++) {
      store.dispatch(addToBag({ product, size: 'M', color: red }));
    }

    const added = store.dispatch(addToBag({ product, size: 'M', color: red }));

    expect(added).toBe(false);
    expect(store.getState().cart.items[0].quantity).toBe(MAX_QUANTITY);
  });
});
