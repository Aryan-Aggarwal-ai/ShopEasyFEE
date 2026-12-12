import { Link } from 'react-router-dom';
import { Minus, Plus, Trash2 } from 'lucide-react';
import { useCart } from '../store/hooks';
import { currency } from '../utils/storage';

export default function CartItem({ item }) {
  const { updateQty, removeFromCart } = useCart();

  return (
    <div className="cart-item">
      <Link to={`/product/${item.id}`}><img src={item.image} alt={item.name} /></Link>
      <div className="ci-info">
        <Link to={`/product/${item.id}`}><h4>{item.name}</h4></Link>
        <p>{item.size && `Size: ${item.size}`} {item.color && `· Color: ${item.color}`}</p>
        <strong>{currency(item.price)}</strong>
      </div>
      <div className="ci-qty">
        <button onClick={() => updateQty(item.key, item.qty - 1)}><Minus size={14} /></button>
        <span>{item.qty}</span>
        <button onClick={() => updateQty(item.key, item.qty + 1)}><Plus size={14} /></button>
      </div>
      <div className="ci-total">{currency(item.price * item.qty)}</div>
      <button className="ci-remove" onClick={() => removeFromCart(item.key)} aria-label="Remove"><Trash2 size={16} /></button>
      <style>{`
        .cart-item { display: grid; grid-template-columns: 76px 1fr auto auto 32px; gap: 16px; align-items: center; padding: 18px 0; border-bottom: 1px solid var(--line); }
        .cart-item img { width: 76px; height: 76px; object-fit: cover; border-radius: var(--radius-s); }
        .ci-info h4 { font-size: 0.95rem; margin-bottom: 4px; }
        .ci-info p { font-size: 0.78rem; margin-bottom: 4px; }
        .ci-info strong { color: var(--rose-deep); font-size: 0.88rem; }
        .ci-qty { display: flex; align-items: center; gap: 10px; background: var(--surface-tint); border-radius: 999px; padding: 6px 12px; }
        .ci-qty button { background: none; border: none; display: flex; }
        .ci-total { font-weight: 700; white-space: nowrap; }
        .ci-remove { background: none; border: none; color: var(--error); }
        @media (max-width: 620px) {
          .cart-item { grid-template-columns: 60px 1fr; grid-template-rows: auto auto; }
          .ci-qty, .ci-total, .ci-remove { grid-column: 2; }
        }
      `}</style>
    </div>
  );
}
