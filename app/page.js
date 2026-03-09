import Link from 'next/link';
import ProductCard from '../components/ProductCard';
import prisma from '../lib/db';

const CATEGORY_ICONS = {
  'dan-guitar': '🎸',
  'dan-piano-keyboard': '🎹',
  'trong-bo-go': '🥁',
  'nhac-cu-thoi': '🎺',
  'amply-loa': '🔊',
  'phu-kien-am-nhac': '🎵',
};

export default async function HomePage() {
  const categories = await prisma.category.findMany();
  const featuredProducts = await prisma.product.findMany({
    take: 8,
    orderBy: { createdAt: 'desc' },
    include: { category: true },
  });

  return (
    <>
      {/* Hero Banner */}
      <section className="hero">
        <div className="container">
          <h1>🎵 MusicGear</h1>
          <p>Cửa hàng dụng cụ âm nhạc chất lượng cao – Uy tín – Giá tốt</p>
          <Link href="/products" className="btn btn-primary" style={{ fontSize: '1rem', padding: '12px 30px' }}>
            Khám phá ngay →
          </Link>
        </div>
      </section>

      {/* Categories */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">Danh mục <span>sản phẩm</span></h2>
          <div className="grid grid-3">
            {categories.map(cat => (
              <Link key={cat.id} href={`/products?category=${cat.slug}`} className="category-card">
                <div className="category-icon">{CATEGORY_ICONS[cat.slug] || '🎼'}</div>
                <div className="category-name">{cat.name}</div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="section" style={{ background: '#f0f2f5', padding: '40px 20px' }}>
        <div className="container">
          <h2 className="section-title">Sản phẩm <span>nổi bật</span></h2>
          <div className="grid grid-4">
            {featuredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: '30px' }}>
            <Link href="/products" className="btn btn-outline">
              Xem tất cả sản phẩm →
            </Link>
          </div>
        </div>
      </section>

      {/* Why choose us */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">Tại sao chọn <span>MusicGear?</span></h2>
          <div className="grid grid-3">
            <div className="card">
              <div className="card-body" style={{ textAlign: 'center', padding: '30px' }}>
                <div style={{ fontSize: '2.5rem', marginBottom: '12px' }}>✅</div>
                <h3 style={{ marginBottom: '8px' }}>Hàng chính hãng</h3>
                <p style={{ color: '#666' }}>100% sản phẩm chính hãng, có bảo hành đầy đủ</p>
              </div>
            </div>
            <div className="card">
              <div className="card-body" style={{ textAlign: 'center', padding: '30px' }}>
                <div style={{ fontSize: '2.5rem', marginBottom: '12px' }}>🚚</div>
                <h3 style={{ marginBottom: '8px' }}>Giao hàng nhanh</h3>
                <p style={{ color: '#666' }}>Giao hàng toàn quốc trong 2-5 ngày làm việc</p>
              </div>
            </div>
            <div className="card">
              <div className="card-body" style={{ textAlign: 'center', padding: '30px' }}>
                <div style={{ fontSize: '2.5rem', marginBottom: '12px' }}>💰</div>
                <h3 style={{ marginBottom: '8px' }}>Giá tốt nhất</h3>
                <p style={{ color: '#666' }}>Cam kết giá tốt, hoàn tiền nếu rẻ hơn</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
