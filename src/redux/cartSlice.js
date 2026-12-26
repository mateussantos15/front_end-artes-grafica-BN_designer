import { createSlice } from '@reduxjs/toolkit';

const cartSlice = createSlice({
  name: 'cart',
  initialState: { items: [] },
  reducers: {
    addItem(state, { payload }) {
      // Artes digitais: uma unidade por produto.
      if (state.items.some((i) => i.id === payload.id)) return;
      state.items.push({ id: payload.id, name: payload.name, price: payload.price, imageUrl: payload.imageUrl ?? null });
    },
    removeItem(state, { payload: id }) {
      state.items = state.items.filter((i) => i.id !== id);
    },
    clearCart(state) {
      state.items = [];
    },
  },
});

export const { addItem, removeItem, clearCart } = cartSlice.actions;
export const selectCartItems = (state) => state.cart.items;
export const selectCartCount = (state) => state.cart.items.length;
export default cartSlice.reducer;
