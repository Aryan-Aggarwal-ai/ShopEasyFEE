# ShopEasy (Redux Toolkit Edition) 🛍️✨

**Shop beautifully. Shop smarter.**

A frontend-only, soft-luxury e-commerce demo built with React + Vite. No backend, no database — everything runs in the browser, managed with **Redux Toolkit** and persisted with `localStorage`, including a set of rule-based "AI" features (recommendations, gift finder, style advisor, chatbot, review summaries, admin insights) that reason over product metadata instead of calling an external API.

---

## 1. Installation & Running

```bash
npm install
npm run dev        # start local dev server (http://localhost:5173)
npm run build       # production build to /dist
npm run preview     # preview the production build locally
```

Requires Node.js 18+.

## 2. npm Packages Used

| Package | Purpose |
|---|---|
| `react`, `react-dom` | UI framework |
| `react-router-dom` | Client-side routing (all pages) |
| `@reduxjs/toolkit`, `react-redux` | Global state (store, slices, thunks) |
| `lucide-react` | Icon set used throughout the UI |
| `chart.js`, `react-chartjs-2` | Admin analytics charts (bar/line/doughnut) |
| `vite`, `@vitejs/plugin-react` | Build tooling & dev server |

## 3. Project Architecture

```
ShopEasy/
├── src/
│   ├── components/   # Reusable presentational + interactive components
│   ├── pages/        # One file per route
│   ├── store/         # Redux Toolkit store, slices, hooks
│   ├── context/       # Toast notifications only
│   ├── data/          # Static product dataset + coupons
│   ├── utils/         # localStorage helpers + "AI" logic
│   ├── App.jsx        # Route definitions
│   ├── main.jsx        # Provider tree + router mount
│   └── index.css       # Design tokens + global styles
```

### Redux Toolkit (`src/store/`)
```
src/store/
├── index.js            # configureStore + localStorage persistence subscriber
├── hooks.js            # useCart / useWishlist / useAuth / useTheme / useProducts
└── slices/
    ├── cartSlice.js        # addItem, removeItem, setQty, clearCart
    ├── wishlistSlice.js    # toggleItem, removeItem
    ├── themeSlice.js       # toggleTheme
    ├── authSlice.js        # user + registered users; signupUser / loginUser thunks
    └── productsSlice.js    # catalogue, recentlyViewed, reviews, orders; submitReview / placeOrderThunk thunks
```
- **Slice** = a piece of state plus the reducers that change it (`createSlice`). Immer lets reducers "mutate" safely.
- **Store** (`configureStore`) combines all slices and is provided to the app with `<Provider store={store}>` in `main.jsx`.
- **Thunks** are functions that receive `(dispatch, getState)`. They are used where logic needs current state first (login checks existing users, placing an order creates an ID, adding a review recalculates the product rating).
- **Custom hooks** (`store/hooks.js`) wrap `useSelector` + `useDispatch`, so components just call `useCart()` and never touch Redux directly.
- **Toast notifications** stay in a small Context (`src/context/ToastContext.jsx`) because they are temporary UI state, not application data.
- **Persistence:** `store/index.js` subscribes to the store and writes any changed slice to `localStorage`. Initial state of each slice is read back from `localStorage`.

### React Router (`src/App.jsx`)
Every page in the brief has a route: `/`, `/products`, `/categories`, `/product/:id`, `/offers`, `/wishlist`, `/cart`, `/checkout`, `/login`, `/signup`, `/profile`, `/orders`, `/tracking`, `/about`, `/contact`, `/admin`, plus three additional AI-tool routes (`/gift-finder`, `/style-advisor`, `/compare`) linked from the footer. `/profile` and `/orders` are wrapped in `ProtectedRoute`, which redirects to `/login` if no user is signed in.

### localStorage keys
| Key | Contents |
|---|---|
| `cart` | Array of cart line items |
| `wishlist` | Array of wishlisted product IDs |
| `recentlyViewed` | Last 8 viewed product IDs |
| `theme` | `'light'` or `'dark'` |
| `user` | Currently logged-in user (safe fields only) |
| `registeredUsers` | All demo accounts (includes password — demo only) |
| `orders` | All placed orders |
| `products` | Product catalogue, seeded from `data/products.js`, editable via Admin |
| `reviews` | Per-product review arrays, seeded with demo reviews |

Data survives a page refresh because each slice's initial state is read from `localStorage` and the store subscriber writes changes back.

## 4. How the "AI" Features Work (`src/utils/ai.js`)

Every AI-branded feature is **fully client-side, rule-based logic** — no network calls, no API keys, nothing to configure.

- **Curated Just For You (recommendations)** — scores every product against your recently-viewed, wishlisted, and ordered items' categories/tags, boosts by rating and bestseller status, and returns the top matches. Cold-start (no signal yet) falls back to featured/bestseller picks.
- **ShopEasy AI (chatbot)** — parses free text for a budget (`"under ₹2000"`), a category keyword (`"dress"`, `"gadget"`, etc.), and gift intent (`"sister"`, `"birthday"`), then filters/sorts the catalogue accordingly.
- **AI Gift Finder** — takes occasion/budget/interest inputs and filters the catalogue by mapped categories and budget, sorted by rating.
- **AI Style Advisor** — picks one item each from fashion/footwear/bag/accessory categories matching a budget-per-slot and preferred color.
- **AI Product Comparison** — scores selected products on rating, price, discount, and bestseller status to recommend a "winner."
- **AI Review Summary** — scans review text for common positive/negative keywords and computes an average-rating-based sentiment label.
- **AI Admin Insights** — derives simple statements from the current product/order data (top category by engagement, low-stock alerts, top seller, promotion suggestions).

If you want to swap in a real LLM later, everything funnels through the functions in `utils/ai.js` — replace the internals with a `fetch` call to your API of choice and the UI layer doesn't need to change.

## 5. Customizing the Aesthetic Theme

All design tokens live at the top of `src/index.css` as CSS variables (`--bg`, `--rose-deep`, `--serif`, `--radius-m`, etc.), with a `[data-theme='dark']` override block. Change a variable once and it cascades everywhere — no component-level color values are hardcoded outside of chart datasets in `Admin.jsx`.

## 6. For Your College Viva — Quick Talking Points

- **Why Redux Toolkit?** It gives one predictable store, a clear action/reducer flow, Redux DevTools support, and far less boilerplate than classic Redux (`createSlice`, Immer, built-in thunk middleware).
- **What is a slice / thunk / selector?** A slice holds state + reducers; a thunk is an action that can run logic with `getState`/`dispatch`; a selector (`useSelector`) reads data from the store.
- **Why localStorage instead of a backend?** The brief specifically calls for a frontend-only project; localStorage lets cart/wishlist/orders/auth persist across refreshes without a server.
- **How is "AI" implemented without an API key?** It's deterministic JavaScript that scores and filters the existing product dataset based on metadata (category, tags, rating, price) and the user's own browsing signals — a common technique for demoing recommendation-style UX without infrastructure.
- **How does routing work?** `react-router-dom`'s `<Routes>`/`<Route>` map URL paths to page components; `ProtectedRoute` gates `/profile` and `/orders` behind login.
- **How is the cart total calculated?** `useCart()` derives `subtotal` from `price × qty` on every render; `Cart.jsx` and `Checkout.jsx` layer coupon discount, delivery fee, and a flat 5% tax on top.

---

*Built for educational and portfolio purposes. No real payments are processed anywhere in this project.*
