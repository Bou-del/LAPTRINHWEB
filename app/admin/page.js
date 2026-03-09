'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    fetch('/api/auth/me')
      .then(r => r.json())
      .then(data => {
        if (!data.user || data.user.role !== 'ADMIN') {
          router.push('/login');
          return;
        }
        return fetch('/api/admin/stats');
      })
      .then(r => r && r.json())
      .then(data => {
        if (data) setStats(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) return <div className="loading">Đang tải...</div>;

  return (
    <div>
      <h1 className="page-title">📊 Dashboard</h1>

      {stats && (
        <div className="grid grid-4" style={{ marginBottom: '30px' }}>
          <div className="card">
            <div className="card-body" style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '2rem', marginBottom: '8px' }}>📦</div>
              <div style={{ fontSize: '2rem', fontWeight: 700, color: '#e94560' }}>{stats.totalOrders}</div>
              <div style={{ color: '#666' }}>Đơn hàng</div>
            </div>
          </div>
          <div className="card">
            <div className="card-body" style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '2rem', marginBottom: '8px' }}>🎸</div>
              <div style={{ fontSize: '2rem', fontWeight: 700, color: '#e94560' }}>{stats.totalProducts}</div>
              <div style={{ color: '#666' }}>Sản phẩm</div>
            </div>
          </div>
          <div className="card">
            <div className="card-body" style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '2rem', marginBottom: '8px' }}>👥</div>
              <div style={{ fontSize: '2rem', fontWeight: 700, color: '#e94560' }}>{stats.totalUsers}</div>
              <div style={{ color: '#666' }}>Người dùng</div>
            </div>
          </div>
          <div className="card">
            <div className="card-body" style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '2rem', marginBottom: '8px' }}>💰</div>
              <div style={{ fontSize: '1.2rem', fontWeight: 700, color: '#e94560' }}>
                {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(stats.totalRevenue)}
              </div>
              <div style={{ color: '#666' }}>Doanh thu</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
