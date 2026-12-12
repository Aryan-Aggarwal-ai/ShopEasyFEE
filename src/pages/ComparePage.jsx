import { useProducts } from '../store/hooks';
import ProductComparison from '../components/ProductComparison';

export default function ComparePage() {
  const { products } = useProducts();
  return (
    <div className="container section" style={{ paddingTop: 40 }}>
      <ProductComparison products={products} />
    </div>
  );
}
