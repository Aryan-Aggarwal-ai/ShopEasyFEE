import { createSlice } from '@reduxjs/toolkit';
import { loadJSON } from '../../utils/storage';

const cartSlice = createSlice({
  name: 'cart',
  initialState: loadJSON('cart', []),
  reducers: {
    addItem(state, { payload }) {
      const { product, size, color, qty } = payload;
      const key = `${product.id}-${size}-${color}`;
      const existing = state.find((i) => i.key === key);
      if (existing) {
        existing.qty += qty;
      } else {
        state.push({
          key, id: product.id, name: product.name, image: product.image,
          price: product.salePrice, size, color, qty, stock: product.stock,
        });
      }
    },
    removeItem: (state, { payload: key }) => state.filter((i) => i.key !== key),
    setQty(state, { payload: { key, qty } }) {
      if (qty < 1) return state.filter((i) => i.key !== key);
      const item = state.find((i) => i.key === key);
      if (item) item.qty = qty;
      return state;
    },
    clearCart: () => [],
  },
});

export const { addItem, removeItem, setQty, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
