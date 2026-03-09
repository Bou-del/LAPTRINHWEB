'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

const STATUS_MAP = {
  PENDING: { label: 'Chờ xử lý', cls: 'badge-pending' },
  DONE: { label: 'Hoàn thành', cls: 'badge-done' },
  CANCELLED: { label: 'Đã hủy', cls: 'badge-cancelled' },
};

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState([]);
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
        fetchOrders();
      });
  }, []);

  function fetchOrders() {
    fetch('/api/admin/orders')
      .then(r => r.json())
      .then(data => {
        setOrders(data.orders || []);
        setLoading(false);
      });
  }

  async function updateStatus(id, status) {
    const res = await fetch(`/api/admin/orders/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      setMessage('Đã cập nhật trạng thái đơn hàng');
      fetchOrders();
    }
  }

  if (loading) return <div className="loading">Đang tải...</div>;

  return (
    <div>
      <h1 className="page-title">📦 Quản lý đơn hàng</h1>
      {message && <div className="alert alert-success">{message}</div>}

      <table className="table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Khách hàng</th>
            <th>SĐT</th>
            <th>Địa chỉ</th>
            <th>Tổng tiền</th>
            <th>Ngày đặt</th>
            <th>Trạng thái</th>
            <th>Thao tác</th>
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
                <td>{order.shippingName}</td>
                <td>{order.shippingPhone}</td>
                <td style={{ fontSize: '0.85rem', maxWidth: '150px' }}>{order.shippingAddress}</td>
                <td style={{ color: '#e94560', fontWeight: 600 }}>{total}</td>
                <td>{date}</td>
                <td>
                  <span className={`badge ${status.cls}`}>{status.label}</span>
                </td>
                <td>
                  <select
                    value={order.status}
                    onChange={e => updateStatus(order.id, e.target.value)}
                    className="form-control"
                    style={{ padding: '4px 8px', fontSize: '0.85rem' }}
                  >
                    <option value="PENDING">Chờ xử lý</option>
                    <option value="DONE">Hoàn thành</option>
                    <option value="CANCELLED">Đã hủy</option>
                  </select>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
