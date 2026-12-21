import { createSlice, PayloadAction } from '@reduxjs/toolkit';

// Types
import { CartItem } from '@app-types/cart';

interface CartState {
  items: CartItem[];
}

const initialState: CartState = {
  items: [],
};

export const MAX_QUANTITY = 10;

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    itemAdded(state, action: PayloadAction<CartItem>) {
      state.items.push(action.payload);
    },
    quantityChanged(state, action: PayloadAction<{ key: string; quantity: number }>) {
      const item = state.items.find((i) => i.key === action.payload.key);
      if (!item) return;
      item.quantity = Math.min(Math.max(action.payload.quantity, 1), MAX_QUANTITY);
    },
    itemRemoved(state, action: PayloadAction<string>) {
      state.items = state.items.filter((i) => i.key !== action.payload);
    },
    cartCleared(state) {
      state.items = [];
    },
  },
});

export const { itemAdded, quantityChanged, itemRemoved, cartCleared } = cartSlice.actions;
export default cartSlice.reducer;
