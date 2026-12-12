import { Link } from 'react-router-dom';
import { Sparkles, Instagram, Facebook, Twitter } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <div className="nav-logo" style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--rose-deep)', fontFamily: 'var(--serif)', fontSize: '1.3rem', marginBottom: 10 }}>
            <Sparkles size={17} /> ShopEasy
          </div>
          <p style={{ maxWidth: 260 }}>Shop beautifully. Shop smarter. A curated, soft-luxury shopping experience.</p>
          <div style={{ display: 'flex', gap: 10, marginTop: 16 }}>
            <span className="footer-social"><Instagram size={16} /></span>
            <span className="footer-social"><Facebook size={16} /></span>
            <span className="footer-social"><Twitter size={16} /></span>
          </div>
        </div>
        <div>
          <h5>Shop</h5>
          <Link to="/products">All Products</Link>
          <Link to="/categories">Categories</Link>
          <Link to="/offers">Offers</Link>
          <Link to="/wishlist">Wishlist</Link>
        </div>
        <div>
          <h5>Account</h5>
          <Link to="/profile">My Account</Link>
          <Link to="/orders">My Orders</Link>
          <Link to="/tracking">Track Order</Link>
          <Link to="/login">Login / Signup</Link>
        </div>
        <div>
          <h5>AI Tools</h5>
          <Link to="/gift-finder">Gift Finder</Link>
          <Link to="/style-advisor">Style Advisor</Link>
          <Link to="/compare">Compare Products</Link>
          <Link to="/about">About Us</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/admin">Admin Dashboard</Link>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} ShopEasy. Made for demo & educational purposes.</span>
      </div>
      <style>{`
        .footer { background: var(--bg-alt); border-top: 1px solid var(--line); padding: 64px 0 0; margin-top: 60px; }
        .footer-grid { display: grid; grid-template-columns: 1.6fr 1fr 1fr 1fr; gap: 32px; padding-bottom: 40px; }
        .footer-grid h5 { font-size: 0.82rem; text-transform: uppercase; letter-spacing: 0.04em; color: var(--text-faint); margin-bottom: 14px; font-family: var(--sans); font-weight: 700; }
        .footer-grid a { display: block; font-size: 0.9rem; color: var(--text-soft); margin-bottom: 10px; }
        .footer-grid a:hover { color: var(--rose-deep); }
        .footer-social { width: 32px; height: 32px; border-radius: 50%; background: var(--surface-tint); display: flex; align-items: center; justify-content: center; }
        .footer-bottom { border-top: 1px solid var(--line); padding: 18px 24px; font-size: 0.8rem; color: var(--text-faint); }
        @media (max-width: 780px) { .footer-grid { grid-template-columns: repeat(2, 1fr); } }
      `}</style>
    </footer>
  );
}
