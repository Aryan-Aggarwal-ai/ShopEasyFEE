import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, Heart, ShoppingBag, User, Menu, X, Sun, Moon, Sparkles } from 'lucide-react';
import { useWishlist } from '../store/hooks';
import { useCart } from '../store/hooks';
import { useTheme } from '../store/hooks';
import { useAuth } from '../store/hooks';

const LINKS = [
  { to: '/', label: 'Home' },
  { to: '/products', label: 'Shop' },
  { to: '/categories', label: 'Categories' },
  { to: '/offers', label: 'Offers' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const { wishlist } = useWishlist();
  const { cart } = useCart();
  const { theme, toggleTheme } = useTheme();
  const { user } = useAuth();
  const navigate = useNavigate();

  const submitSearch = (e) => {
    e.preventDefault();
    if (query.trim()) navigate(`/products?search=${encodeURIComponent(query.trim())}`);
    setOpen(false);
  };

  return (
    <header className="navbar">
      <div className="container nav-inner">
        <Link to="/" className="nav-logo">
          <Sparkles size={18} />
          <span>ShopEasy</span>
        </Link>

        <nav className="nav-links desktop-only">
          {LINKS.map((l) => <Link key={l.to} to={l.to}>{l.label}</Link>)}
        </nav>

        <form className="nav-search desktop-only" onSubmit={submitSearch}>
          <Search size={16} />
          <input placeholder="Search for products..." value={query} onChange={(e) => setQuery(e.target.value)} />
        </form>

        <div className="nav-actions">
          <button className="nav-icon-btn desktop-only" onClick={toggleTheme} aria-label="Toggle theme">
            {theme === 'light' ? <Moon size={19} /> : <Sun size={19} />}
          </button>
          <Link to="/wishlist" className="nav-icon-btn" aria-label="Wishlist">
            <Heart size={19} />
            {wishlist.length > 0 && <span className="badge-count">{wishlist.length}</span>}
          </Link>
          <Link to="/cart" className="nav-icon-btn" aria-label="Cart">
            <ShoppingBag size={19} />
            {cart.length > 0 && <span className="badge-count">{cart.reduce((s, i) => s + i.qty, 0)}</span>}
          </Link>
          <Link to={user ? '/profile' : '/login'} className="nav-icon-btn desktop-only" aria-label="Profile">
            <User size={19} />
          </Link>
          <button className="nav-icon-btn mobile-only" onClick={() => setOpen(!open)} aria-label="Menu">
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="nav-mobile fade-in">
          <form className="nav-search" onSubmit={submitSearch}>
            <Search size={16} />
            <input placeholder="Search for products..." value={query} onChange={(e) => setQuery(e.target.value)} />
          </form>
          {LINKS.map((l) => <Link key={l.to} to={l.to} onClick={() => setOpen(false)}>{l.label}</Link>)}
          <Link to={user ? '/profile' : '/login'} onClick={() => setOpen(false)}>{user ? 'My Profile' : 'Login'}</Link>
          <button className="nav-icon-btn" onClick={toggleTheme} style={{ alignSelf: 'flex-start' }}>
            {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />} Toggle theme
          </button>
        </div>
      )}

      <style>{`
        .navbar { position: sticky; top: 0; z-index: 500; background: var(--bg-alt); border-bottom: 1px solid var(--line); }
        .nav-inner { display: flex; align-items: center; gap: 24px; height: 72px; }
        .nav-logo { display: flex; align-items: center; gap: 6px; font-family: var(--serif); font-size: 1.35rem; color: var(--rose-deep); flex-shrink: 0; }
        .nav-links { display: flex; gap: 22px; font-size: 0.9rem; font-weight: 500; flex-shrink: 0; }
        .nav-links a:hover { color: var(--rose-deep); }
        .nav-search {
          flex: 1; display: flex; align-items: center; gap: 8px; background: var(--surface-tint);
          border-radius: 999px; padding: 10px 16px; color: var(--text-faint); max-width: 380px;
        }
        .nav-search input { border: none; background: transparent; padding: 0; width: 100%; font-size: 0.88rem; }
        .nav-search input:focus { border: none; }
        .nav-actions { display: flex; align-items: center; gap: 6px; margin-left: auto; }
        .nav-icon-btn { position: relative; width: 40px; height: 40px; display: flex; align-items: center; justify-content: center; border-radius: 50%; background: transparent; border: none; color: var(--text); }
        .nav-icon-btn:hover { background: var(--surface-tint); }
        .mobile-only { display: none; }
        .nav-mobile { display: flex; flex-direction: column; gap: 16px; padding: 16px 24px 24px; border-top: 1px solid var(--line); font-size: 0.95rem; }
        @media (max-width: 900px) {
          .desktop-only { display: none; }
          .mobile-only { display: flex; }
        }
      `}</style>
    </header>
  );
}
