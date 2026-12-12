import { CATEGORIES } from '../data/products';
import CategoryCard from '../components/CategoryCard';

export default function Categories() {
  return (
    <div className="container section" style={{ paddingTop: 40 }}>
      <div className="section-head">
        <div><h2>All Categories</h2><p>Six curated worlds, one seamless wardrobe.</p></div>
      </div>
      <div className="grid grid-3">
        {CATEGORIES.map((c) => <CategoryCard key={c.id} category={c} />)}
      </div>
    </div>
  );
}
