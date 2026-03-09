'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function CheckoutPage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();

  const [form, setForm] = useState({
    shippingName: '',
    shippingPhone: '',
    shippingAddress: '',
    note: '',
  });

  useEffect(() => {
    fetch('/api/cart')
      .then(r => r.json())
      .then(data => {
        setItems(data.items || []);
        setLoading(false);
      });
  }, []);

  function handleChange(e) {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!form.shippingName || !form.shippingPhone || !form.shippingAddress) {
      setError('Vui lòng điền đầy đủ thông tin bắt buộc');
      return;
    }
    setSubmitting(true);
    setError('');
    const res = await fetch('/api/orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    });
    const data = await res.json();
    if (res.ok) {
      router.push(`/order-success?orderId=${data.order.id}`);
    } else {
      setError(data.error || 'Có lỗi xảy ra');
      setSubmitting(false);
    }
  }

  const total = items.reduce((s, item) => s + item.product.price * item.quantity, 0);
  const formattedTotal = new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(total);

  if (loading) return <div className="page"><div className="container"><div className="loading">Đang tải...</div></div></div>;

  if (items.length === 0) {
    return (
      <div className="page">
        <div className="container">
          <div className="empty-state">
            <h3>Giỏ hàng trống</h3>
            <Link href="/products" className="btn btn-primary" style={{ marginTop: '16px' }}>Mua sắm ngay</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="container">
        <h1 className="page-title">📦 Đặt hàng</h1>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px' }}>
          {/* Form */}
          <div>
            <div className="card">
              <div className="card-body">
                <h2 style={{ marginBottom: '20px', fontSize: '1.2rem' }}>Thông tin giao hàng</h2>
                {error && <div className="alert alert-error">{error}</div>}
                <form onSubmit={handleSubmit}>
                  <div className="form-group">
                    <label>Họ và tên *</label>
                    <input
                      type="text"
                      name="shippingName"
                      value={form.shippingName}
                      onChange={handleChange}
                      className="form-control"
                      placeholder="Nguyễn Văn A"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Số điện thoại *</label>
                    <input
                      type="tel"
                      name="shippingPhone"
                      value={form.shippingPhone}
                      onChange={handleChange}
                      className="form-control"
                      placeholder="0912345678"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Địa chỉ giao hàng *</label>
                    <textarea
                      name="shippingAddress"
                      value={form.shippingAddress}
                      onChange={handleChange}
                      className="form-control"
                      placeholder="Số nhà, đường, phường/xã, quận/huyện, tỉnh/thành phố"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Ghi chú</label>
                    <textarea
                      name="note"
                      value={form.note}
                      onChange={handleChange}
                      className="form-control"
                      placeholder="Ghi chú cho đơn hàng (tùy chọn)"
                      style={{ minHeight: '70px' }}
                    />
                  </div>
                  <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '12px' }} disabled={submitting}>
                    {submitting ? 'Đang xử lý...' : '✅ Xác nhận đặt hàng'}
                  </button>
                </form>
              </div>
            </div>
          </div>

          {/* Order summary */}
          <div>
            <div className="card">
              <div className="card-body">
                <h2 style={{ marginBottom: '20px', fontSize: '1.2rem' }}>Tóm tắt đơn hàng</h2>
                {items.map(item => {
                  const subtotal = new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(item.product.price * item.quantity);
                  return (
                    <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px', fontSize: '0.9rem' }}>
                      <span>{item.product.name} x{item.quantity}</span>
                      <span style={{ fontWeight: 600 }}>{subtotal}</span>
                    </div>
                  );
                })}
                <hr style={{ margin: '16px 0' }} />
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.1rem', fontWeight: 700 }}>
                  <span>Tổng cộng:</span>
                  <span style={{ color: '#e94560' }}>{formattedTotal}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
