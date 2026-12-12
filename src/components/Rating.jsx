import { Star } from 'lucide-react';

export default function Rating({ value = 0, size = 14, showValue = true, count }) {
  const rounded = Math.round(value * 2) / 2;
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
      <span style={{ display: 'inline-flex', gap: 1 }}>
        {[1, 2, 3, 4, 5].map((i) => (
          <Star
            key={i}
            size={size}
            fill={i <= rounded ? 'var(--champagne)' : 'none'}
            stroke={i <= rounded ? 'var(--champagne)' : 'var(--text-faint)'}
          />
        ))}
      </span>
      {showValue && <span style={{ fontSize: '0.8rem', color: 'var(--text-soft)', fontWeight: 600 }}>{value.toFixed(1)}</span>}
      {count !== undefined && <span style={{ fontSize: '0.78rem', color: 'var(--text-faint)' }}>({count})</span>}
    </span>
  );
}
