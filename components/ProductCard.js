import Link from 'next/link';

export default function ProductCard({ product }) {
  const formattedPrice = new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND',
  }).format(product.price);

  return (
    <div className="card">
      <img
        src={product.imageUrl}
        alt={product.name}
        className="card-img"
      />
      <div className="card-body">
        <p style={{ fontSize: '0.8rem', color: '#888', marginBottom: '4px' }}>
          {product.category?.name}
        </p>
        <h3 className="card-title">{product.name}</h3>
        <p className="card-price">{formattedPrice}</p>
        <p style={{ fontSize: '0.85rem', color: '#666', marginBottom: '10px' }}>
          Còn {product.stock} sản phẩm
        </p>
        <Link href={`/products/${product.slug}`} className="btn btn-primary" style={{ width: '100%', textAlign: 'center' }}>
          Xem chi tiết
        </Link>
      </div>
    </div>
  );
}
