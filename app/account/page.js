'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

const STATUS_MAP = {
  PENDING: { label: 'Chờ xử lý', cls: 'badge-pending' },
  DONE: { label: 'Hoàn thành', cls: 'badge-done' },
  CANCELLED: { label: 'Đã hủy', cls: 'badge-cancelled' },
};

export default function AccountPage() {
  const [user, setUser] = useState(null);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    fetch('/api/auth/me')
      .then(r => r.json())
      .then(data => {
        if (!data.user) {
          router.push('/login?redirect=/account');
        } else {
          setUser(data.user);
          return fetch('/api/orders');
        }
      })
      .then(r => r && r.json())
      .then(data => {
        if (data) setOrders(data.orders || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) return <div className="page"><div className="container"><div className="loading">Đang tải...</div></div></div>;
  if (!user) return null;

  return (
    <div className="page">
      <div className="container">
        <h1 className="page-title">👤 Tài khoản của tôi</h1>

        <div className="card" style={{ marginBottom: '30px' }}>
          <div className="card-body">
            <h2 style={{ marginBottom: '12px' }}>Thông tin tài khoản</h2>
            <p><strong>Tên:</strong> {user.name}</p>
            <p><strong>Email:</strong> {user.email}</p>
            <p><strong>Vai trò:</strong> {user.role === 'ADMIN' ? '⚙️ Quản trị viên' : '👤 Người dùng'}</p>
          </div>
        </div>

        <h2 style={{ fontSize: '1.4rem', marginBottom: '16px' }}>📦 Đơn hàng của tôi</h2>

        {orders.length === 0 ? (
          <div className="empty-state">
            <div style={{ fontSize: '3rem' }}>📦</div>
            <h3>Chưa có đơn hàng nào</h3>
            <Link href="/products" className="btn btn-primary" style={{ marginTop: '16px' }}>
              Mua sắm ngay
            </Link>
          </div>
        ) : (
          <table className="table">
            <thead>
              <tr>
                <th>Mã đơn</th>
                <th>Ngày đặt</th>
                <th>Tổng tiền</th>
                <th>Địa chỉ</th>
                <th>Trạng thái</th>
              </tr>
            </thead>
            <tbody>
              {orders.map(order => {
                const status = STATUS_MAP[order.status] || { label: order.status, cls: '' };
                const total = new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(order.total);
                const date = new Date(order.createdAt).toLocaleDateString('vi-VN');
                return (
                  <tr key={order.id}>
                    <td><strong>#{order.id}</strong></td>
                    <td>{date}</td>
                    <td style={{ color: '#e94560', fontWeight: 600 }}>{total}</td>
                    <td style={{ fontSize: '0.85rem', maxWidth: '200px' }}>{order.shippingAddress}</td>
                    <td>
                      <span className={`badge ${status.cls}`}>{status.label}</span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
