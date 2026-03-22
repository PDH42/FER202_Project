import React, { useState, useMemo } from 'react';
import database from '../../../data/database.json';


const StaffInventory = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [stockFilter, setStockFilter] = useState('all');

  const getProductName = (variantId) => {
    const variants = database.productVariants || [];
    const products = database.products || [];
    const variant = variants.find(v => v.id === variantId);
    if (!variant) return 'N/A';
    const product = products.find(p => p.id === variant.productId);
    return product?.name || 'N/A';
  };

  const filteredInventory = useMemo(() => {
    const inventory = database.inventories || [];
    let result = inventory;
    if (stockFilter === 'low') {
      result = result.filter(i => i.availableStock <= 5);
    } else if (stockFilter === 'out') {
      result = result.filter(i => i.availableStock === 0);
    }
    if (searchQuery) {
      result = result.filter(i => {
        const productName = getProductName(i.variantId).toLowerCase();
        return productName.includes(searchQuery.toLowerCase()) ||
               i.warehouseName?.toLowerCase().includes(searchQuery.toLowerCase());
      });
    }
    return result;
  }, [stockFilter, searchQuery]);

  return (
    <div className="staff-inventory">
      <h1>Quản lý kho hàng</h1>
      <div className="filters">
        <input
          type="text"
          placeholder="Tìm kiếm..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="search-input"
        />
        <select
          value={stockFilter}
          onChange={(e) => setStockFilter(e.target.value)}
          className="stock-filter"
        >
          <option value="all">Tất cả</option>
          <option value="low">Sắp hết</option>
          <option value="out">Hết hàng</option>
        </select>
      </div>
      <div className="inventory-table">
        <table>
          <thead>
            <tr>
              <th>Sản phẩm</th>
              <th>Kho</th>
              <th>Tồn kho</th>
              <th>Đặt trước</th>
              <th>Còn lại</th>
              <th>Trạng thái</th>
            </tr>
          </thead>
          <tbody>
            {filteredInventory.length === 0 ? (
              <tr><td colSpan="6" className="empty-row">Không có dữ liệu</td></tr>
            ) : (
              filteredInventory.map(item => (
                <tr key={item.id}>
                  <td>{getProductName(item.variantId)}</td>
                  <td>{item.warehouseName}</td>
                  <td>{item.currentStock}</td>
                  <td>{item.reservedStock}</td>
                  <td className={item.availableStock <= 5 ? 'low-stock' : ''}>
                    {item.availableStock}
                  </td>
                  <td>
                    <span className={`badge ${item.status}`}>{item.status}</span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default StaffInventory;
