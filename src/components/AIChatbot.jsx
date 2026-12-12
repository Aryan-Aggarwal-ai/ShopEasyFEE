import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Send, X } from 'lucide-react';
import { chatbotSearch } from '../utils/ai';
import { currency } from '../utils/storage';

const SUGGESTIONS = ['Find me a dress under ₹3000', 'Gift for my sister', 'Complete my outfit for a party'];

export default function AIChatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { from: 'bot', text: "Hi! I'm the ShopEasy AI. What are you looking for today?" },
  ]);
  const [input, setInput] = useState('');
  const endRef = useRef(null);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages, open]);

  const send = (text) => {
    if (!text.trim()) return;
    const results = chatbotSearch(text);
    setMessages((m) => [
      ...m,
      { from: 'user', text },
      {
        from: 'bot',
        text: results.length ? `Here's what I found for "${text}":` : "I couldn't find an exact match, but here are some popular picks:",
        products: results,
      },
    ]);
    setInput('');
  };

  return (
    <>
      <button className="ai-fab" onClick={() => setOpen(!open)} aria-label="Open ShopEasy AI">
        <Sparkles size={18} /> ShopEasy AI
      </button>

      {open && (
        <div className="ai-panel fade-in">
          <div className="ai-head">
            <span><Sparkles size={16} /> ShopEasy AI</span>
            <button onClick={() => setOpen(false)} aria-label="Close"><X size={18} /></button>
          </div>
          <div className="ai-body">
            {messages.map((m, i) => (
              <div key={i} className={`ai-msg ai-${m.from}`}>
                <p>{m.text}</p>
                {m.products && (
                  <div className="ai-products">
                    {m.products.slice(0, 4).map((p) => (
                      <Link to={`/product/${p.id}`} key={p.id} className="ai-product" onClick={() => setOpen(false)}>
                        <img src={p.image} alt={p.name} />
                        <div>
                          <span>{p.name}</span>
                          <strong>{currency(p.salePrice)}</strong>
                        </div>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <div ref={endRef} />
          </div>
          <div className="ai-suggestions">
            {SUGGESTIONS.map((s) => (
              <button key={s} onClick={() => send(s)}>{s}</button>
            ))}
          </div>
          <form className="ai-input" onSubmit={(e) => { e.preventDefault(); send(input); }}>
            <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Ask me anything..." />
            <button type="submit" aria-label="Send"><Send size={16} /></button>
          </form>
        </div>
      )}

      <style>{`
        .ai-fab {
          position: fixed; bottom: 24px; right: 24px; z-index: 800;
          background: var(--rose-deep); color: #fff; border: none; border-radius: 999px;
          padding: 14px 20px; display: flex; align-items: center; gap: 8px; font-weight: 700;
          box-shadow: var(--shadow-lift); font-size: 0.88rem;
        }
        .ai-panel {
          position: fixed; bottom: 90px; right: 24px; width: 340px; max-height: 70vh; z-index: 900;
          background: var(--surface); border: 1px solid var(--line); border-radius: var(--radius-l);
          box-shadow: var(--shadow-lift); display: flex; flex-direction: column; overflow: hidden;
        }
        .ai-head { display: flex; align-items: center; justify-content: space-between; padding: 16px 18px; background: var(--blush); font-weight: 700; }
        .ai-head span { display: flex; align-items: center; gap: 6px; }
        .ai-head button { background: transparent; border: none; }
        .ai-body { flex: 1; overflow-y: auto; padding: 14px 16px; display: flex; flex-direction: column; gap: 12px; }
        .ai-msg p { font-size: 0.86rem; color: var(--text); background: var(--surface-tint); padding: 9px 13px; border-radius: 14px; display: inline-block; max-width: 90%; }
        .ai-user { text-align: right; }
        .ai-user p { background: var(--rose-deep); color: #fff; }
        .ai-products { display: flex; flex-direction: column; gap: 8px; margin-top: 8px; }
        .ai-product { display: flex; gap: 10px; align-items: center; padding: 6px; border-radius: 10px; }
        .ai-product:hover { background: var(--surface-tint); }
        .ai-product img { width: 42px; height: 42px; border-radius: 8px; object-fit: cover; }
        .ai-product div { display: flex; flex-direction: column; font-size: 0.8rem; }
        .ai-product strong { color: var(--rose-deep); font-size: 0.82rem; }
        .ai-suggestions { display: flex; flex-wrap: wrap; gap: 6px; padding: 0 16px 10px; }
        .ai-suggestions button { font-size: 0.74rem; background: var(--surface-tint); border: none; padding: 7px 11px; border-radius: 999px; }
        .ai-input { display: flex; border-top: 1px solid var(--line); padding: 10px; gap: 8px; }
        .ai-input input { border: none; padding: 8px; }
        .ai-input input:focus { border: none; }
        .ai-input button { background: var(--rose-deep); color: #fff; border: none; width: 36px; border-radius: 50%; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
        @media (max-width: 620px) {
          .ai-panel { right: 12px; left: 12px; width: auto; bottom: 80px; }
          .ai-fab { right: 12px; bottom: 12px; padding: 12px 16px; }
        }
      `}</style>
    </>
  );
}
