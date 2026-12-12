import { useEffect, useMemo, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Heart, Sparkles, Minus, Plus, Check } from 'lucide-react';
import { useProducts } from '../store/hooks';
import { useCart } from '../store/hooks';
import { useWishlist } from '../store/hooks';
import { useToast } from '../context/ToastContext';
import { useAuth } from '../store/hooks';
import Rating from '../components/Rating';
import ReviewCard from '../components/ReviewCard';
import ProductGrid from '../components/ProductGrid';
import { currency } from '../utils/storage';
import { summarizeReviews } from '../utils/ai';

const ASSISTANT_QUESTIONS = [
  'Is this good for daily use?',
  'What can I pair this with?',
  'Is this worth the price?',
  'Which size should I consider?',
];

function assistantAnswer(product, question) {
  const q = question.toLowerCase();
  if (q.includes('daily')) return `${product.name} is rated ${product.rating}/5 by ${product.reviews} buyers, and the material described (${product.description.split('.')[0].toLowerCase()}) suggests it holds up well for regular wear.`;
  if (q.includes('pair')) return `This pairs nicely with neutral tones from our ${product.category === 'fashion' ? 'accessories and footwear' : 'fashion'} range — try browsing "Curated Just For You" on the homepage for matching picks.`;
  if (q.includes('worth')) return `At ${currency(product.salePrice)} (${product.discount}% off ${currency(product.price)}), with a ${product.rating}★ average, it sits in good value territory compared to similar-rated items in ${product.category}.`;
  if (q.includes('size')) return product.sizes?.length ? `Available sizes are ${product.sizes.join(', ')}. Based on reviewer feedback, consider sizing up if you prefer a relaxed fit.` : 'This product doesn\'t require a size selection.';
  return `Great question about ${product.name} — based on its ${product.rating}★ rating and ${product.reviews} reviews, it's a well-regarded pick in ${product.category}.`;
}

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { products, trackView, reviews, addReview } = useProducts();
  const { addToCart } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();
  const { showToast } = useToast();
  const { user } = useAuth();

  const product = products.find((p) => p.id === Number(id));
  const [size, setSize] = useState(product?.sizes?.[0] || null);
  const [color, setColor] = useState(product?.colors?.[0] || null);
  const [qty, setQty] = useState(1);
  const [chat, setChat] = useState([]);
  const [reviewForm, setReviewForm] = useState({ rating: 5, text: '' });

  useEffect(() => {
    if (product) trackView(product.id);
    window.scrollTo(0, 0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const productReviews = reviews[product?.id] || [];
  const summary = useMemo(() => summarizeReviews(productReviews), [productReviews]);

  const similar = useMemo(() => products.filter((p) => p.category === product?.category && p.id !== product?.id).slice(0, 4), [products, product]);

  if (!product) {
    return (
      <div className="container section" style={{ textAlign: 'center' }}>
        <h3>Product not found.</h3>
        <Link to="/products" className="btn btn-primary" style={{ marginTop: 16 }}>Continue Shopping</Link>
      </div>
    );
  }

  const wished = isWishlisted(product.id);

  const handleAddToCart = (buyNow = false) => {
    addToCart(product, { size, color, qty });
    showToast('Added to cart!');
    if (buyNow) navigate('/checkout');
  };

  const askAssistant = (q) => {
    setChat((c) => [...c, { q, a: assistantAnswer(product, q) }]);
  };

  const submitReview = (e) => {
    e.preventDefault();
    if (!reviewForm.text.trim()) return;
    addReview(product.id, { name: user?.name || 'Guest Shopper', rating: reviewForm.rating, text: reviewForm.text });
    setReviewForm({ rating: 5, text: '' });
    showToast('Review submitted — thank you!');
  };

  return (
    <div className="container section" style={{ paddingTop: 40 }}>
      <div className="pd-layout">
        <div className="pd-gallery">
          <img src={product.image} alt={product.name} className="pd-main-img" />
          <div className="pd-thumbs">
            {[product.image, product.image, product.image].map((img, i) => (
              <img key={i} src={img} alt="" className="pd-thumb" />
            ))}
          </div>
        </div>

        <div className="pd-info">
          <span className="pc-brand">{product.brand}</span>
          <h1 className="pd-name">{product.name}</h1>
          <Rating value={product.rating} count={product.reviews} />
          <div className="pc-price" style={{ margin: '16px 0' }}>
            <span className="pc-sale" style={{ fontSize: '1.5rem' }}>{currency(product.salePrice)}</span>
            {product.discount > 0 && <><span className="pc-orig">{currency(product.price)}</span><span className="badge badge-sale">-{product.discount}%</span></>}
          </div>
          <p>{product.description}</p>

          {product.sizes?.length > 0 && (
            <div className="pd-option">
              <label>Size</label>
              <div className="pd-swatches">
                {product.sizes.map((s) => (
                  <button key={s} className={`pd-swatch ${size === s ? 'active' : ''}`} onClick={() => setSize(s)}>{s}</button>
                ))}
              </div>
            </div>
          )}
          {product.colors?.length > 0 && (
            <div className="pd-option">
              <label>Color</label>
              <div className="pd-swatches">
                {product.colors.map((c) => (
                  <button key={c} className={`pd-swatch ${color === c ? 'active' : ''}`} onClick={() => setColor(c)}>{c}</button>
                ))}
              </div>
            </div>
          )}

          <div className="pd-option">
            <label>Quantity</label>
            <div className="ci-qty" style={{ width: 'fit-content' }}>
              <button onClick={() => setQty(Math.max(1, qty - 1))}><Minus size={14} /></button>
              <span>{qty}</span>
              <button onClick={() => setQty(qty + 1)}><Plus size={14} /></button>
            </div>
          </div>

          <p style={{ fontSize: '0.85rem', color: product.stock > 0 ? 'var(--success)' : 'var(--error)', fontWeight: 600, margin: '14px 0' }}>
            {product.stock > 0 ? `✓ In stock (${product.stock} available)` : 'Out of stock'}
          </p>

          <div className="pd-actions">
            <button className="btn btn-primary" disabled={!product.stock} onClick={() => handleAddToCart(false)}>Add to Cart</button>
            <button className="btn btn-outline" disabled={!product.stock} onClick={() => handleAddToCart(true)}>Buy Now</button>
            <button className="btn btn-ghost" onClick={() => { toggleWishlist(product.id); showToast(wished ? 'Removed from wishlist' : 'Added to wishlist!', wished ? 'success' : 'wishlist'); }}>
              <Heart size={16} fill={wished ? 'var(--rose-deep)' : 'none'} /> Wishlist
            </button>
          </div>

          <div className="pd-specs">
            <h5>Specifications</h5>
            <div className="pd-spec-row"><span>Category</span><span>{product.category}</span></div>
            <div className="pd-spec-row"><span>Brand</span><span>{product.brand}</span></div>
            <div className="pd-spec-row"><span>SKU</span><span>SE-{product.id.toString().padStart(4, '0')}</span></div>
          </div>
        </div>
      </div>

      {/* AI PRODUCT ASSISTANT */}
      <div className="pd-ai card" style={{ padding: 24, marginTop: 48 }}>
        <div className="gf-head" style={{ color: 'var(--rose-deep)', marginBottom: 16 }}>
          <Sparkles size={20} />
          <h3 style={{ color: 'var(--text)', fontSize: '1.15rem' }}>AI Product Assistant</h3>
        </div>
        <div className="pd-ai-chips">
          {ASSISTANT_QUESTIONS.map((q) => <button key={q} className="compare-chip" onClick={() => askAssistant(q)}>{q}</button>)}
        </div>
        {chat.map((c, i) => (
          <div key={i} className="pd-ai-answer fade-in">
            <p className="pd-ai-q">“{c.q}”</p>
            <p className="pd-ai-a"><Sparkles size={13} style={{ verticalAlign: '-2px', marginRight: 4, color: 'var(--rose-deep)' }} />{c.a}</p>
          </div>
        ))}
      </div>

      {/* AI REVIEW SUMMARY + REVIEWS */}
      <div className="pd-reviews">
        <div className="pd-review-summary card" style={{ padding: 24 }}>
          <div className="gf-head" style={{ color: 'var(--rose-deep)', marginBottom: 12 }}>
            <Sparkles size={18} />
            <h4 style={{ color: 'var(--text)' }}>AI Review Summary</h4>
          </div>
          <div className="pd-summary-score">{product.rating.toFixed(1)} / 5</div>
          <p style={{ marginBottom: 12 }}><strong style={{ color: 'var(--text)' }}>Overall sentiment: </strong>{summary.sentiment}</p>
          {summary.positives.length > 0 && (
            <div style={{ marginBottom: 10 }}>
              <strong style={{ color: 'var(--text)', fontSize: '0.85rem' }}>Customers love:</strong>
              {summary.positives.map((p) => <div key={p} className="pd-summary-line"><Check size={13} color="var(--success)" /> {p}</div>)}
            </div>
          )}
          {summary.concerns.length > 0 && (
            <div>
              <strong style={{ color: 'var(--text)', fontSize: '0.85rem' }}>Common concerns:</strong>
              {summary.concerns.map((c) => <div key={c} className="pd-summary-line">• {c}</div>)}
            </div>
          )}
        </div>

        <div className="pd-review-list">
          <h4 style={{ marginBottom: 12 }}>Reviews & Ratings ({productReviews.length})</h4>
          <form onSubmit={submitReview} className="pd-review-form">
            <select value={reviewForm.rating} onChange={(e) => setReviewForm({ ...reviewForm, rating: Number(e.target.value) })} style={{ width: 110 }}>
              {[5, 4, 3, 2, 1].map((r) => <option key={r} value={r}>{r} stars</option>)}
            </select>
            <input placeholder="Share your experience..." value={reviewForm.text} onChange={(e) => setReviewForm({ ...reviewForm, text: e.target.value })} />
            <button className="btn btn-primary btn-sm" type="submit">Post</button>
          </form>
          {productReviews.map((r) => <ReviewCard key={r.id} review={r} />)}
        </div>
      </div>

      {/* SIMILAR / RECENTLY VIEWED */}
      <div className="section-head" style={{ marginTop: 56 }}>
        <div><h2>You May Also Like</h2></div>
      </div>
      <ProductGrid products={similar} loading={false} />

      <style>{`
        .pd-layout { display: grid; grid-template-columns: 1fr 1fr; gap: 48px; }
        .pd-main-img { width: 100%; aspect-ratio: 4/5; object-fit: cover; border-radius: var(--radius-l); margin-bottom: 14px; }
        .pd-thumbs { display: flex; gap: 10px; }
        .pd-thumb { width: 70px; height: 70px; object-fit: cover; border-radius: var(--radius-s); border: 2px solid var(--line); cursor: pointer; }
        .pd-name { font-size: 1.8rem; margin: 6px 0 10px; }
        .pd-option { margin: 18px 0; }
        .pd-option label { margin-bottom: 8px; }
        .pd-swatches { display: flex; flex-wrap: wrap; gap: 8px; }
        .pd-swatch { border: 1.5px solid var(--line); background: var(--surface); padding: 8px 16px; border-radius: 999px; font-size: 0.82rem; }
        .pd-swatch.active { border-color: var(--rose-deep); background: var(--blush); font-weight: 700; }
        .pd-actions { display: flex; gap: 12px; flex-wrap: wrap; margin: 20px 0; }
        .pd-specs { border-top: 1px solid var(--line); padding-top: 16px; }
        .pd-specs h5 { font-size: 0.85rem; margin-bottom: 10px; }
        .pd-spec-row { display: flex; justify-content: space-between; font-size: 0.85rem; padding: 6px 0; color: var(--text-soft); text-transform: capitalize; }
        .pd-ai-chips { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 16px; }
        .pd-ai-answer { background: var(--surface-tint); border-radius: var(--radius-m); padding: 14px 16px; margin-top: 10px; }
        .pd-ai-q { font-style: italic; font-size: 0.85rem; margin-bottom: 6px; }
        .pd-ai-a { font-size: 0.88rem; color: var(--text); }
        .pd-reviews { display: grid; grid-template-columns: 1fr 1.6fr; gap: 32px; margin-top: 48px; }
        .pd-summary-score { font-family: var(--serif); font-size: 2rem; color: var(--rose-deep); }
        .pd-summary-line { font-size: 0.85rem; color: var(--text-soft); display: flex; align-items: center; gap: 6px; margin-top: 6px; text-transform: capitalize; }
        .pd-review-form { display: flex; gap: 8px; margin-bottom: 20px; }
        @media (max-width: 900px) {
          .pd-layout, .pd-reviews { grid-template-columns: 1fr; }
        }
      `}</style>
    </div>
  );
}
