import { useState } from 'react';
import { Gift, Sparkles } from 'lucide-react';
import { findGift } from '../utils/ai';
import ProductGrid from './ProductGrid';

const OCCASIONS = ['Birthday', 'Anniversary', 'Wedding', 'Just Because'];
const INTERESTS = ['Beauty & Fashion', 'Home & Living', 'Tech & Gadgets', 'Accessories & Jewellery', 'Footwear'];

export default function GiftFinder() {
  const [form, setForm] = useState({ who: 'Sister', occasion: 'Birthday', budget: '2000', interest: 'Beauty & Fashion' });
  const [result, setResult] = useState(null);

  const submit = (e) => {
    e.preventDefault();
    setResult(findGift(form));
  };

  return (
    <div className="gift-finder">
      <div className="gf-head">
        <Gift size={20} />
        <div>
          <h3>Find the Perfect Gift</h3>
          <p>Tell us a little about them, and we'll do the picking.</p>
        </div>
      </div>
      <form className="gf-form" onSubmit={submit}>
        <div className="field">
          <label>Who is it for?</label>
          <input value={form.who} onChange={(e) => setForm({ ...form, who: e.target.value })} placeholder="e.g. Sister, Mom, Friend" />
        </div>
        <div className="field">
          <label>Occasion</label>
          <select value={form.occasion} onChange={(e) => setForm({ ...form, occasion: e.target.value })}>
            {OCCASIONS.map((o) => <option key={o}>{o}</option>)}
          </select>
        </div>
        <div className="field">
          <label>Budget (₹)</label>
          <input type="number" value={form.budget} onChange={(e) => setForm({ ...form, budget: e.target.value })} />
        </div>
        <div className="field">
          <label>Interest</label>
          <select value={form.interest} onChange={(e) => setForm({ ...form, interest: e.target.value })}>
            {INTERESTS.map((o) => <option key={o}>{o}</option>)}
          </select>
        </div>
        <button className="btn btn-primary" type="submit" style={{ width: '100%' }}><Sparkles size={16} /> Find My Gift</button>
      </form>

      {result && (
        <div className="gf-result fade-in">
          <p className="gf-note">{result.note}</p>
          <ProductGrid products={result.picks} loading={false} />
        </div>
      )}
      <style>{`
        .gift-finder { max-width: 900px; margin: 0 auto; }
        .gf-head { display: flex; gap: 14px; align-items: flex-start; margin-bottom: 24px; color: var(--rose-deep); }
        .gf-head h3 { color: var(--text); font-size: 1.3rem; }
        .gf-head p { margin-top: 4px; }
        .gf-form { display: grid; grid-template-columns: repeat(2, 1fr); gap: 16px; background: var(--surface); padding: 24px; border-radius: var(--radius-l); border: 1px solid var(--line); }
        .gf-form > button { grid-column: 1 / -1; }
        .gf-result { margin-top: 32px; }
        .gf-note { margin-bottom: 20px; font-style: italic; }
        @media (max-width: 620px) { .gf-form { grid-template-columns: 1fr; } }
      `}</style>
    </div>
  );
}
