// ============================================================
// ShopEasy "AI" layer — entirely frontend, rule-based demo logic
// that reasons over product metadata (category, tags, price,
// rating) plus signals already in localStorage (recently viewed,
// wishlist, orders). No network calls, no keys, fully offline.
// ============================================================
import { PRODUCTS } from '../data/products';

function scoreProduct(product, signals) {
  let score = 0;
  const { categories = [], tags = [], viewedIds = [], wishlistIds = [] } = signals;
  if (categories.includes(product.category)) score += 3;
  if (product.tags?.some((t) => tags.includes(t))) score += 2;
  if (wishlistIds.includes(product.id)) score += 1; // similar-to-wishlist boost handled by caller excluding exact id
  score += product.rating / 2; // 0-2.5
  if (product.bestseller) score += 1;
  if (viewedIds.includes(product.id)) score -= 5; // de-prioritize already-seen
  return score;
}

export function getRecommendations({ recentlyViewed = [], wishlist = [], orders = [] }, limit = 8) {
  const viewedIds = recentlyViewed;
  const wishlistIds = wishlist;
  const orderedIds = orders.flatMap((o) => o.items.map((i) => i.id));

  const seedProducts = PRODUCTS.filter((p) => [...viewedIds, ...wishlistIds, ...orderedIds].includes(p.id));
  const categories = [...new Set(seedProducts.map((p) => p.category))];
  const tags = [...new Set(seedProducts.flatMap((p) => p.tags || []))];

  const pool = PRODUCTS.filter((p) => !orderedIds.includes(p.id));
  const ranked = pool
    .map((p) => ({ p, score: scoreProduct(p, { categories, tags, viewedIds, wishlistIds }) }))
    .sort((a, b) => b.score - a.score)
    .map((x) => x.p);

  if (!seedProducts.length) {
    // Cold start: surface a tasteful mix of featured + bestseller items
    return PRODUCTS.filter((p) => p.featured || p.bestseller).slice(0, limit);
  }
  return ranked.slice(0, limit);
}

export function summarizeReviews(reviews) {
  if (!reviews || !reviews.length) {
    return { positives: [], concerns: [], sentiment: 'Not enough data yet' };
  }
  const positiveWords = ['quality', 'comfort', 'design', 'value', 'fabric', 'fit', 'colour', 'color'];
  const concernWords = ['size', 'sizing', 'delivery', 'delay', 'price', 'small', 'runs'];
  const text = reviews.map((r) => r.text.toLowerCase()).join(' ');
  const positives = positiveWords.filter((w) => text.includes(w)).slice(0, 4);
  const concerns = concernWords.filter((w) => text.includes(w)).slice(0, 2);
  const avg = reviews.reduce((s, r) => s + r.rating, 0) / reviews.length;
  const sentiment = avg >= 4.4 ? 'Mostly Positive' : avg >= 3.5 ? 'Generally Positive' : 'Mixed';
  return {
    positives: positives.length ? positives : ['overall experience'],
    concerns,
    sentiment,
  };
}

function priceUnder(product, budget) {
  return budget ? product.salePrice <= budget : true;
}

export function chatbotSearch(query) {
  const q = query.toLowerCase();
  const budgetMatch = q.match(/(?:under|below|less than)\s*₹?\s?(\d+)/);
  const budget = budgetMatch ? Number(budgetMatch[1]) : null;

  const categoryHints = {
    dress: 'fashion', fashion: 'fashion', outfit: 'fashion', clothes: 'fashion',
    shoe: 'footwear', heels: 'footwear', sneaker: 'footwear', footwear: 'footwear',
    makeup: 'beauty', skincare: 'beauty', beauty: 'beauty',
    gadget: 'electronics', tech: 'electronics', electronics: 'electronics',
    home: 'home', decor: 'home', candle: 'home',
    bag: 'accessories', jewellery: 'accessories', jewelry: 'accessories', accessory: 'accessories', accessories: 'accessories', sunglasses: 'accessories',
  };
  let matchedCategory = null;
  for (const key in categoryHints) {
    if (q.includes(key)) { matchedCategory = categoryHints[key]; break; }
  }

  const isGift = /gift|sister|mom|mother|friend|birthday|present/.test(q);

  let results = PRODUCTS.filter((p) => priceUnder(p, budget));
  if (matchedCategory) results = results.filter((p) => p.category === matchedCategory);
  if (isGift) results = results.filter((p) => p.featured || p.bestseller || p.rating >= 4.5);

  results = results.sort((a, b) => b.rating - a.rating).slice(0, 6);

  if (!results.length) results = PRODUCTS.filter((p) => p.featured).slice(0, 4);

  return results;
}

export function findGift({ occasion, budget, interest }) {
  const interestCategoryMap = {
    'Beauty & Fashion': ['beauty', 'fashion'],
    'Home & Living': ['home'],
    'Tech & Gadgets': ['electronics'],
    'Accessories & Jewellery': ['accessories'],
    'Footwear': ['footwear'],
  };
  const cats = interestCategoryMap[interest] || Object.values(interestCategoryMap).flat();
  let pool = PRODUCTS.filter((p) => cats.includes(p.category));
  if (budget) pool = pool.filter((p) => p.salePrice <= Number(budget));
  pool = pool.sort((a, b) => b.rating - a.rating || (b.featured - a.featured));
  const picks = pool.slice(0, 4);
  const note = `Curated for a ${occasion?.toLowerCase() || 'special'} occasion, within your ₹${budget || '—'} budget.`;
  return { picks, note };
}

export function buildOutfit({ occasion, style, budget, color }) {
  const perSlot = Math.max(Math.floor((Number(budget) || 5000) / 4), 300);
  const matchColor = (p) => !color || color === 'Any' || (p.colors || []).some((c) => c.toLowerCase().includes(color.toLowerCase())) || !p.colors?.length;

  const dress = PRODUCTS.filter((p) => p.category === 'fashion' && matchColor(p) && p.salePrice <= perSlot * 1.6)
    .sort((a, b) => b.rating - a.rating)[0];
  const shoes = PRODUCTS.filter((p) => p.category === 'footwear' && matchColor(p))
    .sort((a, b) => b.rating - a.rating)[0];
  const bag = PRODUCTS.filter((p) => p.category === 'accessories' && p.tags?.includes('bag') && matchColor(p))
    .sort((a, b) => b.rating - a.rating)[0];
  const accessory = PRODUCTS.filter((p) => p.category === 'accessories' && !p.tags?.includes('bag'))
    .sort((a, b) => b.rating - a.rating)[0];

  const items = [dress, shoes, bag, accessory].filter(Boolean);
  const total = items.reduce((s, p) => s + p.salePrice, 0);
  const note = `A ${style?.toLowerCase() || 'polished'} look for ${occasion?.toLowerCase() || 'your day'}${color && color !== 'Any' ? ` in ${color.toLowerCase()} tones` : ''}, totalling ₹${total.toLocaleString('en-IN')}.`;
  return { items, note };
}

export function compareProducts(products) {
  if (products.length < 2) return { winner: null, note: 'Add another product to compare.' };
  const scored = products.map((p) => ({
    p,
    score: p.rating * 2 - p.price / 1000 + (p.bestseller ? 1 : 0) + (p.discount / 20),
  }));
  scored.sort((a, b) => b.score - a.score);
  const winner = scored[0].p;
  const cheapest = [...products].sort((a, b) => a.salePrice - b.salePrice)[0];
  const highestRated = [...products].sort((a, b) => b.rating - a.rating)[0];
  let note = `${winner.name} offers the strongest overall balance of rating, price and value.`;
  if (cheapest.id !== winner.id) note += ` ${cheapest.name} is the most budget-friendly option.`;
  if (highestRated.id !== winner.id && highestRated.id !== cheapest.id) note += ` ${highestRated.name} has the highest customer rating.`;
  return { winner, note };
}

export function adminInsights(products, orders) {
  const insights = [];
  const byCategory = {};
  products.forEach((p) => { byCategory[p.category] = (byCategory[p.category] || 0) + (p.reviews || 0); });
  const topCategory = Object.entries(byCategory).sort((a, b) => b[1] - a[1])[0];
  if (topCategory) insights.push(`${topCategory[0].charAt(0).toUpperCase() + topCategory[0].slice(1)} is your highest-engagement category based on review volume.`);

  const lowStock = products.filter((p) => p.stock <= 15);
  if (lowStock.length) insights.push(`${lowStock.length} product${lowStock.length > 1 ? 's' : ''} ${lowStock.length > 1 ? 'have' : 'has'} low stock and may need restocking soon.`);

  const bestByOrders = {};
  orders.forEach((o) => o.items.forEach((i) => { bestByOrders[i.id] = (bestByOrders[i.id] || 0) + i.qty; }));
  const topSellerId = Object.entries(bestByOrders).sort((a, b) => b[1] - a[1])[0];
  if (topSellerId) {
    const prod = products.find((p) => p.id === Number(topSellerId[0]));
    if (prod) insights.push(`Your top-selling product this month is ${prod.name}.`);
  } else {
    insights.push('Place a few demo orders to unlock sales-based insights.');
  }

  const highViewLowBuy = products.filter((p) => p.rating >= 4.5 && !bestByOrders[p.id]);
  if (highViewLowBuy.length) insights.push(`Consider promoting well-rated products with few purchases, like ${highViewLowBuy[0].name}.`);

  return insights;
}
