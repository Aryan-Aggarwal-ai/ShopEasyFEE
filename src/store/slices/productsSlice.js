import { createSlice } from '@reduxjs/toolkit';
import { PRODUCTS } from '../../data/products';
import { loadJSON, uid } from '../../utils/storage';

const REVIEWER_NAMES = ['Ananya S.', 'Priya M.', 'Kavya R.', 'Ishita T.', 'Meera J.', 'Sana K.'];
const REVIEW_LINES = [
  { text: 'Loved the quality and how it fit — true to size and the fabric feels premium.', rating: 5 },
  { text: 'Beautiful design, arrived quickly. The colour is even nicer in person.', rating: 5 },
  { text: 'Good overall, though I found the sizing runs slightly small — order one size up.', rating: 4 },
  { text: 'Comfortable for daily use and the price feels fair for the quality.', rating: 4 },
  { text: 'Nice product but delivery took a couple of extra days.', rating: 3 },
];

function seedReviews() {
  const reviews = {};
  PRODUCTS.forEach((p) => {
    const count = 2 + (p.id % 3);
    reviews[p.id] = Array.from({ length: count }).map((_, i) => ({
      id: `${p.id}-${i}`,
      name: REVIEWER_NAMES[(p.id + i) % REVIEWER_NAMES.length],
      ...REVIEW_LINES[(p.id + i) % REVIEW_LINES.length],
      date: new Date(Date.now() - (i + 1) * 5 * 86400000).toISOString(),
    }));
  });
  return reviews;
}

const productsSlice = createSlice({
  name: 'products',
  initialState: {
    items: loadJSON('products', PRODUCTS),
    recentlyViewed: loadJSON('recentlyViewed', []),
    reviews: loadJSON('reviews', seedReviews()),
    orders: loadJSON('orders', []),
  },
  reducers: {
    productAdded(state, { payload }) { state.items.push({ ...payload, id: Date.now() }); },
    productUpdated(state, { payload: { id, updates } }) {
      const product = state.items.find((p) => p.id === id);
      if (product) Object.assign(product, updates);
    },
    productDeleted(state, { payload: id }) { state.items = state.items.filter((p) => p.id !== id); },
    productViewed(state, { payload: id }) {
      state.recentlyViewed = [id, ...state.recentlyViewed.filter((x) => x !== id)].slice(0, 8);
    },
    reviewAdded(state, { payload: { productId, review } }) {
      if (!state.reviews[productId]) state.reviews[productId] = [];
      state.reviews[productId].unshift(review);
    },
    orderAdded(state, { payload }) { state.orders.unshift(payload); },
    orderStatusUpdated(state, { payload: { id, status } }) {
      const order = state.orders.find((o) => o.id === id);
      if (order) order.status = status;
    },
  },
});

export const {
  productAdded, productUpdated, productDeleted, productViewed,
  reviewAdded, orderAdded, orderStatusUpdated,
} = productsSlice.actions;

// Thunk: add a review, then refresh the product's rating + review count.
export const submitReview = (productId, review) => (dispatch, getState) => {
  dispatch(reviewAdded({
    productId,
    review: { id: uid('REV'), date: new Date().toISOString(), ...review },
  }));
  const all = getState().products.reviews[productId];
  const avg = all.reduce((s, r) => s + r.rating, 0) / all.length;
  dispatch(productUpdated({ id: productId, updates: { reviews: all.length, rating: Math.round(avg * 10) / 10 } }));
};

// Thunk: create an order and return it so checkout can show the success screen.
export const placeOrderThunk = (order) => (dispatch) => {
  const newOrder = { id: uid('SE'), date: new Date().toISOString(), status: 'Ordered', ...order };
  dispatch(orderAdded(newOrder));
  return newOrder;
};

export default productsSlice.reducer;
