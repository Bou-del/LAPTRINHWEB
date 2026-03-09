'use client';

import { useSearchParams } from 'next/navigation';
import Link from 'next/link';

export default function OrderSuccessPage() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get('orderId');

  return (
    <div className="page">
      <div className="container">
        <div style={{ textAlign: 'center', maxWidth: '500px', margin: '0 auto', padding: '60px 20px' }}>
          <div style={{ fontSize: '5rem', marginBottom: '20px' }}>🎉</div>
          <h1 style={{ fontSize: '2rem', color: '#1a1a2e', marginBottom: '12px' }}>
            Đặt hàng thành công!
          </h1>
          <p style={{ color: '#666', marginBottom: '8px', fontSize: '1.1rem' }}>
            Cảm ơn bạn đã tin tưởng MusicGear.
          </p>
          {orderId && (
            <p style={{ color: '#888', marginBottom: '24px' }}>
              Mã đơn hàng: <strong style={{ color: '#e94560' }}>#{orderId}</strong>
            </p>
          )}
          <p style={{ color: '#666', marginBottom: '30px', fontSize: '0.95rem' }}>
            Chúng tôi sẽ liên hệ với bạn trong thời gian sớm nhất để xác nhận đơn hàng.
          </p>
          <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
            <Link href="/account" className="btn btn-outline">
              Xem đơn hàng của tôi
            </Link>
            <Link href="/products" className="btn btn-primary">
              Tiếp tục mua sắm
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
