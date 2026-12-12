import { createSlice } from '@reduxjs/toolkit';
import { loadJSON } from '../../utils/storage';

const wishlistSlice = createSlice({
  name: 'wishlist',
  initialState: loadJSON('wishlist', []),
  reducers: {
    toggleItem(state, { payload: id }) {
      const index = state.indexOf(id);
      if (index >= 0) state.splice(index, 1);
      else state.push(id);
    },
    removeItem: (state, { payload: id }) => state.filter((x) => x !== id),
  },
});

export const { toggleItem, removeItem } = wishlistSlice.actions;
export default wishlistSlice.reducer;
