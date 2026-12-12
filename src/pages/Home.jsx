import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Star } from 'lucide-react';
import { CATEGORIES, PRODUCTS } from '../data/products';
import CategoryCard from '../components/CategoryCard';
import ProductGrid from '../components/ProductGrid';
import AIRecommendations from '../components/AIRecommendations';
import { currency } from '../utils/storage';

export default function Home() {
  const trending = PRODUCTS.filter((p) => p.featured).slice(0, 4);
  const newArrivals = PRODUCTS.filter((p) => p.tags?.includes('new')).slice(0, 4);
  const bestSellers = PRODUCTS.filter((p) => p.bestseller).slice(0, 4);

  return (
    <div>
      {/* HERO */}
      <section className="hero">
        <div className="container hero-inner">
          <div className="hero-copy fade-in">
            <span className="hero-mark">✦</span>
            <h1>Find Something<br />Beautiful.</h1>
            <p className="hero-sub">Discover curated styles, everyday essentials and personalized picks — all in one place.</p>
            <div className="hero-actions">
              <Link to="/products" className="btn btn-primary">Shop Now <ArrowRight size={16} /></Link>
              <Link to="/categories" className="btn btn-outline">Explore Collection</Link>
            </div>
          </div>
          <div className="hero-visual fade-in">
            <img src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&q=80&auto=format&fit=crop" alt="Model in soft-toned fashion editorial" />
            <span className="hero-blob" />
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <div><h2>Shop by Category</h2><p>Six curated worlds, one seamless wardrobe.</p></div>
          </div>
          <div className="grid grid-3">
            {CATEGORIES.map((c) => <CategoryCard key={c.id} category={c} />)}
          </div>
        </div>
      </section>

      {/* TRENDING */}
      <section className="section" style={{ background: 'var(--bg-alt)' }}>
        <div className="container">
          <div className="section-head">
            <div><span className="eyebrow">✨ TRENDING NOW</span><h2>What everyone's adding to cart</h2></div>
            <Link to="/products" className="btn btn-ghost btn-sm">View All</Link>
          </div>
          <ProductGrid products={trending} loading={false} />
        </div>
      </section>

      {/* AI RECOMMENDATIONS */}
      <AIRecommendations limit={4} />

      {/* NEW ARRIVALS */}
      <section className="section" style={{ background: 'var(--bg-alt)' }}>
        <div className="container">
          <div className="section-head">
            <div><h2>New In</h2><p>Fresh arrivals, straight off the rack.</p></div>
            <Link to="/products" className="btn btn-ghost btn-sm">View All</Link>
          </div>
          <ProductGrid products={newArrivals} loading={false} />
        </div>
      </section>

      {/* BEST SELLERS */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <div><span className="eyebrow"><Star size={12} style={{ verticalAlign: '-1px' }} /> MOST LOVED</span><h2>Best sellers, loved on repeat</h2></div>
            <Link to="/products" className="btn btn-ghost btn-sm">View All</Link>
          </div>
          <ProductGrid products={bestSellers} loading={false} />
        </div>
      </section>

      {/* SALE BANNER */}
      <section className="container">
        <div className="sale-banner fade-in">
          <div>
            <span className="eyebrow" style={{ color: '#fff' }}>A LITTLE SOMETHING SPECIAL</span>
            <h2>Up to 70% Off</h2>
            <Link to="/offers" className="btn" style={{ background: '#fff', color: 'var(--rose-deep)', marginTop: 18 }}>Shop Sale</Link>
          </div>
        </div>
      </section>

      <style>{`
        .hero { padding: 56px 0 88px; overflow: hidden; }
        .hero-inner { display: grid; grid-template-columns: 1fr 0.9fr; align-items: center; gap: 40px; }
        .hero-mark { color: var(--rose-deep); font-size: 1.4rem; }
        .hero-copy h1 { font-size: clamp(2.4rem, 5vw, 4rem); margin-top: 10px; }
        .hero-sub { max-width: 42ch; margin-top: 18px; font-size: 1.02rem; }
        .hero-actions { display: flex; gap: 14px; margin-top: 30px; flex-wrap: wrap; }
        .hero-visual { position: relative; }
        .hero-visual img { border-radius: var(--radius-l); aspect-ratio: 4/5; object-fit: cover; box-shadow: var(--shadow-lift); position: relative; z-index: 2; }
        .hero-blob { position: absolute; width: 90%; height: 90%; background: var(--blush); border-radius: var(--radius-l); top: 24px; left: 24px; z-index: 1; }
        .sale-banner {
          background: linear-gradient(120deg, var(--rose-deep), var(--mauve));
          border-radius: var(--radius-l); padding: 64px 48px; margin-bottom: 88px; color: #fff; text-align: center;
        }
        .sale-banner h2 { color: #fff; font-size: clamp(2rem, 4vw, 3rem); margin-top: 10px; }
        @media (max-width: 900px) {
          .hero-inner { grid-template-columns: 1fr; }
          .hero-visual { order: -1; max-width: 380px; margin: 0 auto; }
        }
      `}</style>
    </div>
  );
}
