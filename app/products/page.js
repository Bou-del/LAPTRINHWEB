'use client';

import { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import ProductCard from '../../components/ProductCard';
import Link from 'next/link';

export default function ProductsPage() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);

  const page = parseInt(searchParams.get('page') || '1');
  const search = searchParams.get('search') || '';
  const category = searchParams.get('category') || '';
  const limit = 12;

  useEffect(() => {
    setLoading(true);
    const params = new URLSearchParams();
    if (search) params.set('search', search);
    if (category) params.set('category', category);
    params.set('page', page);
    params.set('limit', limit);

    fetch(`/api/products?${params}`)
      .then(r => r.json())
      .then(data => {
        setProducts(data.products || []);
        setTotal(data.total || 0);
        setLoading(false);
      });
  }, [search, category, page]);

  useEffect(() => {
    fetch('/api/categories')
      .then(r => r.json())
      .then(data => setCategories(data.categories || []));
  }, []);

  function handleSearch(e) {
    e.preventDefault();
    const q = e.target.search.value;
    const params = new URLSearchParams();
    if (q) params.set('search', q);
    if (category) params.set('category', category);
    router.push(`/products?${params}`);
  }

  function handleCategoryChange(e) {
    const params = new URLSearchParams();
    if (search) params.set('search', search);
    if (e.target.value) params.set('category', e.target.value);
    router.push(`/products?${params}`);
  }

  const totalPages = Math.ceil(total / limit);

  return (
    <div className="page">
      <div className="container">
        <h1 className="page-title">🎸 Tất cả sản phẩm</h1>

        {/* Search & Filter */}
        <div style={{ display: 'flex', gap: '16px', marginBottom: '24px', flexWrap: 'wrap' }}>
          <form onSubmit={handleSearch} className="search-bar" style={{ flex: 1, minWidth: '200px' }}>
            <input
              name="search"
              defaultValue={search}
              placeholder="Tìm kiếm sản phẩm..."
              className="form-control"
            />
            <button type="submit" className="btn btn-primary">Tìm</button>
          </form>
          <select
            value={category}
            onChange={handleCategoryChange}
            className="form-control"
            style={{ width: 'auto', minWidth: '180px' }}
          >
            <option value="">Tất cả danh mục</option>
            {categories.map(c => (
              <option key={c.id} value={c.slug}>{c.name}</option>
            ))}
          </select>
        </div>

        {/* Results count */}
        <p style={{ color: '#666', marginBottom: '16px', fontSize: '0.9rem' }}>
          Tìm thấy <strong>{total}</strong> sản phẩm
          {search && ` cho "${search}"`}
        </p>

        {/* Products */}
        {loading ? (
          <div className="loading">Đang tải...</div>
        ) : products.length === 0 ? (
          <div className="empty-state">
            <h3>Không tìm thấy sản phẩm</h3>
            <p>Hãy thử tìm kiếm với từ khóa khác</p>
            <Link href="/products" className="btn btn-primary" style={{ marginTop: '16px' }}>
              Xem tất cả
            </Link>
          </div>
        ) : (
          <>
            <div className="grid grid-4">
              {products.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="pagination">
                <button
                  className="pagination-btn"
                  disabled={page <= 1}
                  onClick={() => {
                    const params = new URLSearchParams();
                    if (search) params.set('search', search);
                    if (category) params.set('category', category);
                    params.set('page', page - 1);
                    router.push(`/products?${params}`);
                  }}
                >
                  ← Trước
                </button>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
                  <button
                    key={p}
                    className={`pagination-btn ${p === page ? 'active' : ''}`}
                    onClick={() => {
                      const params = new URLSearchParams();
                      if (search) params.set('search', search);
                      if (category) params.set('category', category);
                      params.set('page', p);
                      router.push(`/products?${params}`);
                    }}
                  >
                    {p}
                  </button>
                ))}
                <button
                  className="pagination-btn"
                  disabled={page >= totalPages}
                  onClick={() => {
                    const params = new URLSearchParams();
                    if (search) params.set('search', search);
                    if (category) params.set('category', category);
                    params.set('page', page + 1);
                    router.push(`/products?${params}`);
                  }}
                >
                  Tiếp →
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
