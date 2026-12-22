// Core
import { setupStore } from '@store';
import { selectCartCount, selectCartTotal } from '@store/selectors';
import { addToBag } from '@store/thunks/cartThunks';

// Utils
import { getProduct } from '@test/fixtures';

describe('cart selectors', () => {
  it('returns 0 for an empty cart', () => {
    const state = setupStore().getState();
    expect(selectCartCount(state)).toBe(0);
    expect(selectCartTotal(state)).toBe(0);
  });

  it('sums quantities and prices of all lines', () => {
    const store = setupStore();
    const tee = getProduct('tiger-medium-red'); // 250
    const cap = getProduct('tiger-cap'); // 160

    store.dispatch(addToBag({ product: tee, size: 'M', color: tee.colors[0] }));
    store.dispatch(addToBag({ product: tee, size: 'M', color: tee.colors[0] }));
    store.dispatch(addToBag({ product: cap, size: 'One Size', color: cap.colors[0] }));

    const state = store.getState();
    expect(selectCartCount(state)).toBe(3);
    expect(selectCartTotal(state)).toBe(250 * 2 + 160);
  });
});
