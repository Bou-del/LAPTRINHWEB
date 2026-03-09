'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function NewProductPage() {
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState({
    name: '', slug: '', description: '', price: '', stock: '', imageUrl: '', categoryId: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  useEffect(() => {
    fetch('/api/categories').then(r => r.json()).then(data => setCategories(data.categories || []));
  }, []);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm(f => {
      const updated = { ...f, [name]: value };
      if (name === 'name' && !f.slug) {
        updated.slug = value
          .toLowerCase()
          .normalize('NFD')
          .replace(/[\u0300-\u036f]/g, '')
          .replace(/[đĐ]/g, 'd')
          .replace(/\s+/g, '-')
          .replace(/[^a-z0-9-]/g, '');
      }
      return updated;
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    if (!form.name || !form.slug || !form.price || !form.stock || !form.categoryId) {
      setError('Vui lòng điền đầy đủ thông tin bắt buộc');
      return;
    }
    setLoading(true);
    const res = await fetch('/api/admin/products', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...form,
        price: parseFloat(form.price),
        stock: parseInt(form.stock),
        categoryId: parseInt(form.categoryId),
        imageUrl: form.imageUrl || `https://placehold.co/400x300?text=${encodeURIComponent(form.name)}`,
      }),
    });
    const data = await res.json();
    if (res.ok) {
      router.push('/admin/products');
    } else {
      setError(data.error || 'Có lỗi xảy ra');
      setLoading(false);
    }
  }

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
        <Link href="/admin/products" className="btn btn-secondary btn-sm">← Quay lại</Link>
        <h1 className="page-title" style={{ margin: 0 }}>+ Thêm sản phẩm mới</h1>
      </div>

      <div className="card">
        <div className="card-body">
          {error && <div className="alert alert-error">{error}</div>}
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
                <input type="text" name="imageUrl" value={form.imageUrl} onChange={handleChange} className="form-control" placeholder="https://..." />
              </div>
            </div>
            <div className="form-group">
              <label>Mô tả</label>
              <textarea name="description" value={form.description} onChange={handleChange} className="form-control" />
            </div>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? 'Đang lưu...' : '💾 Lưu sản phẩm'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
