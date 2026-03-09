'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';

export default function ProductDetailPage() {
  const { slug } = useParams();
  const router = useRouter();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [qty, setQty] = useState(1);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    fetch(`/api/products/${slug}`)
      .then(r => r.json())
      .then(data => {
        if (data.product) {
          setProduct(data.product);
        }
        setLoading(false);
      });
  }, [slug]);

  async function addToCart() {
    setMessage('');
    setError('');
    const res = await fetch('/api/cart', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ productId: product.id, quantity: qty }),
    });
    const data = await res.json();
    if (res.ok) {
      setMessage('Đã thêm vào giỏ hàng!');
    } else {
      setError(data.error || 'Có lỗi xảy ra');
    }
  }

  if (loading) return <div className="page"><div className="container"><div className="loading">Đang tải...</div></div></div>;
  if (!product) return <div className="page"><div className="container"><div className="empty-state"><h3>Không tìm thấy sản phẩm</h3><Link href="/products" className="btn btn-primary">← Quay lại</Link></div></div></div>;

  const formattedPrice = new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(product.price);

  return (
    <div className="page">
      <div className="container">
        <p style={{ marginBottom: '16px', color: '#888', fontSize: '0.9rem' }}>
          <Link href="/">Trang chủ</Link> / <Link href="/products">Sản phẩm</Link> / {product.name}
        </p>

        <div className="product-detail">
          <div>
            <img src={product.imageUrl} alt={product.name} className="product-detail-img" />
          </div>
          <div>
            <p style={{ color: '#888', fontSize: '0.9rem', marginBottom: '8px' }}>
              📁 {product.category?.name}
            </p>
            <h1 className="product-detail-title">{product.name}</h1>
            <p className="product-detail-price">{formattedPrice}</p>
            <p className="product-detail-stock">
              {product.stock > 0
                ? `✅ Còn hàng (${product.stock} sản phẩm)`
                : '❌ Hết hàng'}
            </p>
            <p className="product-detail-desc">{product.description}</p>

            {message && <div className="alert alert-success">{message}</div>}
            {error && <div className="alert alert-error">{error}</div>}

            {product.stock > 0 && (
              <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                <input
                  type="number"
                  min="1"
                  max={product.stock}
                  value={qty}
                  onChange={e => setQty(Math.max(1, Math.min(product.stock, parseInt(e.target.value) || 1)))}
                  className="qty-input"
                  style={{ width: '80px', padding: '10px' }}
                />
                <button onClick={addToCart} className="btn btn-primary" style={{ flex: 1, padding: '12px' }}>
                  🛒 Thêm vào giỏ
                </button>
              </div>
            )}

            <div style={{ marginTop: '16px' }}>
              <Link href="/cart" className="btn btn-outline" style={{ marginRight: '10px' }}>
                Xem giỏ hàng
              </Link>
              <Link href="/products" className="btn btn-secondary">
                ← Tiếp tục mua
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
