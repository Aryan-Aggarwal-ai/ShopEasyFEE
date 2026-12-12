import { X } from 'lucide-react';

export function Modal({ open, onClose, title, children, width = 480 }) {
  if (!open) return null;
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-panel fade-in" style={{ maxWidth: width }} onClick={(e) => e.stopPropagation()}>
        <div className="modal-head">
          <h3>{title}</h3>
          <button className="modal-close" onClick={onClose} aria-label="Close"><X size={18} /></button>
        </div>
        <div className="modal-body">{children}</div>
      </div>
      <style>{`
        .modal-backdrop {
          position: fixed; inset: 0; background: rgba(30,20,18,0.45); backdrop-filter: blur(3px);
          display: flex; align-items: center; justify-content: center; z-index: 1000; padding: 20px;
        }
        .modal-panel {
          background: var(--surface); border-radius: var(--radius-l); width: 100%;
          max-height: 88vh; overflow-y: auto; box-shadow: var(--shadow-lift);
        }
        .modal-head { display: flex; align-items: center; justify-content: space-between; padding: 22px 24px 0; }
        .modal-close { background: var(--surface-tint); border: none; width: 32px; height: 32px; border-radius: 50%; display: flex; align-items: center; justify-content: center; }
        .modal-body { padding: 20px 24px 24px; }
      `}</style>
    </div>
  );
}

export function LoadingSpinner({ label = 'Loading...' }) {
  return (
    <div className="spinner-wrap">
      <div className="spinner" />
      <span>{label}</span>
      <style>{`
        .spinner-wrap { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 60px 0; color: var(--text-soft); font-size: 0.88rem; }
        .spinner { width: 30px; height: 30px; border-radius: 50%; border: 3px solid var(--blush); border-top-color: var(--rose-deep); animation: spin 0.8s linear infinite; }
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>
    </div>
  );
}
