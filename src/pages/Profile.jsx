import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Package, Heart, MapPin, Settings, LogOut } from 'lucide-react';
import { useAuth } from '../store/hooks';
import { useToast } from '../context/ToastContext';

export default function Profile() {
  const { user, updateProfile, logout } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [edit, setEdit] = useState(false);
  const [form, setForm] = useState({ name: user.name, phone: user.phone });
  const [prefs, setPrefs] = useState(user.preferences || { newsletter: true, smsAlerts: false });
  const [addrForm, setAddrForm] = useState({ label: 'Home', address: '', city: '', pin: '' });

  const saveProfile = (e) => {
    e.preventDefault();
    updateProfile({ name: form.name, phone: form.phone });
    setEdit(false);
    showToast('Profile updated!');
  };

  const savePrefs = (key) => {
    const next = { ...prefs, [key]: !prefs[key] };
    setPrefs(next);
    updateProfile({ preferences: next });
  };

  const addAddress = (e) => {
    e.preventDefault();
    if (!addrForm.address) return;
    const addresses = [...(user.addresses || []), addrForm];
    updateProfile({ addresses });
    setAddrForm({ label: 'Home', address: '', city: '', pin: '' });
    showToast('Address saved!');
  };

  return (
    <div className="container section" style={{ paddingTop: 40 }}>
      <div className="section-head"><div><h2>My Account</h2><p>Welcome back, {user.name.split(' ')[0]}.</p></div></div>

      <div className="profile-grid">
        <div className="card profile-block">
          <div className="gf-head" style={{ color: 'var(--rose-deep)' }}><User size={19} /><h4 style={{ color: 'var(--text)' }}>Personal Information</h4></div>
          {edit ? (
            <form onSubmit={saveProfile}>
              <div className="field"><label>Full Name</label><input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></div>
              <div className="field"><label>Phone</label><input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} /></div>
              <div style={{ display: 'flex', gap: 10 }}>
                <button className="btn btn-primary btn-sm" type="submit">Save</button>
                <button className="btn btn-ghost btn-sm" type="button" onClick={() => setEdit(false)}>Cancel</button>
              </div>
            </form>
          ) : (
            <>
              <div className="summary-row"><span>Name</span><span>{user.name}</span></div>
              <div className="summary-row"><span>Email</span><span>{user.email}</span></div>
              <div className="summary-row"><span>Phone</span><span>{user.phone}</span></div>
              <button className="btn btn-ghost btn-sm" style={{ marginTop: 14 }} onClick={() => setEdit(true)}>Edit Profile</button>
            </>
          )}
        </div>

        <div className="card profile-block">
          <div className="gf-head" style={{ color: 'var(--rose-deep)' }}><Package size={19} /><h4 style={{ color: 'var(--text)' }}>Quick Links</h4></div>
          <Link to="/orders" className="profile-link"><Package size={16} /> My Orders</Link>
          <Link to="/wishlist" className="profile-link"><Heart size={16} /> Wishlist</Link>
          <Link to="/tracking" className="profile-link"><MapPin size={16} /> Track an Order</Link>
        </div>

        <div className="card profile-block">
          <div className="gf-head" style={{ color: 'var(--rose-deep)' }}><MapPin size={19} /><h4 style={{ color: 'var(--text)' }}>Saved Addresses</h4></div>
          {(user.addresses || []).map((a, i) => (
            <div key={i} className="summary-row"><span>{a.label}</span><span>{a.address}, {a.city} - {a.pin}</span></div>
          ))}
          <form onSubmit={addAddress} style={{ marginTop: 12 }}>
            <div className="field"><label>Label</label><input value={addrForm.label} onChange={(e) => setAddrForm({ ...addrForm, label: e.target.value })} /></div>
            <div className="field"><label>Address</label><input value={addrForm.address} onChange={(e) => setAddrForm({ ...addrForm, address: e.target.value })} /></div>
            <div className="grid grid-2">
              <div className="field"><label>City</label><input value={addrForm.city} onChange={(e) => setAddrForm({ ...addrForm, city: e.target.value })} /></div>
              <div className="field"><label>PIN</label><input value={addrForm.pin} onChange={(e) => setAddrForm({ ...addrForm, pin: e.target.value })} /></div>
            </div>
            <button className="btn btn-ghost btn-sm" type="submit">Save Address</button>
          </form>
        </div>

        <div className="card profile-block">
          <div className="gf-head" style={{ color: 'var(--rose-deep)' }}><Settings size={19} /><h4 style={{ color: 'var(--text)' }}>Preferences</h4></div>
          <label className="filter-check"><input type="checkbox" checked={prefs.newsletter} onChange={() => savePrefs('newsletter')} /> Email newsletter</label>
          <label className="filter-check"><input type="checkbox" checked={prefs.smsAlerts} onChange={() => savePrefs('smsAlerts')} /> SMS order alerts</label>
          <button className="btn btn-outline btn-sm" style={{ marginTop: 16 }} onClick={() => { logout(); navigate('/'); }}><LogOut size={14} /> Logout</button>
        </div>
      </div>

      <style>{`
        .profile-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 24px; }
        .profile-block { padding: 24px; }
        .profile-block h4 { font-size: 1rem; }
        .profile-link { display: flex; align-items: center; gap: 10px; padding: 10px 0; border-bottom: 1px solid var(--line); font-size: 0.9rem; }
        @media (max-width: 780px) { .profile-grid { grid-template-columns: 1fr; } }
      `}</style>
    </div>
  );
}
