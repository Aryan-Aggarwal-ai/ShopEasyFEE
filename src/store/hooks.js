// Custom hooks that wrap Redux useSelector/useDispatch.
// Components call e.g. useCart() and never touch Redux directly.
import { useDispatch, useSelector } from 'react-redux';
import { addItem, removeItem, setQty, clearCart as clearCartAction } from './slices/cartSlice';
import { toggleItem, removeItem as removeWish } from './slices/wishlistSlice';
import { toggleTheme as toggleThemeAction } from './slices/themeSlice';
import { signupUser, loginUser, setUser, profileUpdated } from './slices/authSlice';
import {
  productAdded, productUpdated, productDeleted, productViewed,
  submitReview, placeOrderThunk, orderStatusUpdated,
} from './slices/productsSlice';

export function useCart() {
  const dispatch = useDispatch();
  const cart = useSelector((s) => s.cart);
  return {
    cart,
    subtotal: cart.reduce((sum, i) => sum + i.price * i.qty, 0),
    addToCart: (product, { size = null, color = null, qty = 1 } = {}) => dispatch(addItem({ product, size, color, qty })),
    removeFromCart: (key) => dispatch(removeItem(key)),
    updateQty: (key, qty) => dispatch(setQty({ key, qty })),
    clearCart: () => dispatch(clearCartAction()),
  };
}

export function useWishlist() {
  const dispatch = useDispatch();
  const wishlist = useSelector((s) => s.wishlist);
  return {
    wishlist,
    isWishlisted: (id) => wishlist.includes(id),
    toggleWishlist: (id) => {
      const added = !wishlist.includes(id);
      dispatch(toggleItem(id));
      return added;
    },
    removeFromWishlist: (id) => dispatch(removeWish(id)),
  };
}

export function useTheme() {
  const dispatch = useDispatch();
  const theme = useSelector((s) => s.theme);
  return { theme, toggleTheme: () => dispatch(toggleThemeAction()) };
}

export function useAuth() {
  const dispatch = useDispatch();
  const user = useSelector((s) => s.auth.user);
  return {
    user,
    signup: (data) => dispatch(signupUser(data)),
    login: (data) => dispatch(loginUser(data)),
    logout: () => dispatch(setUser(null)),
    updateProfile: (updates) => dispatch(profileUpdated(updates)),
  };
}

export function useProducts() {
  const dispatch = useDispatch();
  const { items, recentlyViewed, reviews, orders } = useSelector((s) => s.products);
  return {
    products: items,
    recentlyViewed,
    reviews,
    orders,
    addProduct: (p) => dispatch(productAdded(p)),
    updateProduct: (id, updates) => dispatch(productUpdated({ id, updates })),
    deleteProduct: (id) => dispatch(productDeleted(id)),
    trackView: (id) => dispatch(productViewed(id)),
    addReview: (productId, review) => dispatch(submitReview(productId, review)),
    placeOrder: (order) => dispatch(placeOrderThunk(order)),
    updateOrderStatus: (id, status) => dispatch(orderStatusUpdated({ id, status })),
  };
}
