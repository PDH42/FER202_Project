import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../../context/AuthContext';
import { useOrders } from '../../../context/OrderContext';
import { useReturn } from '../../../context/ReturnContext';
import { useProducts } from '../../../context/ProductContext';
import { useToast } from '../../../context/ToastContext';
import './ReturnRequest.css';

const RETURN_REASONS = [
  { value: 'Sản phẩm lỗi', label: 'Sản phẩm lỗi' },
  { value: 'Sản phẩm không đúng mô tả', label: 'Sản phẩm không đúng mô tả' },
  { value: 'Đổi ý', label: 'Đổi ý' },
  { value: 'Giao sai sản phẩm', label: 'Giao sai sản phẩm' },
  { value: 'Khác', label: 'Khác' }
];

const ELIGIBLE_STATUSES = ['delivered', 'completed'];

const ReturnRequest = () => {
  const { user, isAuthenticated } = useAuth();
  const { getOrdersByUserId, getOrderItems } = useOrders();
  const { createReturnRequest } = useReturn();
  const { getProductById, productImages } = useProducts();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [eligibleOrders, setEligibleOrders] = useState([]);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [orderItems, setOrderItems] = useState([]);
  const [selectedItems, setSelectedItems] = useState([]);
  const [reason, setReason] = useState('');
  const [description, setDescription] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
    }
  }, [isAuthenticated, navigate]);

  useEffect(() => {
    if (user) {
      const allOrders = getOrdersByUserId(user.id);
      const eligible = allOrders.filter(order =>
        ELIGIBLE_STATUSES.includes(order.orderStatus)
      );
      setEligibleOrders(eligible);
    }
  }, [user, getOrdersByUserId]);

  useEffect(() => {
    if (selectedOrder) {
      const items = getOrderItems(selectedOrder.id);
      setOrderItems(items);
      setSelectedItems([]);
    }
  }, [selectedOrder, getOrderItems]);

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

  const getProductImage = (productId) => {
    const product = getProductById(productId);
    if (product && product.thumbnail) {
      return product.thumbnail;
    }
    const images = productImages.filter(i => i.productId === productId);
    if (images.length > 0) {
      return images[0].url;
    }
    return 'https://via.placeholder.com/80x80?text=No+Image';
  };

  const toggleItem = (item) => {
    setSelectedItems(prev => {
      const exists = prev.find(i => i.variantId === item.variantId);
      if (exists) {
        return prev.filter(i => i.variantId !== item.variantId);
      }
      return [...prev, {
        productId: item.productId,
        variantId: item.variantId,
        productName: item.productName,
        quantity: item.quantity
      }];
    });
  };

  const isItemSelected = (variantId) => {
    return selectedItems.some(i => i.variantId === variantId);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!selectedOrder) {
      showToast('Vui lòng chọn đơn hàng cần đổi/trả', 'error');
      return;
    }

    if (selectedItems.length === 0) {
      showToast('Vui lòng chọn ít nhất một sản phẩm để đổi/trả', 'error');
      return;
    }

    if (!reason) {
      showToast('Vui lòng chọn lý do đổi/trả', 'error');
      return;
    }

    setIsSubmitting(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 500));

      createReturnRequest(
        user.id,
        selectedOrder.id,
        reason,
        description,
        selectedItems
      );

      showToast('Yêu cầu đổi/trả đã được gửi thành công!', 'success');
      setSubmitted(true);
    } catch (error) {
      showToast('Đã xảy ra lỗi. Vui lòng thử lại.', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleBack = () => {
    navigate('/orders');
  };

  if (submitted) {
    return (
      <div className="return-request-page">
        <div className="return-success">
          <div className="return-success-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" strokeLinecap="round" strokeLinejoin="round"/>
              <polyline points="22 4 12 14.01 9 11.01" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <h2>Yêu cầu đổi/trả đã được gửi!</h2>
          <p>
            Cảm ơn bạn đã gửi yêu cầu. Chúng tôi sẽ xem xét và phản hồi trong thời gian sớm nhất.
          </p>
          <div className="return-success-actions">
            <button className="btn-secondary" onClick={() => navigate('/orders')}>
              Quay lại đơn hàng
            </button>
            <button className="btn-primary" onClick={() => navigate('/')}>
              Tiếp tục mua sắm
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="return-request-page">
      <div className="return-header">
        <h1>Yêu cầu đổi / trả sản phẩm</h1>
        <p>Chọn đơn hàng và các sản phẩm bạn muốn đổi hoặc trả</p>
      </div>

      {eligibleOrders.length === 0 ? (
        <div className="no-eligible-orders">
          <div className="no-orders-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" strokeLinecap="round" strokeLinejoin="round"/>
              <line x1="9" y1="12" x2="15" y2="12" strokeLinecap="round"/>
              <line x1="9" y1="16" x2="15" y2="16" strokeLinecap="round"/>
            </svg>
          </div>
          <h2>Không có đơn hàng nào có thể đổi/trả</h2>
          <p>
            Chỉ các đơn hàng đã giao hoặc hoàn thành mới có thể yêu cầu đổi/trả.
            Hãy kiểm tra lại trạng thái đơn hàng của bạn.
          </p>
          <button className="shop-now" onClick={() => navigate('/orders')}>
            Xem đơn hàng của tôi
          </button>
        </div>
      ) : (
        <form className="return-form" onSubmit={handleSubmit}>
          {/* Step 1: Select Order */}
          <div className="return-section">
            <h2 className="section-title">
              <span className="step-number">1</span>
              Chọn đơn hàng cần đổi/trả
            </h2>
            <div className="eligible-orders-list">
              {eligibleOrders.map(order => (
                <div
                  key={order.id}
                  className={`eligible-order-card ${selectedOrder?.id === order.id ? 'selected' : ''}`}
                  onClick={() => setSelectedOrder(order)}
                >
                  <div className="order-select-indicator">
                    <div className={`radio-circle ${selectedOrder?.id === order.id ? 'checked' : ''}`}>
                      {selectedOrder?.id === order.id && <div className="radio-dot" />}
                    </div>
                  </div>
                  <div className="eligible-order-info">
                    <div className="eligible-order-header">
                      <div className="order-id">
                        <span>Ma don hang</span>
                        <strong>#{order.id}</strong>
                      </div>
                      <div className="order-date">
                        {formatDate(order.createdAt)}
                      </div>
                    </div>
                    <div className="eligible-order-meta">
                      <span className="order-code">{order.orderCode}</span>
                      <span className="order-total-label">Tong cong: <strong>{formatPrice(order.total)}</strong></span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Step 2: Select Items */}
          {selectedOrder && (
            <div className="return-section">
              <h2 className="section-title">
                <span className="step-number">2</span>
                Chon san pham muon doi/tra
              </h2>
              {orderItems.length === 0 ? (
                <p className="no-items-msg">Khong co san pham nao trong don hang.</p>
              ) : (
                <div className="return-items-list">
                  {orderItems.map(item => (
                    <div
                      key={item.id}
                      className={`return-item-card ${isItemSelected(item.variantId) ? 'selected' : ''}`}
                      onClick={() => toggleItem(item)}
                    >
                      <div className="item-checkbox">
                        <input
                          type="checkbox"
                          checked={isItemSelected(item.variantId)}
                          onChange={() => toggleItem(item)}
                        />
                      </div>
                      <img
                        src={getProductImage(item.productId)}
                        alt={item.productName}
                        className="item-image"
                      />
                      <div className="item-details">
                        <h4>{item.productName}</h4>
                        {item.variantName && (
                          <span className="item-variant">{item.variantName}</span>
                        )}
                        <div className="item-meta">
                          <span>SL: {item.quantity}</span>
                          <span className="item-price">{formatPrice(item.unitPrice)}</span>
                        </div>
                      </div>
                      <div className="item-line-total">
                        {formatPrice(item.lineTotal)}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Step 3: Reason & Description */}
          {selectedOrder && selectedItems.length > 0 && (
            <div className="return-section">
              <h2 className="section-title">
                <span className="step-number">3</span>
                Ly do va mo ta
              </h2>
              <div className="reason-form">
                <div className="form-group">
                  <label htmlFor="reason">Ly do doi/tra *</label>
                  <select
                    id="reason"
                    value={reason}
                    onChange={(e) => setReason(e.target.value)}
                    className="form-select"
                    required
                  >
                    <option value="">-- Chon ly do --</option>
                    {RETURN_REASONS.map(r => (
                      <option key={r.value} value={r.value}>{r.label}</option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label htmlFor="description">Mo ta them (khong bat buoc)</label>
                  <textarea
                    id="description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="form-textarea"
                    placeholder="Mieu ta chi tiet van de hoac yeu cau cua ban..."
                    rows={4}
                  />
                </div>
              </div>
            </div>
          )}

          {/* Submit */}
          {selectedOrder && selectedItems.length > 0 && (
            <div className="return-submit-section">
              <button
                type="button"
                className="btn-back"
                onClick={handleBack}
              >
                Quay lai
              </button>
              <button
                type="submit"
                className="btn-submit"
                disabled={isSubmitting || !reason}
              >
                {isSubmitting ? 'Dang gui...' : 'Gui yeu cau doi/tra'}
              </button>
            </div>
          )}
        </form>
      )}
    </div>
  );
};

export default ReturnRequest;
