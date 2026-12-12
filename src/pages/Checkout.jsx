import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Check, MapPin, Truck, CreditCard } from 'lucide-react';
import { useCart } from '../store/hooks';
import { useProducts } from '../store/hooks';
import { useAuth } from '../store/hooks';
import { currency } from '../utils/storage';

const STEPS = ['Delivery Address', 'Delivery', 'Payment'];

export default function Checkout() {
  const { cart, subtotal, clearCart } = useCart();
  const { placeOrder } = useProducts();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [step, setStep] = useState(0);
  const [address, setAddress] = useState({ fullName: user?.name || '', email: user?.email || '', phone: user?.phone || '', address: '', city: '', state: '', pin: '' });
  const [deliveryOption, setDeliveryOption] = useState('standard');
  const [payment, setPayment] = useState('card');
  const [placedOrder, setPlacedOrder] = useState(null);

  const deliveryFee = deliveryOption === 'express' ? 199 : subtotal > 1999 ? 0 : 99;
  const tax = Math.round(subtotal * 0.05);
  const total = subtotal + deliveryFee + tax;

  if (!cart.length && !placedOrder) {
    return (
      <div className="container section" style={{ textAlign: 'center' }}>
        <h3>Your cart is empty.</h3>
        <button className="btn btn-primary" style={{ marginTop: 16 }} onClick={() => navigate('/products')}>Start Shopping</button>
      </div>
    );
  }

  if (placedOrder) {
    return (
      <div className="container section success-screen fade-in">
        <div className="success-icon"><Check size={30} /></div>
        <h2>Your order is on its way to becoming a little moment of joy. ✨</h2>
        <div className="card success-card">
          <div className="summary-row"><span>Order ID</span><strong>{placedOrder.id}</strong></div>
          <div className="summary-row"><span>Total</span><strong>{currency(placedOrder.total)}</strong></div>
          <div className="summary-row"><span>Estimated Delivery</span><strong>{deliveryOption === 'express' ? '1-2 days' : '3-5 days'}</strong></div>
        </div>
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', marginTop: 24 }}>
          <button className="btn btn-primary" onClick={() => navigate('/orders')}>View Orders</button>
          <button className="btn btn-outline" onClick={() => navigate('/products')}>Continue Shopping</button>
        </div>
      </div>
    );
  }

  const next = () => setStep((s) => Math.min(s + 1, STEPS.length - 1));
  const back = () => setStep((s) => Math.max(s - 1, 0));

  const confirmOrder = () => {
    const order = placeOrder({
      items: cart.map((i) => ({ id: i.id, name: i.name, image: i.image, qty: i.qty, price: i.price })),
      address, deliveryOption, payment, total,
    });
    setPlacedOrder(order);
    clearCart();
  };

  return (
    <div className="container section" style={{ paddingTop: 40 }}>
      <div className="checkout-steps">
        {STEPS.map((s, i) => (
          <div key={s} className={`checkout-step ${i === step ? 'active' : ''} ${i < step ? 'done' : ''}`}>
            <span className="step-num">{i < step ? <Check size={13} /> : i + 1}</span>{s}
          </div>
        ))}
      </div>

      <div className="checkout-layout">
        <div className="card checkout-form-card">
          {step === 0 && (
            <>
              <div className="gf-head" style={{ color: 'var(--rose-deep)', marginBottom: 20 }}><MapPin size={20} /><h3 style={{ color: 'var(--text)' }}>Delivery Address</h3></div>
              <div className="grid grid-2">
                <div className="field"><label>Full Name</label><input value={address.fullName} onChange={(e) => setAddress({ ...address, fullName: e.target.value })} required /></div>
                <div className="field"><label>Email</label><input type="email" value={address.email} onChange={(e) => setAddress({ ...address, email: e.target.value })} required /></div>
                <div className="field"><label>Phone</label><input value={address.phone} onChange={(e) => setAddress({ ...address, phone: e.target.value })} required /></div>
                <div className="field"><label>PIN Code</label><input value={address.pin} onChange={(e) => setAddress({ ...address, pin: e.target.value })} required /></div>
              </div>
              <div className="field"><label>Address</label><input value={address.address} onChange={(e) => setAddress({ ...address, address: e.target.value })} required /></div>
              <div className="grid grid-2">
                <div className="field"><label>City</label><input value={address.city} onChange={(e) => setAddress({ ...address, city: e.target.value })} required /></div>
                <div className="field"><label>State</label><input value={address.state} onChange={(e) => setAddress({ ...address, state: e.target.value })} required /></div>
              </div>
              <button className="btn btn-primary" style={{ width: '100%' }} onClick={next} disabled={!address.fullName || !address.address || !address.pin}>Continue to Delivery</button>
            </>
          )}

          {step === 1 && (
            <>
              <div className="gf-head" style={{ color: 'var(--rose-deep)', marginBottom: 20 }}><Truck size={20} /><h3 style={{ color: 'var(--text)' }}>Delivery Options</h3></div>
              {[
                { id: 'standard', label: 'Standard Delivery', desc: '3-5 business days', price: subtotal > 1999 ? 0 : 99 },
                { id: 'express', label: 'Express Delivery', desc: '1-2 business days', price: 199 },
              ].map((opt) => (
                <label key={opt.id} className={`option-tile ${deliveryOption === opt.id ? 'active' : ''}`}>
                  <input type="radio" name="delivery" checked={deliveryOption === opt.id} onChange={() => setDeliveryOption(opt.id)} />
                  <div><strong>{opt.label}</strong><p>{opt.desc}</p></div>
                  <span>{opt.price === 0 ? 'Free' : currency(opt.price)}</span>
                </label>
              ))}
              <div style={{ display: 'flex', gap: 12, marginTop: 20 }}>
                <button className="btn btn-outline" onClick={back}>Back</button>
                <button className="btn btn-primary" style={{ flex: 1 }} onClick={next}>Continue to Payment</button>
              </div>
            </>
          )}

          {step === 2 && (
            <>
              <div className="gf-head" style={{ color: 'var(--rose-deep)', marginBottom: 20 }}><CreditCard size={20} /><h3 style={{ color: 'var(--text)' }}>Payment</h3></div>
              {[
                { id: 'card', label: 'Credit/Debit Card' },
                { id: 'upi', label: 'UPI' },
                { id: 'netbanking', label: 'Net Banking' },
                { id: 'cod', label: 'Cash on Delivery' },
              ].map((opt) => (
                <label key={opt.id} className={`option-tile ${payment === opt.id ? 'active' : ''}`}>
                  <input type="radio" name="payment" checked={payment === opt.id} onChange={() => setPayment(opt.id)} />
                  <strong>{opt.label}</strong>
                </label>
              ))}
              <p style={{ fontSize: '0.78rem', marginTop: 12 }}>This is a frontend demo — no real payment will be processed.</p>
              <div style={{ display: 'flex', gap: 12, marginTop: 20 }}>
                <button className="btn btn-outline" onClick={back}>Back</button>
                <button className="btn btn-primary" style={{ flex: 1 }} onClick={confirmOrder}>Place Order</button>
              </div>
            </>
          )}
        </div>

        <div className="card checkout-summary" style={{ padding: 24 }}>
          <h4 style={{ marginBottom: 16 }}>Order Summary</h4>
          {cart.map((i) => (
            <div key={i.key} className="summary-row"><span>{i.name} × {i.qty}</span><span>{currency(i.price * i.qty)}</span></div>
          ))}
          <div className="summary-row"><span>Subtotal</span><span>{currency(subtotal)}</span></div>
          <div className="summary-row"><span>Delivery</span><span>{deliveryFee === 0 ? 'Free' : currency(deliveryFee)}</span></div>
          <div className="summary-row"><span>Tax</span><span>{currency(tax)}</span></div>
          <div className="summary-row summary-total"><span>Total</span><span>{currency(total)}</span></div>
        </div>
      </div>

      <style>{`
        .checkout-steps { display: flex; gap: 10px; margin-bottom: 32px; flex-wrap: wrap; }
        .checkout-step { display: flex; align-items: center; gap: 8px; font-size: 0.85rem; color: var(--text-faint); font-weight: 600; }
        .checkout-step.active, .checkout-step.done { color: var(--rose-deep); }
        .step-num { width: 24px; height: 24px; border-radius: 50%; background: var(--surface-tint); display: flex; align-items: center; justify-content: center; font-size: 0.75rem; }
        .checkout-step.active .step-num, .checkout-step.done .step-num { background: var(--rose-deep); color: #fff; }
        .checkout-layout { display: grid; grid-template-columns: 1fr 340px; gap: 32px; align-items: flex-start; }
        .checkout-form-card { padding: 28px; }
        .option-tile { display: flex; align-items: center; gap: 14px; border: 1.5px solid var(--line); border-radius: var(--radius-m); padding: 14px 18px; margin-bottom: 12px; cursor: pointer; }
        .option-tile.active { border-color: var(--rose-deep); background: var(--blush); }
        .option-tile input { width: auto; accent-color: var(--rose-deep); }
        .option-tile div { flex: 1; }
        .option-tile p { font-size: 0.78rem; }
        .success-screen { text-align: center; max-width: 480px; margin: 0 auto; }
        .success-icon { width: 60px; height: 60px; border-radius: 50%; background: var(--success); color: #fff; display: flex; align-items: center; justify-content: center; margin: 0 auto 20px; }
        .success-card { padding: 20px 24px; margin-top: 24px; text-align: left; }
        @media (max-width: 900px) { .checkout-layout { grid-template-columns: 1fr; } }
      `}</style>
    </div>
  );
}
