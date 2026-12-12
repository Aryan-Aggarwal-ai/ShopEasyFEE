import { createSlice } from '@reduxjs/toolkit';
import { loadJSON } from '../../utils/storage';

const themeSlice = createSlice({
  name: 'theme',
  initialState: loadJSON('theme', 'light'),
  reducers: {
    toggleTheme: (state) => (state === 'light' ? 'dark' : 'light'),
  },
});

export const { toggleTheme } = themeSlice.actions;
export default themeSlice.reducer;
