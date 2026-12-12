export default function About() {
  return (
    <div className="container section" style={{ paddingTop: 40, maxWidth: 780 }}>
      <span className="eyebrow">OUR STORY</span>
      <h1 style={{ fontSize: 'clamp(2rem, 4vw, 2.8rem)', margin: '10px 0 24px' }}>Shop beautifully. Shop smarter.</h1>
      <p style={{ marginBottom: 18 }}>
        ShopEasy began as a college project with one goal: prove that a thoughtful shopping experience doesn't need
        to feel loud to feel premium. We built a soft-luxury storefront around six curated categories — fashion,
        footwear, beauty, electronics, home & living, and accessories — and paired it with an AI-flavoured layer that
        learns from what you view, save, and buy.
      </p>
      <p style={{ marginBottom: 18 }}>
        Every recommendation, gift idea, and outfit suggestion on this site is generated entirely in your browser —
        there's no backend, no server, and no real payment processing. It's a demonstration of what a modern,
        emotionally considered storefront can look like, built entirely with React.
      </p>
      <p>This project is for educational and portfolio purposes only.</p>
    </div>
  );
}
