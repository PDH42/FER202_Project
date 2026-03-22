import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../../context/AuthContext';
import { useOrders } from '../../../context/OrderContext';
import './Orders.css';

const Orders = () => {
  const { user, isAuthenticated } = useAuth();
  const { getOrdersByUserId } = useOrders();
  const navigate = useNavigate();

  React.useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
    }
  }, [isAuthenticated, navigate]);

  if (!user) return null;

  const orders = getOrdersByUserId(user.id);

  const formatPrice = (price) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND',
      maximumFractionDigits: 0
    }).format(price);
  };

  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleDateString('vi-VN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending': return '#f59e0b';
      case 'processing': return '#3b82f6';
      case 'shipping': return '#8b5cf6';
      case 'delivered': return '#10b981';
      case 'cancelled': return '#ef4444';
      default: return '#64748b';
    }
  };

  const getStatusLabel = (status) => {
    switch (status) {
      case 'pending': return 'Cho xu ly';
      case 'processing': return 'Dang xu ly';
      case 'shipping': return 'Dang giao';
      case 'delivered': return 'Da giao';
      case 'cancelled': return 'Da huy';
      default: return status;
    }
  };

  return (
    <div className='orders-page'>
      <h1>Don hang cua toi</h1>
      
      {orders.length === 0 ? (
        <div className='no-orders'>
          <div className='no-orders-icon'>📦</div>
          <h2>Ban chua co don hang nao</h2>
          <Link to='/products' className='shop-now'>Mua hang ngay</Link>
        </div>
      ) : (
        <div className='orders-list'>
          {orders.map(order => (
            <div key={order.id} className='order-card'>
              <div className='order-header'>
                <div className='order-id'>
                  <span>Ma don hang</span>
                  <strong>#{order.id}</strong>
                </div>
                <div className='order-date'>
                  {formatDate(order.createdAt)}
                </div>
                <div 
                  className='order-status'
                  style={{ background: getStatusColor(order.status) }}
                >
                  {getStatusLabel(order.status)}
                </div>
              </div>

              <div className='order-items'>
                {order.items.map((item, index) => (
                  <div key={index} className='order-product'>
                    <img src={item.image} alt={item.name} />
                    <div className='product-details'>
                      <h4>{item.name}</h4>
                      <span>SL: {item.quantity} x {formatPrice(item.price)}</span>
                    </div>
                    <span className='product-total'>{formatPrice(item.price * item.quantity)}</span>
                  </div>
                ))}
              </div>

              <div className='order-footer'>
                <div className='shipping-info'>
                  <span>Dia chi: {order.shippingAddress}</span>
                  <span>SDT: {order.phone}</span>
                </div>
                <div className='order-total'>
                  <span>Tong tien:</span>
                  <strong>{formatPrice(order.total)}</strong>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Orders;
