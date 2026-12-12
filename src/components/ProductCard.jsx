import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import Rating from './Rating';
import { useWishlist } from '../store/hooks';
import { useCart } from '../store/hooks';
import { useToast } from '../context/ToastContext';
import { currency } from '../utils/storage';

export default function ProductCard({ product }) {
  const { isWishlisted, toggleWishlist } = useWishlist();
  const { addToCart } = useCart();
  const { showToast } = useToast();
  const wished = isWishlisted(product.id);

  const handleWishlist = (e) => {
    e.preventDefault();
    const added = toggleWishlist(product.id);
    showToast(added ? 'Added to wishlist!' : 'Removed from wishlist', added ? 'wishlist' : 'success');
  };

  const handleAdd = (e) => {
    e.preventDefault();
    addToCart(product);
    showToast('Added to cart!');
  };

  return (
    <Link to={`/product/${product.id}`} className="product-card fade-in">
      <div className="pc-image">
        <img src={product.image} alt={product.name} loading="lazy" />
        <div className="pc-badges">
          {product.tags?.includes('new') && <span className="badge badge-new">NEW</span>}
          {product.discount > 0 && <span className="badge badge-sale">-{product.discount}%</span>}
        </div>
        <button className="pc-heart" onClick={handleWishlist} aria-label="Toggle wishlist">
          <Heart size={17} fill={wished ? 'var(--rose-deep)' : 'none'} stroke={wished ? 'var(--rose-deep)' : 'var(--text)'} />
        </button>
        <button className="btn btn-ghost btn-sm pc-add" onClick={handleAdd}>Add to Cart</button>
      </div>
      <div className="pc-body">
        <span className="pc-brand">{product.brand}</span>
        <h4 className="pc-name">{product.name}</h4>
        <Rating value={product.rating} count={product.reviews} />
        <div className="pc-price">
          <span className="pc-sale">{currency(product.salePrice)}</span>
          {product.discount > 0 && <span className="pc-orig">{currency(product.price)}</span>}
        </div>
      </div>
      <style>{`
        .product-card { display: block; }
        .pc-image {
          position: relative; border-radius: var(--radius-m); overflow: hidden;
          aspect-ratio: 3/4; background: var(--surface-tint); margin-bottom: 12px;
        }
        .pc-image img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.5s ease; }
        .product-card:hover .pc-image img { transform: scale(1.06); }
        .pc-badges { position: absolute; top: 10px; left: 10px; display: flex; gap: 6px; }
        .pc-heart {
          position: absolute; top: 8px; right: 8px; width: 34px; height: 34px;
          border-radius: 50%; background: rgba(255,253,249,0.9); border: none;
          display: flex; align-items: center; justify-content: center;
          box-shadow: var(--shadow-soft);
        }
        .pc-add {
          position: absolute; bottom: 10px; left: 10px; right: 10px;
          opacity: 0; transform: translateY(6px); transition: all 0.2s ease;
          backdrop-filter: blur(6px);
        }
        .product-card:hover .pc-add { opacity: 1; transform: translateY(0); }
        .pc-brand { font-size: 0.72rem; color: var(--text-faint); font-weight: 600; text-transform: uppercase; letter-spacing: 0.04em; }
        .pc-name { font-size: 0.98rem; margin: 3px 0 6px; font-weight: 500; }
        .pc-price { margin-top: 6px; display: flex; align-items: baseline; gap: 8px; }
        .pc-sale { font-weight: 700; color: var(--rose-deep); }
        .pc-orig { font-size: 0.82rem; color: var(--text-faint); text-decoration: line-through; }
      `}</style>
    </Link>
  );
}
