import Rating from './Rating';

export default function ReviewCard({ review }) {
  return (
    <div className="review-card">
      <div className="review-top">
        <div className="review-avatar">{review.name.charAt(0)}</div>
        <div>
          <strong>{review.name}</strong>
          <Rating value={review.rating} showValue={false} size={12} />
        </div>
        <span className="review-date">{new Date(review.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
      </div>
      <p>{review.text}</p>
      <style>{`
        .review-card { border-bottom: 1px solid var(--line); padding: 18px 0; }
        .review-top { display: flex; align-items: center; gap: 12px; margin-bottom: 8px; }
        .review-avatar { width: 34px; height: 34px; border-radius: 50%; background: var(--blush); color: var(--rose-deep); display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 0.85rem; }
        .review-date { margin-left: auto; font-size: 0.76rem; color: var(--text-faint); }
      `}</style>
    </div>
  );
}
