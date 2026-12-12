import { useState } from 'react';
import { Scale, Sparkles } from 'lucide-react';
import { compareProducts } from '../utils/ai';
import { currency } from '../utils/storage';
import Rating from './Rating';

export default function ProductComparison({ products }) {
  const [selectedIds, setSelectedIds] = useState([]);
  const [result, setResult] = useState(null);

  const toggle = (id) => {
    setResult(null);
    setSelectedIds((s) => (s.includes(id) ? s.filter((x) => x !== id) : s.length < 3 ? [...s, id] : s));
  };

  const selected = products.filter((p) => selectedIds.includes(p.id));

  const runCompare = () => setResult(compareProducts(selected));

  return (
    <div className="compare-tool">
      <div className="gf-head" style={{ color: 'var(--rose-deep)' }}>
        <Scale size={20} />
        <div>
          <h3 style={{ color: 'var(--text)' }}>Compare Products</h3>
          <p>Pick up to 3 products to compare side by side.</p>
        </div>
      </div>

      <div className="compare-picker">
        {products.slice(0, 12).map((p) => (
          <button key={p.id} className={`compare-chip ${selectedIds.includes(p.id) ? 'active' : ''}`} onClick={() => toggle(p.id)}>
            <img src={p.image} alt="" /> {p.name}
          </button>
        ))}
      </div>

      {selected.length >= 2 && (
        <>
          <div className="compare-table">
            {selected.map((p) => (
              <div key={p.id} className="compare-col">
                <img src={p.image} alt={p.name} />
                <h4>{p.name}</h4>
                <Rating value={p.rating} count={p.reviews} />
                <div className="compare-row"><span>Price</span><strong>{currency(p.salePrice)}</strong></div>
                <div className="compare-row"><span>Brand</span><strong>{p.brand}</strong></div>
                <div className="compare-row"><span>Stock</span><strong>{p.stock} left</strong></div>
                <div className="compare-row"><span>Discount</span><strong>{p.discount}%</strong></div>
              </div>
            ))}
          </div>
          <button className="btn btn-primary" onClick={runCompare}><Sparkles size={16} /> Compare with AI</button>
          {result && <p className="gf-note fade-in" style={{ marginTop: 16 }}>{result.note}</p>}
        </>
      )}
      <style>{`
        .compare-picker { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 24px; }
        .compare-chip { display: flex; align-items: center; gap: 6px; font-size: 0.78rem; background: var(--surface); border: 1.5px solid var(--line); padding: 6px 12px 6px 6px; border-radius: 999px; }
        .compare-chip img { width: 22px; height: 22px; border-radius: 50%; object-fit: cover; }
        .compare-chip.active { border-color: var(--rose-deep); background: var(--blush); }
        .compare-table { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 16px; margin-bottom: 20px; }
        .compare-col { background: var(--surface); border: 1px solid var(--line); border-radius: var(--radius-m); padding: 16px; text-align: center; }
        .compare-col img { aspect-ratio: 1; object-fit: cover; border-radius: var(--radius-s); margin-bottom: 10px; }
        .compare-col h4 { font-size: 0.95rem; margin-bottom: 6px; }
        .compare-row { display: flex; justify-content: space-between; font-size: 0.82rem; padding: 6px 0; border-top: 1px solid var(--line); text-align: left; }
      `}</style>
    </div>
  );
}
