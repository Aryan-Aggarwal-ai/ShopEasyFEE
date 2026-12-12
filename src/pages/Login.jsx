import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Sparkles } from 'lucide-react';
import { useAuth } from '../store/hooks';
import { useToast } from '../context/ToastContext';

export default function Login() {
  const { login } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({ email: '', password: '', remember: true });
  const [error, setError] = useState('');

  const submit = (e) => {
    e.preventDefault();
    const res = login(form);
    if (res.success) {
      showToast('Welcome back!');
      navigate(location.state?.from?.pathname || '/profile');
    } else {
      setError(res.message);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card card fade-in">
        <div className="auth-logo"><Sparkles size={18} /> ShopEasy</div>
        <h2>Welcome Back</h2>
        <p style={{ marginBottom: 24 }}>Login to continue shopping beautifully.</p>
        {error && <p style={{ color: 'var(--error)', fontSize: '0.85rem', marginBottom: 12 }}>{error}</p>}
        <form onSubmit={submit}>
          <div className="field"><label>Email</label><input type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></div>
          <div className="field"><label>Password</label><input type="password" required value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} /></div>
          <div className="auth-row">
            <label className="filter-check" style={{ marginBottom: 0 }}><input type="checkbox" checked={form.remember} onChange={(e) => setForm({ ...form, remember: e.target.checked })} /> Remember me</label>
            <a href="#" onClick={(e) => { e.preventDefault(); showToast('Password reset link sent (demo).'); }} style={{ fontSize: '0.82rem', color: 'var(--rose-deep)', fontWeight: 600 }}>Forgot password?</a>
          </div>
          <button className="btn btn-primary" style={{ width: '100%', marginTop: 8 }} type="submit">Login</button>
        </form>
        <p style={{ marginTop: 20, textAlign: 'center', fontSize: '0.88rem' }}>New here? <Link to="/signup" style={{ color: 'var(--rose-deep)', fontWeight: 700 }}>Create an account</Link></p>
      </div>
      <style>{`
        .auth-page { min-height: 70vh; display: flex; align-items: center; justify-content: center; padding: 60px 20px; }
        .auth-card { width: 100%; max-width: 420px; padding: 36px; }
        .auth-logo { display: flex; align-items: center; gap: 6px; color: var(--rose-deep); font-family: var(--serif); font-size: 1.2rem; margin-bottom: 24px; }
        .auth-row { display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px; }
      `}</style>
    </div>
  );
}
