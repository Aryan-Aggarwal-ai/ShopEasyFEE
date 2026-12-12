import { Link } from 'react-router-dom';
import { Package } from 'lucide-react';
import { useProducts } from '../store/hooks';
import { currency } from '../utils/storage';

export default function Orders() {
  const { orders } = useProducts();

  if (!orders.length) {
    return (
      <div className="container section" style={{ textAlign: 'center' }}>
        <Package size={40} color="var(--rose)" style={{ marginBottom: 16 }} />
        <h3>No orders yet.</h3>
        <Link to="/products" className="btn btn-primary" style={{ marginTop: 20 }}>Start Shopping</Link>
      </div>
    );
  }

  return (
    <div className="container section" style={{ paddingTop: 40 }}>
      <div className="section-head"><div><h2>My Orders</h2><p>{orders.length} order{orders.length !== 1 ? 's' : ''}</p></div></div>
      <div className="order-list">
        {orders.map((o) => (
          <div key={o.id} className="card order-card">
            <div className="order-head">
              <div>
                <strong>{o.id}</strong>
                <span className="order-date">{new Date(o.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
              </div>
              <span className="order-status">{o.status}</span>
            </div>
            <div className="order-items">
              {o.items.map((i, idx) => (
                <div key={idx} className="order-item">
                  <img src={i.image} alt={i.name} />
                  <div><span>{i.name}</span><small>Qty {i.qty}</small></div>
                </div>
              ))}
            </div>
            <div className="order-foot">
              <span>Payment: {o.payment?.toUpperCase()}</span>
              <strong>{currency(o.total)}</strong>
              <Link to="/tracking" className="btn btn-ghost btn-sm">Track Order</Link>
            </div>
          </div>
        ))}
      </div>
      <style>{`
        .order-list { display: flex; flex-direction: column; gap: 20px; }
        .order-card { padding: 20px 24px; }
        .order-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; }
        .order-date { display: block; font-size: 0.78rem; color: var(--text-faint); margin-top: 2px; }
        .order-status { background: var(--blush); color: var(--rose-deep); font-size: 0.78rem; font-weight: 700; padding: 5px 12px; border-radius: 999px; }
        .order-items { display: flex; gap: 14px; overflow-x: auto; padding-bottom: 10px; }
        .order-item { display: flex; gap: 8px; align-items: center; background: var(--surface-tint); padding: 6px 10px 6px 6px; border-radius: 999px; flex-shrink: 0; }
        .order-item img { width: 34px; height: 34px; border-radius: 50%; object-fit: cover; }
        .order-item div { display: flex; flex-direction: column; font-size: 0.78rem; }
        .order-foot { display: flex; align-items: center; gap: 16px; border-top: 1px solid var(--line); padding-top: 14px; margin-top: 6px; font-size: 0.85rem; }
        .order-foot strong { margin-left: auto; color: var(--rose-deep); }
      `}</style>
    </div>
  );
}
