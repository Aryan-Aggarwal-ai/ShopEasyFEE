import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Sparkles } from 'lucide-react';
import { useAuth } from '../store/hooks';
import { useToast } from '../context/ToastContext';

export default function Signup() {
  const { signup } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '', confirm: '' });
  const [error, setError] = useState('');

  const submit = (e) => {
    e.preventDefault();
    if (form.password !== form.confirm) return setError('Passwords do not match.');
    if (form.password.length < 6) return setError('Password must be at least 6 characters.');
    const res = signup(form);
    if (res.success) {
      showToast('Account created — welcome!');
      navigate('/profile');
    } else {
      setError(res.message);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card card fade-in">
        <div className="auth-logo"><Sparkles size={18} /> ShopEasy</div>
        <h2>Create Your Account</h2>
        <p style={{ marginBottom: 24 }}>Join ShopEasy for curated recommendations and easy checkout.</p>
        {error && <p style={{ color: 'var(--error)', fontSize: '0.85rem', marginBottom: 12 }}>{error}</p>}
        <form onSubmit={submit}>
          <div className="field"><label>Full Name</label><input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></div>
          <div className="field"><label>Email</label><input type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></div>
          <div className="field"><label>Phone</label><input required value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} /></div>
          <div className="field"><label>Password</label><input type="password" required value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} /></div>
          <div className="field"><label>Confirm Password</label><input type="password" required value={form.confirm} onChange={(e) => setForm({ ...form, confirm: e.target.value })} /></div>
          <button className="btn btn-primary" style={{ width: '100%', marginTop: 8 }} type="submit">Create Account</button>
        </form>
        <p style={{ marginTop: 20, textAlign: 'center', fontSize: '0.88rem' }}>Already have an account? <Link to="/login" style={{ color: 'var(--rose-deep)', fontWeight: 700 }}>Login</Link></p>
      </div>
    </div>
  );
}
