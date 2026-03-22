import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useProducts } from '../../../context/ProductContext';
import './ProductCompare.css';

const ProductCompare = () => {
  const { products } = useProducts();
  const [selectedIds, setSelectedIds] = useState([]);

  const maxCompare = 4;
  const hasProduct = (id) => selectedIds.includes(id);

  const toggleProduct = (id) => {
    if (hasProduct(id)) {
      setSelectedIds(selectedIds.filter(i => i !== id));
    } else if (selectedIds.length < maxCompare) {
      setSelectedIds([...selectedIds, id]);
    }
  };

  const clearAll = () => setSelectedIds([]);

  const selectedProducts = selectedIds.map(id => products.find(p => p.id === id)).filter(Boolean);

  const comparisonFields = [
    { key: 'imageUrl', label: 'Hình ảnh', render: (p) => p?.thumbnail || p?.image ? <img src={p.thumbnail || p.image} alt={p.name} className="compare-img" /> : '-' },
    { key: 'name', label: 'Tên sản phẩm', render: (p) => p?.name || '-' },
    { key: 'price', label: 'Giá', render: (p) => p?.price ? new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND', maximumFractionDigits: 0 }).format(p.price) : '-' },
    { key: 'originalPrice', label: 'Giá gốc', render: (p) => p?.originalPrice ? new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND', maximumFractionDigits: 0 }).format(p.originalPrice) : '-' },
    { key: 'discount', label: 'Giảm giá', render: (p) => p?.discount ? `${p.discount}%` : '-' },
    { key: 'brand', label: 'Thương hiệu', render: (p) => p?.brand || '-' },
    { key: 'category', label: 'Danh mục', render: (p) => p?.category || '-' },
    { key: 'stock', label: 'Tình trạng', render: (p) => p?.stock > 0 ? `Còn hàng (${p.stock})` : 'Hết hàng' },
    { key: 'cpu', label: 'CPU', render: (p) => p?.specs?.cpu || '-' },
    { key: 'ram', label: 'RAM', render: (p) => p?.specs?.ram || '-' },
    { key: 'storage', label: 'Ổ cứng', render: (p) => p?.specs?.storage || '-' },
    { key: 'display', label: 'Màn hình', render: (p) => p?.specs?.display || '-' },
    { key: 'gpu', label: 'Card đồ họa', render: (p) => p?.specs?.gpu || '-' },
    { key: 'battery', label: 'Pin', render: (p) => p?.specs?.battery || '-' },
    { key: 'weight', label: 'Trọng lượng', render: (p) => p?.specs?.weight || '-' },
    { key: 'os', label: 'Hệ điều hành', render: (p) => p?.specs?.os || '-' },
  ];

  return (
    <div className="compare-page">
      <div className="container">
        <h1 className="compare-title">So sánh sản phẩm</h1>

        <div className="compare-actions">
          <span>{selectedIds.length}/{maxCompare} sản phẩm được chọn</span>
          {selectedIds.length > 0 && (
            <button className="compare-clear-btn" onClick={clearAll}>Xóa tất cả</button>
          )}
        </div>

        {selectedProducts.length === 0 ? (
          <div className="compare-empty">
            <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <rect x="3" y="3" width="7" height="7" rx="1" />
              <rect x="14" y="3" width="7" height="7" rx="1" />
              <rect x="3" y="14" width="7" height="7" rx="1" />
              <rect x="14" y="14" width="7" height="7" rx="1" />
            </svg>
            <h2>Chưa có sản phẩm để so sánh</h2>
            <p>Chọn tối đa {maxCompare} sản phẩm để so sánh chi tiết.</p>
            <Link to="/products" className="compare-browse-btn">Xem sản phẩm</Link>
          </div>
        ) : (
          <div className="compare-table-wrap">
            <table className="compare-table">
              <thead>
                <tr>
                  <th style={{ width: '200px' }}></th>
                  {selectedProducts.map(p => (
                    <th key={p.id} className="compare-product-header">
                      <button className="compare-remove" onClick={() => toggleProduct(p.id)}>×</button>
                      <Link to={`/product/${p.id}`} className="compare-product-name">{p.name}</Link>
                    </th>
                  ))}
                  {selectedProducts.length < maxCompare && Array.from({ length: maxCompare - selectedProducts.length }).map((_, i) => (
                    <th key={`empty-${i}`} className="compare-empty-col">
                      <span>+ Thêm sản phẩm</span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {comparisonFields.map(field => (
                  <tr key={field.key}>
                    <td className="compare-label">{field.label}</td>
                    {selectedProducts.map(p => (
                      <td key={p.id}>{field.render(p)}</td>
                    ))}
                    {selectedProducts.length < maxCompare && Array.from({ length: maxCompare - selectedProducts.length }).map((_, i) => (
                      <td key={`empty-${i}`}></td>
                    ))}
                  </tr>
                ))}
                <tr>
                  <td className="compare-label">Hành động</td>
                  {selectedProducts.map(p => (
                    <td key={p.id}>
                      <Link to={`/product/${p.id}`} className="compare-action-btn">Xem chi tiết</Link>
                    </td>
                  ))}
                  {selectedProducts.length < maxCompare && Array.from({ length: maxCompare - selectedProducts.length }).map((_, i) => (
                    <td key={`empty-${i}`}></td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        )}

        {products.length > 0 && (
          <div className="compare-product-picker">
            <h3>Chọn sản phẩm để so sánh</h3>
            <div className="compare-product-grid">
              {products.slice(0, 12).map(p => (
                <div key={p.id} className={`compare-product-card ${hasProduct(p.id) ? 'selected' : ''}`} onClick={() => toggleProduct(p.id)}>
                  <img src={p.thumbnail || p.image} alt={p.name} className="compare-card-img" />
                  <div className="compare-card-info">
                    <div className="compare-card-name">{p.name}</div>
                    <div className="compare-card-price">
                      {p.price ? new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND', maximumFractionDigits: 0 }).format(p.price) : '-'}
                    </div>
                  </div>
                  {hasProduct(p.id) && <div className="compare-card-check">✓</div>}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductCompare;
