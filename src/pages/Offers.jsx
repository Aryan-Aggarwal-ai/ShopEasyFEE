import { Link } from 'react-router-dom';
import { Tag, Truck, Percent } from 'lucide-react';
import { PRODUCTS, COUPONS } from '../data/products';
import ProductGrid from '../components/ProductGrid';

const ICONS = { WELCOME20: Percent, SAVE10: Tag, FREESHIP: Truck };

export default function Offers() {
  const saleItems = [...PRODUCTS].sort((a, b) => b.discount - a.discount).slice(0, 8);

  return (
    <div className="container section" style={{ paddingTop: 40 }}>
      <div className="offers-hero fade-in">
        <span className="eyebrow" style={{ color: '#fff' }}>A LITTLE SOMETHING SPECIAL</span>
        <h1 style={{ color: '#fff', fontSize: 'clamp(2rem, 4vw, 3rem)' }}>Up to 70% Off</h1>
        <p style={{ color: 'rgba(255,255,255,0.85)', marginTop: 8 }}>Editorial edits, everyday steals.</p>
      </div>

      <div className="section-head"><div><h2>Available Coupons</h2></div></div>
      <div className="grid grid-3" style={{ marginBottom: 60 }}>
        {Object.entries(COUPONS).map(([code, c]) => {
          const Icon = ICONS[code];
          return (
            <div key={code} className="card coupon-card">
              <Icon size={22} color="var(--rose-deep)" />
              <strong>{code}</strong>
              <p>{c.label}</p>
              <Link to="/cart" className="btn btn-ghost btn-sm">Use in Cart</Link>
            </div>
          );
        })}
      </div>

      <div className="section-head"><div><h2>On Sale</h2></div></div>
      <ProductGrid products={saleItems} loading={false} />

      <style>{`
        .offers-hero {
          background: linear-gradient(120deg, var(--rose-deep), var(--mauve)); border-radius: var(--radius-l);
          padding: 56px 40px; text-align: center; margin-bottom: 56px;
        }
        .coupon-card { padding: 24px; display: flex; flex-direction: column; align-items: flex-start; gap: 8px; }
        .coupon-card strong { font-size: 1.05rem; letter-spacing: 0.02em; }
      `}</style>
    </div>
  );
}
