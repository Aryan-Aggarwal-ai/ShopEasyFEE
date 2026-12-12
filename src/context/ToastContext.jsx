import { createContext, useCallback, useContext, useState } from 'react';
import { Check, X, Heart } from 'lucide-react';

const ToastContext = createContext(null);

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const showToast = useCallback((message, type = 'success') => {
    const id = Date.now() + Math.random();
    setToasts((t) => [...t, { id, message, type }]);
    setTimeout(() => {
      setToasts((t) => t.filter((x) => x.id !== id));
    }, 2800);
  }, []);

  const icon = (type) => {
    if (type === 'error') return <X size={16} />;
    if (type === 'wishlist') return <Heart size={16} fill="currentColor" />;
    return <Check size={16} />;
  };

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <div className="toast-stack">
        {toasts.map((t) => (
          <div key={t.id} className={`toast toast-${t.type} fade-in`}>
            {icon(t.type)}
            <span>{t.message}</span>
          </div>
        ))}
      </div>
      <style>{`
        .toast-stack {
          position: fixed;
          bottom: 24px;
          right: 24px;
          z-index: 900;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .toast {
          display: flex;
          align-items: center;
          gap: 10px;
          background: var(--surface);
          border: 1px solid var(--line);
          color: var(--text);
          padding: 13px 18px;
          border-radius: 999px;
          box-shadow: var(--shadow-lift);
          font-size: 0.88rem;
          font-weight: 600;
          max-width: 320px;
        }
        .toast-success svg { color: var(--success); }
        .toast-error svg { color: var(--error); }
        .toast-wishlist svg { color: var(--rose-deep); }
        @media (max-width: 620px) {
          .toast-stack { right: 12px; left: 12px; bottom: 84px; }
          .toast { max-width: unset; }
        }
      `}</style>
    </ToastContext.Provider>
  );
}

export const useToast = () => useContext(ToastContext);
