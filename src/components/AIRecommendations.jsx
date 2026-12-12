import { Sparkles } from 'lucide-react';
import ProductGrid from './ProductGrid';
import { getRecommendations } from '../utils/ai';
import { useProducts } from '../store/hooks';
import { useWishlist } from '../store/hooks';

export default function AIRecommendations({ limit = 4 }) {
  const { recentlyViewed, orders } = useProducts();
  const { wishlist } = useWishlist();
  const recs = getRecommendations({ recentlyViewed, wishlist, orders }, limit);

  return (
    <section className="section">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="eyebrow"><Sparkles size={13} style={{ verticalAlign: '-2px', marginRight: 4 }} />CURATED JUST FOR YOU</span>
            <h2>Smart picks based on what you love</h2>
          </div>
        </div>
        <ProductGrid products={recs} loading={false} />
      </div>
    </section>
  );
}
