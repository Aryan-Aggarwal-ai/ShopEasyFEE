export default function FilterSidebar({ filters, setFilters, categories, brands }) {
  const update = (key, value) => setFilters((f) => ({ ...f, [key]: value }));

  const toggleArrayItem = (key, value) => {
    setFilters((f) => {
      const arr = f[key];
      return { ...f, [key]: arr.includes(value) ? arr.filter((x) => x !== value) : [...arr, value] };
    });
  };

  const reset = () => setFilters({
    category: [], brand: [], maxPrice: 10000, minRating: 0, availability: 'all',
  });

  return (
    <aside className="filter-sidebar">
      <div className="filter-head">
        <h4>Filters</h4>
        <button onClick={reset} className="filter-reset">Reset</button>
      </div>

      <div className="filter-group">
        <h5>Category</h5>
        {categories.map((c) => (
          <label key={c.id} className="filter-check">
            <input type="checkbox" checked={filters.category.includes(c.id)} onChange={() => toggleArrayItem('category', c.id)} />
            {c.name}
          </label>
        ))}
      </div>

      <div className="filter-group">
        <h5>Brand</h5>
        {brands.map((b) => (
          <label key={b} className="filter-check">
            <input type="checkbox" checked={filters.brand.includes(b)} onChange={() => toggleArrayItem('brand', b)} />
            {b}
          </label>
        ))}
      </div>

      <div className="filter-group">
        <h5>Max Price: ₹{filters.maxPrice.toLocaleString('en-IN')}</h5>
        <input type="range" min="300" max="7000" step="100" value={filters.maxPrice} onChange={(e) => update('maxPrice', Number(e.target.value))} />
      </div>

      <div className="filter-group">
        <h5>Minimum Rating</h5>
        {[4.5, 4, 3.5, 0].map((r) => (
          <label key={r} className="filter-check">
            <input type="radio" name="rating" checked={filters.minRating === r} onChange={() => update('minRating', r)} />
            {r > 0 ? `${r}+ stars` : 'Any rating'}
          </label>
        ))}
      </div>

      <div className="filter-group">
        <h5>Availability</h5>
        {['all', 'inStock'].map((a) => (
          <label key={a} className="filter-check">
            <input type="radio" name="avail" checked={filters.availability === a} onChange={() => update('availability', a)} />
            {a === 'all' ? 'All items' : 'In stock only'}
          </label>
        ))}
      </div>

      <style>{`
        .filter-sidebar { width: 240px; flex-shrink: 0; }
        .filter-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px; }
        .filter-reset { background: none; border: none; font-size: 0.78rem; color: var(--rose-deep); font-weight: 600; }
        .filter-group { border-top: 1px solid var(--line); padding: 16px 0; }
        .filter-group h5 { font-size: 0.82rem; font-weight: 700; margin-bottom: 10px; }
        .filter-check { display: flex; align-items: center; gap: 8px; font-size: 0.85rem; color: var(--text-soft); margin-bottom: 8px; cursor: pointer; }
        .filter-check input { accent-color: var(--rose-deep); width: auto; }
        input[type="range"] { accent-color: var(--rose-deep); padding: 0; }
        @media (max-width: 900px) { .filter-sidebar { width: 100%; } }
      `}</style>
    </aside>
  );
}
