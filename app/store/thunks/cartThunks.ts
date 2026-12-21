// Core
import { itemAdded, MAX_QUANTITY, quantityChanged } from '../slices/cartSlice';

// Types
import { Product, ProductColor } from '@app-types/product';
import type { AppThunk } from '../index';

interface AddToBagArgs {
  product: Product;
  size: string;
  color?: ProductColor;
}

// Same product + size + color goes into one line, otherwise add a new line
export const addToBag =
  ({ product, size, color }: AddToBagArgs): AppThunk<boolean> =>
  (dispatch, getState) => {
    const key = `${product.id}_${size}_${color?.id ?? 'default'}`;
    const existing = getState().cart.items.find((i) => i.key === key);

    if (existing) {
      if (existing.quantity >= MAX_QUANTITY) return false;
      dispatch(quantityChanged({ key, quantity: existing.quantity + 1 }));
      return true;
    }

    dispatch(
      itemAdded({
        key,
        productId: product.id,
        title: product.title,
        price: product.price,
        currency: product.currency,
        size,
        colorName: color?.name ?? '',
        image: color?.image ?? product.thumbnail,
        quantity: 1,
      }),
    );
    return true;
  };
