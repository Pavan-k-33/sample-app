import cartReducer, {
  cartCleared,
  itemAdded,
  itemRemoved,
  MAX_QUANTITY,
  quantityChanged,
} from '../slices/cartSlice';

// Types
import { CartItem } from '@app-types/cart';

const item: CartItem = {
  key: 'tiger-medium-red_M_red',
  productId: 'tiger-medium-red',
  title: 'Tiger Medium Red',
  price: 250,
  currency: 'AED',
  size: 'M',
  colorName: 'Red',
  image: 'https://example.com/red.png',
  quantity: 1,
};

describe('cartSlice', () => {
  it('starts empty', () => {
    expect(cartReducer(undefined, { type: 'unknown' })).toEqual({ items: [] });
  });

  it('adds an item', () => {
    const state = cartReducer(undefined, itemAdded(item));
    expect(state.items).toEqual([item]);
  });

  it('changes the quantity of an item', () => {
    const state = cartReducer({ items: [item] }, quantityChanged({ key: item.key, quantity: 3 }));
    expect(state.items[0].quantity).toBe(3);
  });

  it('does not let quantity go below 1 or above the max', () => {
    let state = cartReducer({ items: [item] }, quantityChanged({ key: item.key, quantity: 0 }));
    expect(state.items[0].quantity).toBe(1);

    state = cartReducer(state, quantityChanged({ key: item.key, quantity: MAX_QUANTITY + 5 }));
    expect(state.items[0].quantity).toBe(MAX_QUANTITY);
  });

  it('ignores quantity changes for unknown items', () => {
    const state = cartReducer({ items: [item] }, quantityChanged({ key: 'nope', quantity: 4 }));
    expect(state.items).toEqual([item]);
  });

  it('removes an item', () => {
    const other = { ...item, key: 'other' };
    const state = cartReducer({ items: [item, other] }, itemRemoved(item.key));
    expect(state.items).toEqual([other]);
  });

  it('clears the cart', () => {
    const state = cartReducer({ items: [item] }, cartCleared());
    expect(state.items).toHaveLength(0);
  });
});
