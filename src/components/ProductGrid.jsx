import ProductCard from './ProductCard';

export default function ProductGrid({ products, loading, emptyTitle = 'Nothing found — but we have plenty more to explore.', emptyAction }) {
  if (loading) {
    return (
      <div className="grid grid-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i}>
            <div className="skeleton" style={{ aspectRatio: '3/4', marginBottom: 12 }} />
            <div className="skeleton" style={{ height: 14, width: '70%', marginBottom: 8 }} />
            <div className="skeleton" style={{ height: 14, width: '40%' }} />
          </div>
        ))}
      </div>
    );
  }

  if (!products.length) {
    return (
      <div className="empty-state fade-in">
        <div className="empty-icon">✦</div>
        <h3>{emptyTitle}</h3>
        {emptyAction}
        <style>{`
          .empty-state { text-align: center; padding: 70px 20px; }
          .empty-icon { font-size: 2rem; color: var(--rose); margin-bottom: 14px; }
          .empty-state h3 { max-width: 40ch; margin: 0 auto 20px; font-size: 1.2rem; }
        `}</style>
      </div>
    );
  }

  return (
    <div className="grid grid-4">
      {products.map((p) => <ProductCard key={p.id} product={p} />)}
    </div>
  );
}
