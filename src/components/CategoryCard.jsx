import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

export default function CategoryCard({ category }) {
  return (
    <Link to={`/products?category=${category.id}`} className="cat-card fade-in">
      <img src={category.image} alt={category.name} />
      <div className="cat-overlay">
        <div>
          <h4>{category.name}</h4>
          <p>{category.tagline}</p>
        </div>
        <span className="cat-arrow"><ArrowUpRight size={16} /></span>
      </div>
      <style>{`
        .cat-card { position: relative; border-radius: var(--radius-l); overflow: hidden; aspect-ratio: 4/5; display: block; }
        .cat-card img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.5s ease; }
        .cat-card:hover img { transform: scale(1.08); }
        .cat-overlay {
          position: absolute; inset: 0; display: flex; align-items: flex-end; justify-content: space-between;
          padding: 20px; background: linear-gradient(180deg, transparent 40%, rgba(30,20,18,0.65) 100%);
          color: #fff;
        }
        .cat-overlay h4 { color: #fff; font-size: 1.15rem; }
        .cat-overlay p { color: rgba(255,255,255,0.85); font-size: 0.85rem; margin-top: 2px; }
        .cat-arrow {
          width: 34px; height: 34px; border-radius: 50%; background: rgba(255,255,255,0.9);
          display: flex; align-items: center; justify-content: center; color: var(--text); flex-shrink: 0;
        }
      `}</style>
    </Link>
  );
}
