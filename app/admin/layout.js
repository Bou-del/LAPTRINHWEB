'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function AdminLayout({ children }) {
  const pathname = usePathname();

  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <div style={{ padding: '16px 20px', color: 'white', fontWeight: 700, fontSize: '1.1rem', borderBottom: '1px solid rgba(255,255,255,0.1)', marginBottom: '8px' }}>
          ⚙️ Admin Panel
        </div>
        <Link href="/admin" className={pathname === '/admin' ? 'active' : ''}>
          📊 Dashboard
        </Link>
        <Link href="/admin/products" className={pathname.startsWith('/admin/products') ? 'active' : ''}>
          🎸 Sản phẩm
        </Link>
        <Link href="/admin/orders" className={pathname.startsWith('/admin/orders') ? 'active' : ''}>
          📦 Đơn hàng
        </Link>
        <Link href="/" style={{ borderTop: '1px solid rgba(255,255,255,0.1)', marginTop: '8px' }}>
          🏠 Về trang chủ
        </Link>
      </aside>
      <div className="admin-content">
        {children}
      </div>
    </div>
  );
}
