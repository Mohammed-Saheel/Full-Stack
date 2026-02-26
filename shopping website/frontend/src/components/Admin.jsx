import React, { useState, useEffect } from 'react';
import { productsUrl } from '../api';

export default function Admin({ onChange }) {
  const [products, setProducts] = useState([]);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ name: '', price: '', description: '', category: '', imageUrl: '' });
  const [message, setMessage] = useState('');

  useEffect(() => { fetchAll(); }, []);

  async function fetchAll() {
    try {
      const res = await fetch(`${productsUrl()}`);
      const data = await res.json();
      setProducts(data);
    } catch (err) {
      console.error('Error fetching products:', err);
    }
  }

  function changeField(e) {
    const { name, value } = e.target;
    setForm(f => ({ ...f, [name]: value }));
  }

  async function submit(e) {
    e.preventDefault();
    const payload = { ...form, price: parseFloat(form.price || 0) };
    try {
      if (editing) {
        const res = await fetch(`${productsUrl()}/${editing}`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
        if (res.ok) setMessage('✅ Product updated successfully!');
      } else {
        const res = await fetch(`${productsUrl()}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
        if (res.ok) setMessage('✅ Product added successfully!');
      }
      setForm({ name: '', price: '', description: '', category: '', imageUrl: '' });
      setEditing(null);
      await fetchAll();
      if (onChange) onChange();
      setTimeout(() => setMessage(''), 3000);
    } catch (err) {
      setMessage('❌ Error: ' + err.message);
    }
  }

  async function remove(id) {
    if (!confirm('Are you sure? This cannot be undone.')) return;
    try {
      const res = await fetch(`${productsUrl()}/${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('Failed to delete product');
      setMessage('✅ Product deleted successfully!');
      await fetchAll();
      if (onChange) onChange();
      setTimeout(() => setMessage(''), 3000);
    } catch (err) {
      setMessage('❌ Error deleting: ' + err.message);
      setTimeout(() => setMessage(''), 3000);
    }
  }

  function startEdit(p) {
    setEditing(p._id);
    setForm({ name: p.name || '', price: String(p.price || ''), description: p.description || '', category: p.category || '', imageUrl: p.imageUrl || '' });
    window.scrollTo({top: 0, behavior: 'smooth'});
  }

  function cancelEdit() {
    setEditing(null);
    setForm({ name: '', price: '', description: '', category: '', imageUrl: '' });
  }

  return (
    <div>
      <div style={{textAlign:'center', marginBottom:'24px'}}>
        <img src="/logo.svg" alt="Nawrang Logo" style={{width:'80px', height:'80px', opacity:0.7}} />
      </div>
      <h2 className="section-title">📋 Admin Dashboard</h2>
      
      {message && (
        <div style={{
          background: message.includes('❌') ? '#f8d7da' : '#d4edda',
          color: message.includes('❌') ? '#721c24' : '#155724',
          padding: '12px 16px',
          borderRadius: '6px',
          marginBottom: '16px',
          border: message.includes('❌') ? '1px solid #f5c6cb' : '1px solid #c3e6cb',
          animation: 'fadeInDown 0.4s ease-out'
        }}>
          {message}
        </div>
      )}

      <div className="admin-form">
        <h3>{editing ? '✏️ Edit Product' : '➕ Add New Product'}</h3>
        <form onSubmit={submit}>
          <div className="form-row">
            <input name="name" placeholder="Product Name" value={form.name} onChange={changeField} required />
            <input name="price" type="number" placeholder="Price" step="0.01" value={form.price} onChange={changeField} required />
          </div>
          <div className="form-row">
            <input name="category" placeholder="Category (e.g., Cakes, Pastries)" value={form.category} onChange={changeField} />
            <input name="imageUrl" placeholder="Image URL" value={form.imageUrl} onChange={changeField} />
          </div>
          <div style={{ marginBottom: 12 }}>
            <textarea name="description" placeholder="Product Description" value={form.description} onChange={changeField} />
          </div>
          <div className="form-group">
            <button className="btn btn-primary" type="submit" style={{flex:1}}>{editing ? '💾 Update Product' : '➕ Add Product'}</button>
            {editing && <button type="button" className="btn btn-secondary" onClick={cancelEdit}>❌ Cancel</button>}
          </div>
        </form>
      </div>

      <div>
        <h3 className="section-title">📦 All Products ({products.length})</h3>
        {products.length === 0 ? (
          <p style={{textAlign:'center', color:'#9a7a72', padding:'40px 20px', fontSize:'16px'}}>📭 No products yet. Add one to get started!</p>
        ) : (
          <div className="product-grid">
            {products.map(p => (
              <div className="card" key={p._id}>
                <img src={p.imageUrl || 'https://picsum.photos/240/180?random=' + p._id} alt={p.name} />
                <div className="card-body">
                  <h4>{p.name}</h4>
                  {p.category && <p style={{fontSize:'13px', color:'#cd853f'}}>{p.category}</p>}
                  <p className="card-price">${p.price?.toFixed(2)}</p>
                  <div className="card-actions">
                    <button className="btn btn-secondary btn-small" onClick={() => startEdit(p)}>✏️ Edit</button>
                    <button className="btn btn-danger btn-small" onClick={() => remove(p._id)}>🗑️ Delete</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
