import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, Tag } from 'lucide-react';
import { useCart } from '../store/hooks';
import { useToast } from '../context/ToastContext';
import { COUPONS } from '../data/products';
import { currency } from '../utils/storage';
import CartItem from '../components/CartItem';

export default function Cart() {
  const { cart, subtotal } = useCart();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [code, setCode] = useState('');
  const [applied, setApplied] = useState(null);

  const applyCoupon = (e) => {
    e.preventDefault();
    const coupon = COUPONS[code.trim().toUpperCase()];
    if (coupon) {
      setApplied({ code: code.trim().toUpperCase(), ...coupon });
      showToast('Coupon applied!');
    } else {
      showToast('Invalid coupon.', 'error');
    }
  };

  const discount = applied?.type === 'percent' ? Math.round(subtotal * (applied.value / 100)) : 0;
  const delivery = applied?.type === 'freeship' || subtotal > 1999 ? 0 : 99;
  const tax = Math.round((subtotal - discount) * 0.05);
  const total = subtotal - discount + delivery + tax;

  if (!cart.length) {
    return (
      <div className="container section" style={{ textAlign: 'center' }}>
        <ShoppingBag size={40} color="var(--rose)" style={{ marginBottom: 16 }} />
        <h3>Your cart is waiting for something lovely. ♡</h3>
        <Link to="/products" className="btn btn-primary" style={{ marginTop: 20 }}>Start Shopping</Link>
      </div>
    );
  }

  return (
    <div className="container section" style={{ paddingTop: 40 }}>
      <div className="section-head"><div><h2>Shopping Cart</h2><p>{cart.length} item{cart.length !== 1 ? 's' : ''}</p></div></div>
      <div className="cart-layout">
        <div className="cart-list">
          {cart.map((item) => <CartItem key={item.key} item={item} />)}
          <Link to="/products" className="btn btn-outline" style={{ marginTop: 20 }}>Continue Shopping</Link>
        </div>
        <div className="cart-summary card" style={{ padding: 24 }}>
          <h4 style={{ marginBottom: 16 }}>Order Summary</h4>
          <form onSubmit={applyCoupon} className="coupon-form">
            <input placeholder="Coupon code" value={code} onChange={(e) => setCode(e.target.value)} />
            <button className="btn btn-ghost btn-sm" type="submit"><Tag size={14} /> Apply</button>
          </form>
          {applied && <p style={{ fontSize: '0.8rem', color: 'var(--success)', marginBottom: 12 }}>✓ {applied.code} applied — {applied.label}</p>}
          <div className="summary-row"><span>Subtotal</span><span>{currency(subtotal)}</span></div>
          {discount > 0 && <div className="summary-row" style={{ color: 'var(--success)' }}><span>Discount</span><span>-{currency(discount)}</span></div>}
          <div className="summary-row"><span>Delivery</span><span>{delivery === 0 ? 'Free' : currency(delivery)}</span></div>
          <div className="summary-row"><span>Tax (5%)</span><span>{currency(tax)}</span></div>
          <div className="summary-row summary-total"><span>Total</span><span>{currency(total)}</span></div>
          <button className="btn btn-primary" style={{ width: '100%', marginTop: 16 }} onClick={() => navigate('/checkout')}>Proceed to Checkout</button>
        </div>
      </div>
      <style>{`
        .cart-layout { display: grid; grid-template-columns: 1fr 340px; gap: 40px; align-items: flex-start; }
        .coupon-form { display: flex; gap: 8px; margin-bottom: 16px; }
        .summary-row { display: flex; justify-content: space-between; font-size: 0.9rem; padding: 8px 0; color: var(--text-soft); border-top: 1px solid var(--line); }
        .summary-total { font-weight: 700; color: var(--text); font-size: 1.05rem; }
        @media (max-width: 900px) { .cart-layout { grid-template-columns: 1fr; } }
      `}</style>
    </div>
  );
}
