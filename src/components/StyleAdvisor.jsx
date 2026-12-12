import { useState } from 'react';
import { Sparkles, Shirt } from 'lucide-react';
import { Link } from 'react-router-dom';
import { buildOutfit } from '../utils/ai';
import { currency } from '../utils/storage';

const OCCASIONS = ['Party', 'Office', 'Casual Day Out', 'Wedding Guest'];
const STYLES = ['Elegant', 'Minimal', 'Bold', 'Romantic'];
const COLORS = ['Any', 'Black', 'Blush', 'Cream', 'Gold'];

export default function StyleAdvisor() {
  const [form, setForm] = useState({ occasion: 'Party', style: 'Elegant', budget: '3000', color: 'Black' });
  const [result, setResult] = useState(null);

  const submit = (e) => {
    e.preventDefault();
    setResult(buildOutfit(form));
  };

  return (
    <div className="style-advisor">
      <div className="gf-head" style={{ color: 'var(--rose-deep)' }}>
        <Shirt size={20} />
        <div>
          <h3 style={{ color: 'var(--text)' }}>Style Advisor</h3>
          <p>Describe the moment — we'll put together the outfit.</p>
        </div>
      </div>
      <form className="gf-form" onSubmit={submit}>
        <div className="field">
          <label>Occasion</label>
          <select value={form.occasion} onChange={(e) => setForm({ ...form, occasion: e.target.value })}>
            {OCCASIONS.map((o) => <option key={o}>{o}</option>)}
          </select>
        </div>
        <div className="field">
          <label>Style</label>
          <select value={form.style} onChange={(e) => setForm({ ...form, style: e.target.value })}>
            {STYLES.map((o) => <option key={o}>{o}</option>)}
          </select>
        </div>
        <div className="field">
          <label>Budget (₹)</label>
          <input type="number" value={form.budget} onChange={(e) => setForm({ ...form, budget: e.target.value })} />
        </div>
        <div className="field">
          <label>Preferred Color</label>
          <select value={form.color} onChange={(e) => setForm({ ...form, color: e.target.value })}>
            {COLORS.map((o) => <option key={o}>{o}</option>)}
          </select>
        </div>
        <button className="btn btn-primary" type="submit" style={{ width: '100%' }}><Sparkles size={16} /> Build My Outfit</button>
      </form>

      {result && (
        <div className="gf-result fade-in">
          <p className="gf-note">{result.note}</p>
          <div className="outfit-row">
            {result.items.map((p) => (
              <Link to={`/product/${p.id}`} key={p.id} className="outfit-item">
                <img src={p.image} alt={p.name} />
                <span>{p.name}</span>
                <strong>{currency(p.salePrice)}</strong>
              </Link>
            ))}
          </div>
        </div>
      )}
      <style>{`
        .style-advisor { max-width: 900px; margin: 0 auto; }
        .outfit-row { display: grid; grid-template-columns: repeat(auto-fit, minmax(140px, 1fr)); gap: 16px; }
        .outfit-item { background: var(--surface); border: 1px solid var(--line); border-radius: var(--radius-m); padding: 12px; text-align: center; }
        .outfit-item img { aspect-ratio: 1; object-fit: cover; border-radius: var(--radius-s); margin-bottom: 8px; }
        .outfit-item span { display: block; font-size: 0.82rem; margin-bottom: 4px; }
        .outfit-item strong { color: var(--rose-deep); font-size: 0.85rem; }
      `}</style>
    </div>
  );
}
