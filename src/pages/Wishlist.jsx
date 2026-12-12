import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Trash2 } from 'lucide-react';
import { useWishlist } from '../store/hooks';
import { useProducts } from '../store/hooks';
import { useCart } from '../store/hooks';
import { useToast } from '../context/ToastContext';
import { currency } from '../utils/storage';

export default function Wishlist() {
  const { wishlist, removeFromWishlist } = useWishlist();
  const { products } = useProducts();
  const { addToCart } = useCart();
  const { showToast } = useToast();

  const items = products.filter((p) => wishlist.includes(p.id));

  if (!items.length) {
    return (
      <div className="container section" style={{ textAlign: 'center' }}>
        <Heart size={40} color="var(--rose)" style={{ marginBottom: 16 }} />
        <h3>Nothing saved yet. Let's find something you love.</h3>
        <Link to="/products" className="btn btn-primary" style={{ marginTop: 20 }}>Start Shopping</Link>
      </div>
    );
  }

  return (
    <div className="container section" style={{ paddingTop: 40 }}>
      <div className="section-head"><div><h2>My Wishlist</h2><p>{items.length} saved item{items.length !== 1 ? 's' : ''}</p></div></div>
      <div className="grid grid-4">
        {items.map((p) => (
          <div key={p.id} className="card" style={{ padding: 14 }}>
            <Link to={`/product/${p.id}`}><img src={p.image} alt={p.name} style={{ width: '100%', aspectRatio: '3/4', objectFit: 'cover', borderRadius: 'var(--radius-s)', marginBottom: 10 }} /></Link>
            <h4 style={{ fontSize: '0.95rem', marginBottom: 6 }}>{p.name}</h4>
            <strong style={{ color: 'var(--rose-deep)' }}>{currency(p.salePrice)}</strong>
            <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
              <button className="btn btn-primary btn-sm" style={{ flex: 1 }} onClick={() => { addToCart(p); showToast('Moved to cart!'); removeFromWishlist(p.id); }}><ShoppingBag size={14} /> Move to Cart</button>
              <button className="btn btn-ghost btn-sm" onClick={() => removeFromWishlist(p.id)} aria-label="Remove"><Trash2 size={14} /></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
