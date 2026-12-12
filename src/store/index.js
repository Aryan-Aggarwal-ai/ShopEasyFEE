import { configureStore } from '@reduxjs/toolkit';
import cartReducer from './slices/cartSlice';
import wishlistReducer from './slices/wishlistSlice';
import themeReducer from './slices/themeSlice';
import authReducer from './slices/authSlice';
import productsReducer from './slices/productsSlice';
import { saveJSON } from '../utils/storage';

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    wishlist: wishlistReducer,
    theme: themeReducer,
    auth: authReducer,
    products: productsReducer,
  },
});

// --- localStorage persistence -------------------------------------------
// Whenever a slice changes, write it back to localStorage so data survives a refresh.
let prev = {};
function persist() {
  const s = store.getState();
  if (s.cart !== prev.cart) saveJSON('cart', s.cart);
  if (s.wishlist !== prev.wishlist) saveJSON('wishlist', s.wishlist);
  if (s.theme !== prev.theme) {
    saveJSON('theme', s.theme);
    document.documentElement.setAttribute('data-theme', s.theme);
  }
  if (s.auth.user !== prev.auth?.user) saveJSON('user', s.auth.user);
  if (s.auth.users !== prev.auth?.users) saveJSON('registeredUsers', s.auth.users);
  if (s.products.items !== prev.products?.items) saveJSON('products', s.products.items);
  if (s.products.recentlyViewed !== prev.products?.recentlyViewed) saveJSON('recentlyViewed', s.products.recentlyViewed);
  if (s.products.reviews !== prev.products?.reviews) saveJSON('reviews', s.products.reviews);
  if (s.products.orders !== prev.products?.orders) saveJSON('orders', s.products.orders);
  prev = s;
}
persist(); // apply saved theme on first load
store.subscribe(persist);
