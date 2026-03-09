'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';

export default function Navbar() {
  const [user, setUser] = useState(null);
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    fetch('/api/auth/me')
      .then(r => r.json())
      .then(data => {
        if (data.user) setUser(data.user);
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    fetch('/api/cart')
      .then(r => r.json())
      .then(data => {
        if (data.items) {
          const count = data.items.reduce((s, i) => s + i.quantity, 0);
          setCartCount(count);
        }
      })
      .catch(() => {});
  }, []);

  async function handleLogout() {
    await fetch('/api/auth/logout', { method: 'POST' });
    window.location.href = '/';
  }

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <Link href="/" className="navbar-logo">🎸 MusicGear</Link>
        <ul className="navbar-links">
          <li><Link href="/">Trang chủ</Link></li>
          <li><Link href="/products">Sản phẩm</Link></li>
          <li>
            <Link href="/cart" className="cart-icon">
              🛒 Giỏ hàng
              {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
            </Link>
          </li>
          {user ? (
            <>
              <li><Link href="/account">👤 {user.name}</Link></li>
              {user.role === 'ADMIN' && <li><Link href="/admin">⚙️ Admin</Link></li>}
              <li>
                <button onClick={handleLogout} className="btn btn-outline btn-sm">
                  Đăng xuất
                </button>
              </li>
            </>
          ) : (
            <>
              <li><Link href="/login">Đăng nhập</Link></li>
              <li><Link href="/register" className="btn btn-primary btn-sm">Đăng ký</Link></li>
            </>
          )}
        </ul>
      </div>
    </nav>
  );
}
