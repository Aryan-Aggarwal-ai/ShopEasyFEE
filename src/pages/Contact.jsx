import { useState } from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';
import { useToast } from '../context/ToastContext';

export default function Contact() {
  const { showToast } = useToast();
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const submit = (e) => {
    e.preventDefault();
    showToast('Message sent — we\'ll get back to you soon!');
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <div className="container section" style={{ paddingTop: 40 }}>
      <div className="section-head"><div><h2>Get in Touch</h2><p>We'd love to hear from you.</p></div></div>
      <div className="contact-layout">
        <form onSubmit={submit} className="card" style={{ padding: 28 }}>
          <div className="field"><label>Name</label><input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></div>
          <div className="field"><label>Email</label><input type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></div>
          <div className="field"><label>Message</label><textarea rows={5} required value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} /></div>
          <button className="btn btn-primary" type="submit">Send Message</button>
        </form>
        <div className="contact-info">
          <div className="contact-row"><Mail size={18} /> hello@shopeasy.demo</div>
          <div className="contact-row"><Phone size={18} /> +91 98765 43210</div>
          <div className="contact-row"><MapPin size={18} /> Ludhiana, Punjab, India</div>
        </div>
      </div>
      <style>{`
        .contact-layout { display: grid; grid-template-columns: 1.4fr 1fr; gap: 32px; }
        .contact-info { display: flex; flex-direction: column; gap: 16px; padding-top: 8px; }
        .contact-row { display: flex; align-items: center; gap: 12px; color: var(--text-soft); }
        @media (max-width: 780px) { .contact-layout { grid-template-columns: 1fr; } }
      `}</style>
    </div>
  );
}
