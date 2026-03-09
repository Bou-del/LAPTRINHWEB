'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';

export default function EditProductPage() {
  const { id } = useParams();
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState(null);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  useEffect(() => {
    Promise.all([
      fetch('/api/categories').then(r => r.json()),
      fetch(`/api/admin/products/${id}`).then(r => r.json()),
    ]).then(([catData, prodData]) => {
      setCategories(catData.categories || []);
      if (prodData.product) {
        const p = prodData.product;
        setForm({
          name: p.name, slug: p.slug, description: p.description,
          price: p.price, stock: p.stock, imageUrl: p.imageUrl,
          categoryId: p.categoryId,
        });
      }
    });
  }, [id]);

  function handleChange(e) {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setMessage('');
    setLoading(true);
    const res = await fetch(`/api/admin/products/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...form,
        price: parseFloat(form.price),
        stock: parseInt(form.stock),
        categoryId: parseInt(form.categoryId),
      }),
    });
    const data = await res.json();
    if (res.ok) {
      setMessage('Đã cập nhật sản phẩm thành công!');
    } else {
      setError(data.error || 'Có lỗi xảy ra');
    }
    setLoading(false);
  }

  if (!form) return <div className="loading">Đang tải...</div>;

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
        <Link href="/admin/products" className="btn btn-secondary btn-sm">← Quay lại</Link>
        <h1 className="page-title" style={{ margin: 0 }}>✏️ Sửa sản phẩm</h1>
      </div>

      <div className="card">
        <div className="card-body">
          {error && <div className="alert alert-error">{error}</div>}
          {message && <div className="alert alert-success">{message}</div>}
          <form onSubmit={handleSubmit}>
            <div className="grid grid-2">
              <div className="form-group">
                <label>Tên sản phẩm *</label>
                <input type="text" name="name" value={form.name} onChange={handleChange} className="form-control" required />
              </div>
              <div className="form-group">
                <label>Slug *</label>
                <input type="text" name="slug" value={form.slug} onChange={handleChange} className="form-control" required />
              </div>
              <div className="form-group">
                <label>Giá (VND) *</label>
                <input type="number" name="price" value={form.price} onChange={handleChange} className="form-control" min="0" required />
              </div>
              <div className="form-group">
                <label>Tồn kho *</label>
                <input type="number" name="stock" value={form.stock} onChange={handleChange} className="form-control" min="0" required />
              </div>
              <div className="form-group">
                <label>Danh mục *</label>
                <select name="categoryId" value={form.categoryId} onChange={handleChange} className="form-control" required>
                  <option value="">Chọn danh mục</option>
                  {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label>URL ảnh</label>
                <input type="text" name="imageUrl" value={form.imageUrl} onChange={handleChange} className="form-control" />
              </div>
            </div>
            <div className="form-group">
              <label>Mô tả</label>
              <textarea name="description" value={form.description} onChange={handleChange} className="form-control" />
            </div>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? 'Đang lưu...' : '💾 Cập nhật'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
