'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function CartPage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    fetchCart();
  }, []);

  function fetchCart() {
    fetch('/api/cart')
      .then(r => r.json())
      .then(data => {
        setItems(data.items || []);
        setLoading(false);
      });
  }

  async function updateQty(cartItemId, qty) {
    await fetch(`/api/cart/${cartItemId}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ quantity: qty }),
    });
    fetchCart();
  }

  async function removeItem(cartItemId) {
    await fetch(`/api/cart/${cartItemId}`, { method: 'DELETE' });
    fetchCart();
  }

  const total = items.reduce((s, item) => s + item.product.price * item.quantity, 0);
  const formattedTotal = new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(total);

  if (loading) return <div className="page"><div className="container"><div className="loading">Đang tải...</div></div></div>;

  return (
    <div className="page">
      <div className="container">
        <h1 className="page-title">🛒 Giỏ hàng</h1>

        {items.length === 0 ? (
          <div className="empty-state">
            <div style={{ fontSize: '4rem' }}>🛒</div>
            <h3>Giỏ hàng trống</h3>
            <p>Hãy thêm sản phẩm vào giỏ hàng</p>
            <Link href="/products" className="btn btn-primary" style={{ marginTop: '16px' }}>
              Mua sắm ngay
            </Link>
          </div>
        ) : (
          <>
            <div className="card">
              <div className="card-body">
                {items.map(item => {
                  const price = new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(item.product.price);
                  const subtotal = new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(item.product.price * item.quantity);
                  return (
                    <div key={item.id} className="cart-item">
                      <img src={item.product.imageUrl} alt={item.product.name} className="cart-item-img" />
                      <div className="cart-item-info">
                        <p className="cart-item-name">{item.product.name}</p>
                        <p className="cart-item-price">{price}</p>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <input
                          type="number"
                          min="1"
                          max={item.product.stock}
                          value={item.quantity}
                          onChange={e => {
                            const v = parseInt(e.target.value);
                            if (v >= 1 && v <= item.product.stock) updateQty(item.id, v);
                          }}
                          className="qty-input"
                        />
                        <button onClick={() => removeItem(item.id)} className="btn btn-danger btn-sm">🗑️</button>
                      </div>
                      <div style={{ minWidth: '120px', textAlign: 'right', fontWeight: 600 }}>
                        {subtotal}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="cart-summary">
              <p className="cart-total">Tổng cộng: {formattedTotal}</p>
              <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
                <Link href="/products" className="btn btn-secondary">← Tiếp tục mua</Link>
                <button onClick={() => router.push('/checkout')} className="btn btn-primary">
                  Đặt hàng →
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
