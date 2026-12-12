import { useMemo, useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SlidersHorizontal, X } from 'lucide-react';
import { CATEGORIES } from '../data/products';
import { useProducts } from '../store/hooks';
import FilterSidebar from '../components/FilterSidebar';
import ProductGrid from '../components/ProductGrid';

const SORTS = [
  { id: 'recommended', label: 'Recommended' },
  { id: 'newest', label: 'Newest' },
  { id: 'popular', label: 'Most Popular' },
  { id: 'rating', label: 'Highest Rated' },
  { id: 'priceLow', label: 'Price: Low to High' },
  { id: 'priceHigh', label: 'Price: High to Low' },
];

export default function Products() {
  const { products } = useProducts();
  const [params, setParams] = useSearchParams();
  const [sort, setSort] = useState('recommended');
  const [showFilters, setShowFilters] = useState(false);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({ category: [], brand: [], maxPrice: 7000, minRating: 0, availability: 'all' });

  const searchTerm = params.get('search') || '';
  const categoryParam = params.get('category');

  useEffect(() => {
    if (categoryParam) setFilters((f) => ({ ...f, category: [categoryParam] }));
  }, [categoryParam]);

  useEffect(() => {
    setLoading(true);
    const t = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(t);
  }, [searchTerm, filters, sort]);

  const brands = useMemo(() => [...new Set(products.map((p) => p.brand))].sort(), [products]);

  const filtered = useMemo(() => {
    let list = [...products];
    if (searchTerm) {
      const q = searchTerm.toLowerCase();
      list = list.filter((p) => p.name.toLowerCase().includes(q) || p.brand.toLowerCase().includes(q) || p.category.includes(q) || p.tags?.some((t) => t.includes(q)));
    }
    if (filters.category.length) list = list.filter((p) => filters.category.includes(p.category));
    if (filters.brand.length) list = list.filter((p) => filters.brand.includes(p.brand));
    list = list.filter((p) => p.salePrice <= filters.maxPrice);
    list = list.filter((p) => p.rating >= filters.minRating);
    if (filters.availability === 'inStock') list = list.filter((p) => p.stock > 0);

    switch (sort) {
      case 'newest': list.sort((a, b) => (b.tags?.includes('new') ? 1 : 0) - (a.tags?.includes('new') ? 1 : 0) || b.id - a.id); break;
      case 'popular': list.sort((a, b) => b.reviews - a.reviews); break;
      case 'rating': list.sort((a, b) => b.rating - a.rating); break;
      case 'priceLow': list.sort((a, b) => a.salePrice - b.salePrice); break;
      case 'priceHigh': list.sort((a, b) => b.salePrice - a.salePrice); break;
      default: list.sort((a, b) => (b.featured - a.featured) || (b.bestseller - a.bestseller));
    }
    return list;
  }, [products, searchTerm, filters, sort]);

  const clearSearch = () => { params.delete('search'); setParams(params); };

  return (
    <div className="container section" style={{ paddingTop: 40 }}>
      <div className="section-head">
        <div>
          <h2>Explore Everything</h2>
          <p>{filtered.length} product{filtered.length !== 1 ? 's' : ''} {searchTerm && `for "${searchTerm}"`}</p>
        </div>
        <div className="products-toolbar">
          {searchTerm && <button className="btn btn-ghost btn-sm" onClick={clearSearch}><X size={14} /> Clear search</button>}
          <button className="btn btn-ghost btn-sm filters-toggle" onClick={() => setShowFilters(!showFilters)}><SlidersHorizontal size={14} /> Filters</button>
          <select value={sort} onChange={(e) => setSort(e.target.value)} className="sort-select">
            {SORTS.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}
          </select>
        </div>
      </div>

      <div className="products-layout">
        <div className={`filter-wrap ${showFilters ? 'open' : ''}`}>
          <FilterSidebar filters={filters} setFilters={setFilters} categories={CATEGORIES} brands={brands} />
        </div>
        <div style={{ flex: 1 }}>
          <ProductGrid
            products={filtered}
            loading={loading}
            emptyTitle="Nothing found — but we have plenty more to explore."
            emptyAction={<button className="btn btn-primary" onClick={() => { setFilters({ category: [], brand: [], maxPrice: 7000, minRating: 0, availability: 'all' }); clearSearch(); }}>Continue Shopping</button>}
          />
        </div>
      </div>

      <style>{`
        .products-toolbar { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }
        .sort-select { width: auto; padding: 9px 14px; font-size: 0.82rem; border-radius: 999px; }
        .products-layout { display: flex; gap: 32px; align-items: flex-start; margin-top: 8px; }
        .filters-toggle { display: none; }
        @media (max-width: 900px) {
          .filters-toggle { display: inline-flex; }
          .filter-wrap { display: none; width: 100%; margin-bottom: 20px; }
          .filter-wrap.open { display: block; }
        }
      `}</style>
    </div>
  );
}
