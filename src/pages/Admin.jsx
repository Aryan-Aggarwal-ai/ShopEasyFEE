import { useState } from 'react';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, LineElement, PointElement, ArcElement, Title, Tooltip, Legend } from 'chart.js';
import { Bar, Line, Doughnut } from 'react-chartjs-2';
import { Package, Users, ShoppingBag, IndianRupee, Sparkles, Search, Trash2, Edit2, Plus } from 'lucide-react';
import { useProducts } from '../store/hooks';
import { CATEGORIES } from '../data/products';
import { currency, loadJSON } from '../utils/storage';
import { adminInsights } from '../utils/ai';
import { Modal } from '../components/Modal';

ChartJS.register(CategoryScale, LinearScale, BarElement, LineElement, PointElement, ArcElement, Title, Tooltip, Legend);

const TABS = ['Overview', 'Products', 'Orders', 'Users', 'Analytics'];
const STATUSES = ['Ordered', 'Confirmed', 'Packed', 'Shipped', 'Delivered', 'Cancelled'];

export default function Admin() {
  const { products, addProduct, updateProduct, deleteProduct, orders, updateOrderStatus } = useProducts();
  const [tab, setTab] = useState('Overview');
  const [search, setSearch] = useState('');
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(null);

  const users = loadJSON('registeredUsers', []);
  const totalRevenue = orders.reduce((s, o) => s + o.total, 0);

  const insights = adminInsights(products, orders);

  const categoryChartData = {
    labels: CATEGORIES.map((c) => c.name),
    datasets: [{
      label: 'Reviews (engagement)',
      data: CATEGORIES.map((c) => products.filter((p) => p.category === c.id).reduce((s, p) => s + p.reviews, 0)),
      backgroundColor: ['#C98A93', '#E4CFA0', '#8C6E7A', '#A5555F', '#F1D9D3', '#D69AA2'],
    }],
  };

  const revenueByStatus = {
    labels: STATUSES,
    datasets: [{
      label: 'Orders',
      data: STATUSES.map((s) => orders.filter((o) => o.status === s).length),
      backgroundColor: '#C98A93',
      borderRadius: 6,
    }],
  };

  const salesTrend = {
    labels: orders.slice(0, 7).reverse().map((o) => new Date(o.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })),
    datasets: [{
      label: 'Order Value (₹)',
      data: orders.slice(0, 7).reverse().map((o) => o.total),
      borderColor: '#A5555F',
      backgroundColor: 'rgba(165,85,95,0.15)',
      tension: 0.4,
      fill: true,
    }],
  };

  const filteredProducts = products.filter((p) => p.name.toLowerCase().includes(search.toLowerCase()));

  const openEditor = (product) => {
    setEditing(product);
    setForm(product || { name: '', category: 'fashion', brand: '', description: '', price: 0, salePrice: 0, discount: 0, rating: 4.5, reviews: 0, image: '', sizes: [], colors: [], stock: 10, featured: false, bestseller: false, tags: [] });
  };

  const saveProduct = (e) => {
    e.preventDefault();
    if (editing?.id) updateProduct(editing.id, form);
    else addProduct(form);
    setEditing(null);
    setForm(null);
  };

  return (
    <div className="container section" style={{ paddingTop: 40 }}>
      <div className="section-head"><div><h2>Smart Store Dashboard</h2><p>Admin overview & controls (demo data, localStorage-backed).</p></div></div>

      <div className="admin-tabs">
        {TABS.map((t) => <button key={t} className={tab === t ? 'active' : ''} onClick={() => setTab(t)}>{t}</button>)}
      </div>

      {tab === 'Overview' && (
        <>
          <div className="grid grid-4" style={{ marginBottom: 32 }}>
            <div className="card stat-card"><Package size={20} /><span>{products.length}</span><label>Total Products</label></div>
            <div className="card stat-card"><Users size={20} /><span>{users.length}</span><label>Total Users</label></div>
            <div className="card stat-card"><ShoppingBag size={20} /><span>{orders.length}</span><label>Total Orders</label></div>
            <div className="card stat-card"><IndianRupee size={20} /><span>{currency(totalRevenue)}</span><label>Total Revenue</label></div>
          </div>
          <div className="card" style={{ padding: 24 }}>
            <div className="gf-head" style={{ color: 'var(--rose-deep)', marginBottom: 16 }}><Sparkles size={20} /><h3 style={{ color: 'var(--text)', fontSize: '1.1rem' }}>Smart Store Insights</h3></div>
            {insights.map((line, i) => <p key={i} style={{ marginBottom: 8 }}>✦ {line}</p>)}
          </div>
        </>
      )}

      {tab === 'Products' && (
        <>
          <div className="admin-toolbar">
            <div className="nav-search" style={{ maxWidth: 300 }}><Search size={16} /><input placeholder="Search products..." value={search} onChange={(e) => setSearch(e.target.value)} /></div>
            <button className="btn btn-primary btn-sm" onClick={() => openEditor(null)}><Plus size={14} /> Add Product</button>
          </div>
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead><tr><th>Product</th><th>Category</th><th>Price</th><th>Stock</th><th>Featured</th><th></th></tr></thead>
              <tbody>
                {filteredProducts.map((p) => (
                  <tr key={p.id}>
                    <td className="admin-prod"><img src={p.image} alt="" /> {p.name}</td>
                    <td style={{ textTransform: 'capitalize' }}>{p.category}</td>
                    <td>{currency(p.salePrice)}</td>
                    <td>{p.stock}</td>
                    <td>{p.featured ? 'Yes' : 'No'}</td>
                    <td className="admin-actions">
                      <button onClick={() => openEditor(p)}><Edit2 size={14} /></button>
                      <button onClick={() => deleteProduct(p.id)}><Trash2 size={14} /></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}

      {tab === 'Orders' && (
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead><tr><th>Order ID</th><th>Date</th><th>Items</th><th>Total</th><th>Status</th></tr></thead>
            <tbody>
              {orders.map((o) => (
                <tr key={o.id}>
                  <td>{o.id}</td>
                  <td>{new Date(o.date).toLocaleDateString('en-IN')}</td>
                  <td>{o.items.length}</td>
                  <td>{currency(o.total)}</td>
                  <td>
                    <select value={o.status} onChange={(e) => updateOrderStatus(o.id, e.target.value)}>
                      {STATUSES.map((s) => <option key={s}>{s}</option>)}
                    </select>
                  </td>
                </tr>
              ))}
              {!orders.length && <tr><td colSpan={5} style={{ textAlign: 'center', padding: 24 }}>No orders placed yet.</td></tr>}
            </tbody>
          </table>
        </div>
      )}

      {tab === 'Users' && (
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead><tr><th>Name</th><th>Email</th><th>Phone</th><th>Status</th></tr></thead>
            <tbody>
              {users.map((u) => (
                <tr key={u.id}><td>{u.name}</td><td>{u.email}</td><td>{u.phone}</td><td>{u.blocked ? 'Blocked' : 'Active'}</td></tr>
              ))}
              {!users.length && <tr><td colSpan={4} style={{ textAlign: 'center', padding: 24 }}>No registered demo users yet — try signing up.</td></tr>}
            </tbody>
          </table>
        </div>
      )}

      {tab === 'Analytics' && (
        <div className="grid grid-2">
          <div className="card" style={{ padding: 20 }}><h4 style={{ marginBottom: 16 }}>Category Engagement</h4><Doughnut data={categoryChartData} /></div>
          <div className="card" style={{ padding: 20 }}><h4 style={{ marginBottom: 16 }}>Orders by Status</h4><Bar data={revenueByStatus} /></div>
          <div className="card" style={{ padding: 20, gridColumn: '1 / -1' }}><h4 style={{ marginBottom: 16 }}>Recent Order Value Trend</h4>{orders.length ? <Line data={salesTrend} /> : <p>Place a few demo orders to see this chart populate.</p>}</div>
        </div>
      )}

      <Modal open={!!editing || !!form} onClose={() => { setEditing(null); setForm(null); }} title={editing?.id ? 'Edit Product' : 'Add Product'} width={520}>
        {form && (
          <form onSubmit={saveProduct}>
            <div className="field"><label>Name</label><input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></div>
            <div className="grid grid-2">
              <div className="field"><label>Category</label>
                <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
                  {CATEGORIES.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
              </div>
              <div className="field"><label>Brand</label><input value={form.brand} onChange={(e) => setForm({ ...form, brand: e.target.value })} /></div>
            </div>
            <div className="grid grid-2">
              <div className="field"><label>Price (₹)</label><input type="number" value={form.price} onChange={(e) => setForm({ ...form, price: Number(e.target.value) })} /></div>
              <div className="field"><label>Sale Price (₹)</label><input type="number" value={form.salePrice} onChange={(e) => setForm({ ...form, salePrice: Number(e.target.value) })} /></div>
            </div>
            <div className="grid grid-2">
              <div className="field"><label>Stock</label><input type="number" value={form.stock} onChange={(e) => setForm({ ...form, stock: Number(e.target.value) })} /></div>
              <div className="field"><label>Image URL</label><input value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} /></div>
            </div>
            <div className="field"><label>Description</label><textarea rows={3} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} /></div>
            <div style={{ display: 'flex', gap: 16, marginBottom: 16 }}>
              <label className="filter-check"><input type="checkbox" checked={form.featured} onChange={(e) => setForm({ ...form, featured: e.target.checked })} /> Featured</label>
              <label className="filter-check"><input type="checkbox" checked={form.bestseller} onChange={(e) => setForm({ ...form, bestseller: e.target.checked })} /> Bestseller</label>
            </div>
            <button className="btn btn-primary" style={{ width: '100%' }} type="submit">Save Product</button>
          </form>
        )}
      </Modal>

      <style>{`
        .admin-tabs { display: flex; gap: 8px; margin-bottom: 28px; flex-wrap: wrap; }
        .admin-tabs button { background: var(--surface-tint); border: none; padding: 9px 18px; border-radius: 999px; font-size: 0.85rem; font-weight: 600; }
        .admin-tabs button.active { background: var(--rose-deep); color: #fff; }
        .stat-card { padding: 22px; display: flex; flex-direction: column; gap: 6px; color: var(--rose-deep); }
        .stat-card span { font-family: var(--serif); font-size: 1.6rem; color: var(--text); }
        .stat-card label { font-size: 0.8rem; color: var(--text-soft); }
        .admin-toolbar { display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; flex-wrap: wrap; gap: 12px; }
        .admin-table-wrap { overflow-x: auto; background: var(--surface); border-radius: var(--radius-m); border: 1px solid var(--line); }
        .admin-table { width: 100%; border-collapse: collapse; font-size: 0.85rem; min-width: 600px; }
        .admin-table th { text-align: left; padding: 14px 16px; background: var(--surface-tint); font-size: 0.75rem; text-transform: uppercase; letter-spacing: 0.03em; color: var(--text-faint); }
        .admin-table td { padding: 12px 16px; border-top: 1px solid var(--line); }
        .admin-prod { display: flex; align-items: center; gap: 10px; }
        .admin-prod img { width: 32px; height: 32px; border-radius: 8px; object-fit: cover; }
        .admin-actions button { background: none; border: none; margin-right: 8px; color: var(--text-soft); }
        .admin-actions button:hover { color: var(--rose-deep); }
      `}</style>
    </div>
  );
}
