import { useState } from 'react';
import { Check, MapPin } from 'lucide-react';
import { useProducts } from '../store/hooks';

const STAGES = ['Ordered', 'Confirmed', 'Packed', 'Shipped', 'Out for Delivery', 'Delivered'];

export default function Tracking() {
  const { orders } = useProducts();
  const latest = orders[0];
  const [pin, setPin] = useState('');
  const [result, setResult] = useState(null);

  const checkPin = (e) => {
    e.preventDefault();
    if (pin.length !== 6) return setResult({ ok: false });
    const available = Number(pin[pin.length - 1]) % 2 === 0; // demo logic
    setResult({ ok: available });
  };

  const currentIndex = latest ? STAGES.indexOf(latest.status) : -1;

  return (
    <div className="container section" style={{ paddingTop: 40 }}>
      <div className="section-head"><div><h2>Order Tracking</h2><p>Follow your order from our doorstep to yours.</p></div></div>

      {latest ? (
        <div className="card" style={{ padding: 28, marginBottom: 48 }}>
          <p style={{ marginBottom: 20 }}>Tracking order <strong style={{ color: 'var(--text)' }}>{latest.id}</strong></p>
          <div className="timeline">
            {STAGES.map((s, i) => (
              <div key={s} className={`timeline-step ${i <= currentIndex ? 'done' : ''}`}>
                <span className="timeline-dot">{i <= currentIndex ? <Check size={13} /> : i + 1}</span>
                <span className="timeline-label">{s}</span>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <p style={{ marginBottom: 48 }}>You don't have any orders to track yet.</p>
      )}

      <div className="card" style={{ padding: 28, maxWidth: 460 }}>
        <div className="gf-head" style={{ color: 'var(--rose-deep)' }}><MapPin size={20} /><h3 style={{ color: 'var(--text)', fontSize: '1.1rem' }}>Check Delivery Availability</h3></div>
        <form onSubmit={checkPin} style={{ display: 'flex', gap: 10, marginTop: 14 }}>
          <input placeholder="Enter PIN Code" maxLength={6} value={pin} onChange={(e) => setPin(e.target.value.replace(/\D/g, ''))} />
          <button className="btn btn-primary btn-sm" type="submit">Check</button>
        </form>
        {result && (
          <p style={{ marginTop: 14, fontWeight: 600, color: result.ok ? 'var(--success)' : 'var(--error)' }}>
            {result.ok ? '✓ Delivery available — Estimated delivery: 2–4 days' : 'Sorry, delivery is currently unavailable for this PIN code.'}
          </p>
        )}
      </div>

      <style>{`
        .timeline { display: flex; overflow-x: auto; gap: 4px; }
        .timeline-step { display: flex; flex-direction: column; align-items: center; gap: 8px; flex: 1; min-width: 90px; position: relative; }
        .timeline-step::before { content: ''; position: absolute; top: 13px; left: -50%; width: 100%; height: 2px; background: var(--line); z-index: 0; }
        .timeline-step:first-child::before { display: none; }
        .timeline-step.done::before { background: var(--rose-deep); }
        .timeline-dot { width: 28px; height: 28px; border-radius: 50%; background: var(--surface-tint); display: flex; align-items: center; justify-content: center; font-size: 0.75rem; z-index: 1; }
        .timeline-step.done .timeline-dot { background: var(--rose-deep); color: #fff; }
        .timeline-label { font-size: 0.72rem; text-align: center; color: var(--text-soft); }
        .timeline-step.done .timeline-label { color: var(--rose-deep); font-weight: 700; }
      `}</style>
    </div>
  );
}
