import React, { useState } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../../../context/AuthContext';
import { useOrders } from '../../../context/OrderContext';
import { useProducts } from '../../../context/ProductContext';
import { useCart } from '../../../context/CartContext';
import { useToast } from '../../../context/ToastContext';
import database from '../../../data/database.json';
import './OrderDetail.css';

const OrderDetail = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const { getOrderById, updateOrderStatus, getOrderItems } = useOrders();
  const { getProductById } = useProducts();
  const { addToCart } = useCart();
  const { success, error } = useToast();
  const navigate = useNavigate();

  const order = getOrderById(parseInt(id));
  const orderItems = getOrderItems(parseInt(id));
  const customer = order ? database.users.find(u => u.id === order.userId) : null;

  const [showCancelModal, setShowCancelModal] = useState(false);
  const [cancelReason, setCancelReason] = useState('');

  if (!order) {
    return (
      <div className="order-detail-page">
        <div className="not-found-container">
          <div className="not-found-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10"/>
              <line x1="12" y1="8" x2="12" y2="12"/>
              <line x1="12" y1="16" x2="12.01" y2="16"/>
            </svg>
          </div>
          <h2>Khong tim thay don hang</h2>
          <p>Don hang ban yeu cau khong ton tai hoac da bi xoa.</p>
          <Link to="/orders" className="back-to-orders-btn">
            Quay lai don hang
          </Link>
        </div>
      </div>
    );
  }

  if (!user || (user.id !== order.userId && user.roleId !== 1 && user.roleId !== 2)) {
    return (
      <div className="order-detail-page">
        <div className="not-found-container">
          <div className="not-found-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
              <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
            </svg>
          </div>
          <h2>Ban khong co quyen xem don hang nay</h2>
          <p>Vui long dang nhap tai khoan co quyen truy cap.</p>
          <Link to="/login" className="back-to-orders-btn">
            Dang nhap ngay
          </Link>
        </div>
      </div>
    );
  }

  const formatPrice = (price) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND',
      maximumFractionDigits: 0
    }).format(price);
  };

  const formatDateTime = (dateStr) => {
    return new Date(dateStr).toLocaleDateString('vi-VN', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleDateString('vi-VN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getStatusLabel = (status) => {
    const labels = {
      pending: 'Cho xu ly',
      confirmed: 'Da xac nhan',
      processing: 'Dang xu ly',
      shipping: 'Dang giao hang',
      delivered: 'Da giao hang',
      cancelled: 'Da huy'
    };
    return labels[status] || status;
  };

  const getStatusClass = (status) => {
    const classes = {
      pending: 'status-pending',
      confirmed: 'status-confirmed',
      processing: 'status-processing',
      shipping: 'status-shipping',
      delivered: 'status-delivered',
      cancelled: 'status-cancelled'
    };
    return classes[status] || '';
  };

  const getTimelineSteps = () => {
    const steps = [
      { key: 'placed', label: 'Dat hang', icon: 'shopping-cart' },
      { key: 'confirmed', label: 'Xac nhan', icon: 'check-circle' },
      { key: 'processing', label: 'Dang xu ly', icon: 'package' },
      { key: 'shipping', label: 'Dang giao', icon: 'truck' },
      { key: 'delivered', label: 'Da giao', icon: 'check-square' }
    ];

    const statusOrder = ['pending', 'confirmed', 'processing', 'shipping', 'delivered'];
    const currentIndex = statusOrder.indexOf(order.orderStatus);

    if (order.orderStatus === 'cancelled') {
      return steps.map((step, idx) => ({
        ...step,
        status: idx === 0 ? 'completed' : 'cancelled'
      }));
    }

    return steps.map((step, idx) => {
      if (idx < currentIndex) return { ...step, status: 'completed' };
      if (idx === currentIndex) return { ...step, status: 'active' };
      return { ...step, status: 'pending' };
    });
  };

  const handleReorder = () => {
    if (!orderItems || orderItems.length === 0) {
      error('Khong co san pham de dat lai');
      return;
    }

    let addedCount = 0;
    orderItems.forEach(item => {
      const product = getProductById(item.productId);
      if (product) {
        addToCart({
          variantId: item.variantId || product.id,
          productId: product.id,
          productName: product.name,
          variantName: item.variantName || 'Default',
          thumbnail: product.thumbnail || product.image,
          price: item.unitPrice,
          quantity: item.quantity
        });
        addedCount++;
      } else {
        addToCart({
          variantId: item.variantId || item.productId,
          productId: item.productId,
          productName: item.productName,
          variantName: item.variantName || 'Default',
          thumbnail: item.image,
          price: item.unitPrice,
          quantity: item.quantity
        });
        addedCount++;
      }
    });

    if (addedCount > 0) {
      success(`Da them ${addedCount} san pham vao gio hang`);
      navigate('/cart');
    } else {
      error('Khong the dat lai san pham');
    }
  };

  const handleCancelOrder = () => {
    if (!cancelReason.trim()) {
      error('Vui long nhap ly do huy don');
      return;
    }

    updateOrderStatus(order.id, 'cancelled');
    success('Don hang da bi huy thanh cong');
    setShowCancelModal(false);
    setCancelReason('');
  };

  const handleReview = (productId, productName) => {
    navigate(`/product/${productId}?review=true`);
  };

  const isStaffOrAdmin = user.roleId === 1 || user.roleId === 2;
  const canCancel = ['pending', 'confirmed'].includes(order.orderStatus);
  const canReorder = order.orderStatus === 'delivered' || order.orderStatus === 'cancelled';
  const canReview = order.orderStatus === 'delivered';
  const timelineSteps = getTimelineSteps();

  return (
    <div className="order-detail-page">
      <div className="page-header">
        <Link to="/orders" className="back-link">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="19" y1="12" x2="5" y2="12"/>
            <polyline points="12 19 5 12 12 5"/>
          </svg>
          Quay lai
        </Link>
        <div className="header-info">
          <div className="header-left">
            <h1>Chi tiet don hang</h1>
            <div className="order-code-row">
              <span className="order-code">{order.orderCode || '#' + order.id}</span>
              <span className="order-date">{formatDate(order.createdAt)}</span>
            </div>
          </div>
          <div className="header-right">
            <span className={`status-badge ${getStatusClass(order.orderStatus)}`}>
              {getStatusLabel(order.orderStatus)}
            </span>
          </div>
        </div>
      </div>

      {/* Order Timeline */}
      <div className="order-timeline-section">
        <div className="timeline-container">
          <div className="timeline-track"></div>
          {timelineSteps.map((step, idx) => (
            <div key={step.key} className={`timeline-step ${step.status}`}>
              <div className="step-indicator">
                <div className="step-dot">
                  {step.status === 'completed' && (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                      <polyline points="20 6 9 17 4 12"/>
                    </svg>
                  )}
                  {step.status === 'active' && <div className="step-pulse"></div>}
                  {step.status === 'cancelled' && (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <line x1="18" y1="6" x2="6" y2="18"/>
                      <line x1="6" y1="6" x2="18" y2="18"/>
                    </svg>
                  )}
                </div>
                {idx < timelineSteps.length - 1 && step.status === 'completed' && (
                  <div className="step-line completed"></div>
                )}
              </div>
              <div className="step-content">
                <span className="step-label">{step.label}</span>
                {step.status === 'completed' && order.orderStatus !== 'cancelled' && (
                  <span className="step-date">{formatDateTime(order.updatedAt)}</span>
                )}
                {step.status === 'active' && (
                  <span className="step-date step-current">Dang xu ly</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="order-detail-container">
        {/* Main Content */}
        <div className="order-main">
          {/* Order Items */}
          <div className="order-section">
            <div className="section-header">
              <h2>San pham ({orderItems.length})</h2>
            </div>
            <div className="order-items-list">
              {orderItems.map((item, index) => {
                const product = getProductById(item.productId);
                return (
                  <div key={index} className="order-product-item">
                    <div className="product-image">
                      <img src={item.variantName ? (product?.thumbnail || product?.image) : (item.image || product?.image)} alt={item.productName || product?.name} />
                    </div>
                    <div className="product-info">
                      <Link to={`/product/${item.productId}`} className="product-name">
                        {item.productName || product?.name || 'Unknown'}
                      </Link>
                      {item.variantName && (
                        <span className="product-variant">{item.variantName}</span>
                      )}
                      <div className="product-meta">
                        <span className="product-qty">So luong: {item.quantity}</span>
                        <span className="product-price-each">{formatPrice(item.unitPrice)}</span>
                      </div>
                    </div>
                    <div className="product-subtotal">
                      <span className="subtotal-label">Thanh tien</span>
                      <span className="subtotal-value">{formatPrice(item.unitPrice * item.quantity)}</span>
                      {canReview && (
                        <button
                          className="review-btn"
                          onClick={() => handleReview(item.productId, item.productName)}
                        >
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
                          </svg>
                          Danh gia
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Order Summary */}
          <div className="order-section order-summary-section">
            <h2>Tong quyen don hang</h2>
            <div className="summary-rows">
              <div className="summary-row">
                <span>Tam tinh</span>
                <span>{formatPrice(order.subtotal || order.total)}</span>
              </div>
              <div className="summary-row">
                <span>Phi van chuyen</span>
                <span>{formatPrice(order.shippingFee || 0)}</span>
              </div>
              {order.discount > 0 && (
                <div className="summary-row discount-row">
                  <span>Giam gia</span>
                  <span className="discount-value">-{formatPrice(order.discount)}</span>
                </div>
              )}
              {order.paymentMethod === 'cod' && (
                <div className="summary-row">
                  <span>Thanh toan</span>
                  <span className="payment-method-label">COD</span>
                </div>
              )}
              <div className="summary-row total-row">
                <span>Tong cong</span>
                <span className="total-value">{formatPrice(order.total)}</span>
              </div>
            </div>
          </div>

          {/* Shipping Address */}
          <div className="order-section">
            <h2>Dia chi giao hang</h2>
            <div className="address-display">
              <div className="address-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                  <circle cx="12" cy="10" r="3"/>
                </svg>
              </div>
              <div className="address-details">
                <div className="receiver-info">
                  <strong>{order.shippingName || customer?.fullName}</strong>
                  <span>{order.shippingPhone || customer?.phone}</span>
                </div>
                <p className="full-address">{order.shippingAddress}</p>
              </div>
            </div>
          </div>

          {/* Payment Info */}
          <div className="order-section">
            <h2>Thong tin thanh toan</h2>
            <div className="payment-info-grid">
              <div className="payment-info-item">
                <span className="info-label">Phuong thuc</span>
                <span className="info-value">
                  {order.paymentMethod === 'cod' ? 'Thanh toan khi nhan hang (COD)' : 'Chuyen khoan'}
                </span>
              </div>
              <div className="payment-info-item">
                <span className="info-label">Trang thai thanh toan</span>
                <span className={`payment-status-badge ${order.paymentStatus || 'pending'}`}>
                  {order.paymentStatus === 'paid' ? 'Da thanh toan' : 'Chua thanh toan'}
                </span>
              </div>
            </div>
          </div>

          {/* Tracking Info */}
          {order.trackingNumber && (
            <div className="order-section">
              <h2>Thong tin van chuyen</h2>
              <div className="tracking-info">
                <div className="tracking-item">
                  <span className="tracking-label">Don vi van chuyen</span>
                  <span className="tracking-value">{order.shippingCarrier || 'Giao hang nhanh'}</span>
                </div>
                <div className="tracking-item">
                  <span className="tracking-label">Ma theo doi</span>
                  <span className="tracking-number">{order.trackingNumber}</span>
                </div>
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="order-actions-section">
            {canReorder && (
              <button className="action-btn primary-btn" onClick={handleReorder}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="23 4 23 10 17 10"/>
                  <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/>
                </svg>
                Dat lai
              </button>
            )}
            {canCancel && (
              <button className="action-btn danger-btn" onClick={() => setShowCancelModal(true)}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10"/>
                  <line x1="15" y1="9" x2="9" y2="15"/>
                  <line x1="9" y1="9" x2="15" y2="15"/>
                </svg>
                Huy don
              </button>
            )}
            <Link to="/support" className="action-btn secondary-btn">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
              </svg>
              Lien he ho tro
            </Link>
          </div>
        </div>

        {/* Sidebar */}
        <div className="order-sidebar">
          {/* Customer Info */}
          <div className="sidebar-card">
            <h3>Khach hang</h3>
            <div className="customer-info">
              <div className="customer-avatar">
                <img src={customer?.avatar} alt={customer?.fullName} />
              </div>
              <div className="customer-details">
                <strong>{customer?.fullName}</strong>
                <span>{customer?.email}</span>
                {customer?.phone && <span>{customer.phone}</span>}
              </div>
            </div>
          </div>

          {/* Order Summary Sidebar */}
          <div className="sidebar-card summary-card">
            <h3>Tong cong</h3>
            <div className="summary-breakdown">
              <div className="breakdown-row">
                <span>Tam tinh</span>
                <span>{formatPrice(order.subtotal || order.total)}</span>
              </div>
              <div className="breakdown-row">
                <span>Phi ship</span>
                <span>{formatPrice(order.shippingFee || 0)}</span>
              </div>
              {order.discount > 0 && (
                <div className="breakdown-row discount">
                  <span>Giam gia</span>
                  <span>-{formatPrice(order.discount)}</span>
                </div>
              )}
            </div>
            <div className="total-display">
              <span>Tong</span>
              <strong>{formatPrice(order.total)}</strong>
            </div>
          </div>

          {/* Staff/Admin Actions */}
          {isStaffOrAdmin && (
            <div className="sidebar-card admin-card">
              <h3>Thao tac quan ly</h3>
              <div className="admin-status-select">
                <label>Cap nhat trang thai</label>
                <select
                  defaultValue={order.orderStatus}
                  onChange={(e) => {
                    updateOrderStatus(order.id, e.target.value);
                    success('Cap nhat trang thai thanh cong');
                  }}
                >
                  <option value="pending">Cho xu ly</option>
                  <option value="confirmed">Da xac nhan</option>
                  <option value="processing">Dang xu ly</option>
                  <option value="shipping">Dang giao hang</option>
                  <option value="delivered">Da giao hang</option>
                  <option value="cancelled">Huy don</option>
                </select>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Cancel Modal */}
      {showCancelModal && (
        <div className="modal-overlay" onClick={() => setShowCancelModal(false)}>
          <div className="modal-content cancel-modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <div className="modal-icon warning">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>
                  <line x1="12" y1="9" x2="12" y2="13"/>
                  <line x1="12" y1="17" x2="12.01" y2="17"/>
                </svg>
              </div>
              <h2>Xac nhan huy don hang</h2>
              <button className="close-modal-btn" onClick={() => setShowCancelModal(false)}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="18" y1="6" x2="6" y2="18"/>
                  <line x1="6" y1="6" x2="18" y2="18"/>
                </svg>
              </button>
            </div>
            <div className="modal-body">
              <p>Ban co chắc chan muon huy don hang <strong>#{order.id}</strong>?</p>
              <div className="cancel-reason-input">
                <label>Ly do huy (bat buoc)</label>
                <textarea
                  value={cancelReason}
                  onChange={(e) => setCancelReason(e.target.value)}
                  placeholder="Vui long nhap ly do huy don..."
                  rows="3"
                />
              </div>
            </div>
            <div className="modal-actions">
              <button className="modal-cancel-btn" onClick={() => setShowCancelModal(false)}>
                Quay lai
              </button>
              <button className="modal-confirm-btn" onClick={handleCancelOrder}>
                Xac nhan huy
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default OrderDetail;
