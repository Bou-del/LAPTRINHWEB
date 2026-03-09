'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function AdminProductsPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');
  const router = useRouter();

  useEffect(() => {
    fetch('/api/auth/me')
      .then(r => r.json())
      .then(data => {
        if (!data.user || data.user.role !== 'ADMIN') {
          router.push('/login');
          return;
        }
        fetchProducts();
      });
  }, []);

  function fetchProducts() {
    fetch('/api/admin/products')
      .then(r => r.json())
      .then(data => {
        setProducts(data.products || []);
        setLoading(false);
      });
  }

  async function deleteProduct(id) {
    if (!confirm('Bạn có chắc muốn xóa sản phẩm này?')) return;
    const res = await fetch(`/api/admin/products/${id}`, { method: 'DELETE' });
    if (res.ok) {
      setMessage('Đã xóa sản phẩm');
      fetchProducts();
    }
  }

  if (loading) return <div className="loading">Đang tải...</div>;

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <h1 className="page-title" style={{ margin: 0 }}>🎸 Quản lý sản phẩm</h1>
        <Link href="/admin/products/new" className="btn btn-primary">+ Thêm sản phẩm</Link>
      </div>

      {message && <div className="alert alert-success">{message}</div>}

      <table className="table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Ảnh</th>
            <th>Tên sản phẩm</th>
            <th>Danh mục</th>
            <th>Giá</th>
            <th>Tồn kho</th>
            <th>Thao tác</th>
          </tr>
        </thead>
        <tbody>
          {products.map(p => (
            <tr key={p.id}>
              <td>#{p.id}</td>
              <td>
                <img src={p.imageUrl} alt={p.name} style={{ width: '50px', height: '40px', objectFit: 'cover', borderRadius: '4px' }} />
              </td>
              <td>
                <strong>{p.name}</strong>
              </td>
              <td>{p.category?.name}</td>
              <td style={{ color: '#e94560', fontWeight: 600 }}>
                {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(p.price)}
              </td>
              <td>{p.stock}</td>
              <td>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <Link href={`/admin/products/${p.id}`} className="btn btn-secondary btn-sm">✏️ Sửa</Link>
                  <button onClick={() => deleteProduct(p.id)} className="btn btn-danger btn-sm">🗑️ Xóa</button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
