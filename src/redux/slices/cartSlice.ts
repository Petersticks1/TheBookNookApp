import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { CartItem, Book } from '../../types';

/**
 * State structure for the shopping cart.
 */
interface CartState {
  items: CartItem[];
}

const initialState: CartState = {
  items: [],
};

/**
 * Redux slice handling the shopping cart logic.
 * Calculates state purely without side effects.
 */
const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    /**
     * Adds a book to the cart or increments its quantity if it already exists,
     * up to the available stock limit.
     */
    addToCart: (state, action: PayloadAction<Book>) => {
      const existingItem = state.items.find((item) => item.id === action.payload.id);
      if (existingItem) {
        if (existingItem.quantity < existingItem.stock) {
          existingItem.quantity += 1;
        }
      } else {
        if (action.payload.stock > 0) {
          state.items.push({ ...action.payload, quantity: 1 });
        }
      }
    },
    /**
     * Completely removes a book from the cart regardless of quantity.
     */
    removeFromCart: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter((item) => item.id !== action.payload);
    },
    /**
     * Sets the quantity of a specific book in the cart.
     * Ensures the quantity is valid and within stock limits.
     */
    updateQuantity: (state, action: PayloadAction<{ id: string; quantity: number }>) => {
      const item = state.items.find((item) => item.id === action.payload.id);
      if (item && action.payload.quantity > 0 && action.payload.quantity <= item.stock) {
        item.quantity = action.payload.quantity;
      }
    },
    /**
     * Empties the entire cart.
     */
    clearCart: (state) => {
      state.items = [];
    },
  },
});

export const { addToCart, removeFromCart, updateQuantity, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
