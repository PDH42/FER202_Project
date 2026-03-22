import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import database from '../../../data/database.json';
import { useOrders } from '../../../context/OrderContext';


const StaffOrders = () => {
  const { orders } = useOrders();
  const [statusFilter, setStatusFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredOrders = useMemo(() => {
    let result = orders || database.orders || [];
    if (statusFilter !== 'all') {
      result = result.filter(o => o.status === statusFilter);
    }
    if (searchQuery) {
      result = result.filter(o => 
        o.orderCode?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        o.id?.toString().includes(searchQuery)
      );
    }
    return result;
  }, [orders, statusFilter, searchQuery]);

  const getStatusBadge = (status) => {
    const statusMap = {
      pending: { label: 'Chá» xá»­ lÃ½', class: 'status-pending' },
      processing: { label: 'Äang xá»­ lÃ½', class: 'status-processing' },
      shipping: { label: 'Äang giao', class: 'status-shipping' },
      delivered: { label: 'ÄÃ£ giao', class: 'status-delivered' },
      cancelled: { label: 'ÄÃ£ há»§y', class: 'status-cancelled' },
    };
    const info = statusMap[status] || { label: status, class: 'status-default' };
    return <span className={`badge ${info.class}`}>{info.label}</span>;
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND',
      maximumFractionDigits: 0,
    }).format(price);
  };

  const getCustomerName = (userId) => {
    const user = database.users.find(u => u.id === userId);
    return user?.fullName || 'KhÃ´ng xÃ¡c Ä‘á»‹nh';
  };

  return (
    <div className="staff-orders">
      <h1>Quáº£n lÃ½ Ä‘Æ¡n hÃ ng</h1>
      <div className="filters">
        <input
          type="text"
          placeholder="TÃ¬m kiáº¿m theo mÃ£ Ä‘Æ¡n..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="search-input"
        />
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="status-filter"
        >
          <option value="all">Táº¥t cáº£</option>
          <option value="pending">Chá» xá»­ lÃ½</option>
          <option value="processing">Äang xá»­ lÃ½</option>
          <option value="shipping">Äang giao</option>
          <option value="delivered">ÄÃ£ giao</option>
          <option value="cancelled">ÄÃ£ há»§y</option>
        </select>
      </div>
      <div className="orders-table">
        <table>
          <thead>
            <tr>
              <th>MÃ£ Ä‘Æ¡n</th>
              <th>KhÃ¡ch hÃ ng</th>
              <th>Tá»•ng tiá»n</th>
              <th>Tráº¡ng thÃ¡i</th>
              <th>NgÃ y táº¡o</th>
              <th>Thao tÃ¡c</th>
            </tr>
          </thead>
          <tbody>
            {filteredOrders.length === 0 ? (
              <tr>
                <td colSpan="6" className="empty-row">KhÃ´ng cÃ³ Ä‘Æ¡n hÃ ng nÃ o</td>
              </tr>
            ) : (
              filteredOrders.map(order => (
                <tr key={order.id}>
                  <td className="order-code">{order.orderCode || `#${order.id}`}</td>
                  <td>{getCustomerName(order.userId)}</td>
                  <td className="order-total">{formatPrice(order.total)}</td>
                  <td>{getStatusBadge(order.status)}</td>
                  <td>{new Date(order.createdAt).toLocaleDateString('vi-VN')}</td>
                  <td>
                    <Link to={`/order/${order.id}`} className="btn-view">Xem chi tiáº¿t</Link>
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

export default StaffOrders;