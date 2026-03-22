import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../../../context/CartContext';
import { useCoupons } from '../../../context/CouponContext';
import { useToast } from '../../../context/ToastContext';
import './Cart.css';

const Cart = () => {
  const { items, removeFromCart, updateQuantity, getCartTotal, clearCart } = useCart();
  const { applyCoupon } = useCoupons();
  const toast = useToast();
  const navigate = useNavigate();
  const [couponCode, setCouponCode] = useState('');
  const [couponDiscount, setCouponDiscount] = useState(0);
  const [couponError, setCouponError] = useState('');
  const [isApplyingCoupon, setIsApplyingCoupon] = useState(false);

  const formatPrice = (price) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND',
      maximumFractionDigits: 0
    }).format(price);
  };

  const totalPrice = getCartTotal();
  const shippingFee = totalPrice >= 500000 ? 0 : 30000;
  const discount = couponDiscount;
  const finalTotal = totalPrice + shippingFee - discount;

  const handleQuantityChange = (item, newQuantity) => {
    if (newQuantity < 1) return;
    updateQuantity(item.variantId, newQuantity);
  };

  const handleRemoveItem = (item) => {
    removeFromCart(item.variantId);
    toast.success(`Đã xóa "${item.productName}" khỏi giỏ hàng`);
  };

  const handleClearCart = () => {
    if (window.confirm('Bạn có chắc muốn xóa tất cả sản phẩm trong giỏ hàng?')) {
      clearCart();
      toast.success('Đã xóa tất cả sản phẩm');
    }
  };

  const handleApplyCoupon = async (e) => {
    e.preventDefault();
    if (!couponCode.trim()) return;

    setIsApplyingCoupon(true);
    setCouponError('');

    await new Promise(resolve => setTimeout(resolve, 300));

    const result = applyCoupon(couponCode.trim().toUpperCase(), totalPrice);
    if (result.discount > 0) {
      setCouponDiscount(result.discount);
      toast.success(`Áp dụng mã "${couponCode}" thành công! Giảm ${formatPrice(result.discount)}`);
    } else {
      setCouponDiscount(0);
      setCouponError(result.message || 'Mã giảm giá không hợp lệ hoặc đã hết hạn');
    }
    setIsApplyingCoupon(false);
  };

  const handleRemoveCoupon = () => {
    setCouponCode('');
    setCouponDiscount(0);
    setCouponError('');
  };

  const handleCheckout = () => {
    navigate('/checkout');
  };

  if (items.length === 0) {
    return (
      <div className="cart-page">
        <div className="cart-empty">
          <div className="empty-illustration">
            <svg viewBox="0 0 200 200" fill="none">
              <circle cx="100" cy="100" r="80" fill="#f8fafc"/>
              <path d="M70 75c0-8.284 6.716-15 15-15s15 6.716 15 15" stroke="#94a3b8" strokeWidth="4" strokeLinecap="round"/>
              <path d="M65 95h50" stroke="#94a3b8" strokeWidth="4" strokeLinecap="round"/>
              <circle cx="80" cy="120" r="12" fill="#e2e8f0"/>
              <circle cx="120" cy="120" r="12" fill="#e2e8f0"/>
              <path d="M60 140h60" stroke="#94a3b8" strokeWidth="4" strokeLinecap="round"/>
            </svg>
          </div>
          <h2>Giỏ hàng trống</h2>
          <p>Bạn chưa có sản phẩm nào trong giỏ hàng.<br />Hãy tiếp tục mua sắm để tìm những sản phẩm tuyệt vời!</p>
          <Link to="/products" className="empty-cta-btn">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="20" height="20">
              <circle cx="9" cy="21" r="1"/>
              <circle cx="20" cy="21" r="1"/>
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
            </svg>
            Tiếp tục mua sắm
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      {/* Page Header */}
      <div className="cart-page-header">
        <div className="cart-header-container">
          <div>
            <h1 className="cart-page-title">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="28" height="28">
                <circle cx="9" cy="21" r="1"/>
                <circle cx="20" cy="21" r="1"/>
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
              </svg>
              Giỏ hàng của tôi
            </h1>
            <p className="cart-page-subtitle">
              {items.length} sản phẩm trong giỏ hàng
            </p>
          </div>
          <div className="cart-header-actions">
            <Link to="/products" className="continue-shopping-link">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16">
                <path d="M19 12H5M12 19l-7-7 7-7"/>
              </svg>
              Tiếp tục mua sắm
            </Link>
            {items.length > 0 && (
              <button className="clear-cart-link" onClick={handleClearCart}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16">
                  <polyline points="3 6 5 6 6 6 21 6"/>
                  <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
                </svg>
                Xóa tất cả
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="cart-page-container">
        {/* Cart Items */}
        <div className="cart-items-section">
          <div className="cart-items-header">
            <span className="header-product">Sản phẩm</span>
            <span className="header-price">Đơn giá</span>
            <span className="header-quantity">Số lượng</span>
            <span className="header-subtotal">Thành tiền</span>
            <span className="header-remove"></span>
          </div>

          <div className="cart-items-list">
            {items.map(item => (
              <div key={item.variantId} className="cart-item">
                <div className="cart-item-product">
                  <Link to={`/product/${item.productId}`} className="cart-item-image">
                    <img src={item.thumbnail} alt={item.productName} />
                  </Link>
                  <div className="cart-item-info">
                    <Link to={`/product/${item.productId}`} className="cart-item-name">
                      {item.productName}
                    </Link>
                    {item.variantId && (
                      <span className="cart-item-variant">Cấu hình tùy chọn</span>
                    )}
                    <span className="cart-item-stock">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="14" height="14">
                        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                        <polyline points="22 4 12 14.01 9 11.01"/>
                      </svg>
                      Còn hàng
                    </span>
                  </div>
                </div>

                <div className="cart-item-price">
                  <span className="item-unit-price">{formatPrice(item.price)}</span>
                  {item.oldPrice && item.oldPrice > item.price && (
                    <span className="item-old-price">{formatPrice(item.oldPrice)}</span>
                  )}
                </div>

                <div className="cart-item-quantity">
                  <div className="quantity-control">
                    <button
                      className="qty-btn"
                      onClick={() => handleQuantityChange(item, item.quantity - 1)}
                      disabled={item.quantity <= 1}
                    >
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16">
                        <line x1="5" y1="12" x2="19" y2="12"/>
                      </svg>
                    </button>
                    <span className="qty-value">{item.quantity}</span>
                    <button
                      className="qty-btn"
                      onClick={() => handleQuantityChange(item, item.quantity + 1)}
                    >
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16">
                        <line x1="12" y1="5" x2="12" y2="19"/>
                        <line x1="5" y1="12" x2="19" y2="12"/>
                      </svg>
                    </button>
                  </div>
                </div>

                <div className="cart-item-subtotal">
                  <span className="subtotal-value">{formatPrice(item.price * item.quantity)}</span>
                </div>

                <div className="cart-item-remove">
                  <button
                    className="remove-btn"
                    onClick={() => handleRemoveItem(item)}
                    title="Xóa sản phẩm"
                  >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="20" height="20">
                      <polyline points="3 6 5 6 6 6 21 6"/>
                      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
                      <line x1="10" y1="11" x2="10" y2="17"/>
                      <line x1="14" y1="11" x2="14" y2="17"/>
                    </svg>
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Continue Shopping */}
          <div className="cart-bottom-actions">
            <Link to="/products" className="continue-shopping-btn">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="18" height="18">
                <path d="M19 12H5M12 19l-7-7 7-7"/>
              </svg>
              Tiếp tục mua sắm
            </Link>
          </div>
        </div>

        {/* Order Summary */}
        <div className="cart-summary-section">
          <div className="order-summary-card">
            <h2 className="summary-title">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="20" height="20">
                <path d="M9 11l3 3L22 4"/>
                <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>
              </svg>
              Tóm tắt đơn hàng
            </h2>

            {/* Coupon */}
            <div className="coupon-section">
              <form className="coupon-form" onSubmit={handleApplyCoupon}>
                <input
                  type="text"
                  placeholder="Nhập mã giảm giá"
                  className="coupon-input"
                  value={couponCode}
                  onChange={(e) => {
                    setCouponCode(e.target.value);
                    setCouponError('');
                  }}
                  disabled={couponDiscount > 0}
                />
                <button
                  type="submit"
                  className="coupon-apply-btn"
                  disabled={!couponCode.trim() || isApplyingCoupon || couponDiscount > 0}
                >
                  {isApplyingCoupon ? '...' : 'Áp dụng'}
                </button>
              </form>
              {couponError && (
                <p className="coupon-error">{couponError}</p>
              )}
              {couponDiscount > 0 && (
                <div className="coupon-success">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16">
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                    <polyline points="22 4 12 14.01 9 11.01"/>
                  </svg>
                  <span>Đã áp dụng mã giảm giá!</span>
                  <button className="coupon-remove" onClick={handleRemoveCoupon}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="14" height="14">
                      <line x1="18" y1="6" x2="6" y2="18"/>
                      <line x1="6" y1="6" x2="18" y2="18"/>
                    </svg>
                  </button>
                </div>
              )}
            </div>

            {/* Summary Lines */}
            <div className="summary-lines">
              <div className="summary-line">
                <span>Tạm tính ({items.length} sản phẩm)</span>
                <span>{formatPrice(totalPrice)}</span>
              </div>
              <div className="summary-line">
                <span>
                  Phí vận chuyển
                  {shippingFee === 0 && <span className="free-badge">Miễn phí</span>}
                </span>
                <span className={shippingFee === 0 ? 'free-shipping' : ''}>
                  {shippingFee === 0 ? 'Miễn phí' : formatPrice(shippingFee)}
                </span>
              </div>
              {shippingFee > 0 && (
                <p className="shipping-note">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="14" height="14">
                    <circle cx="12" cy="12" r="10"/>
                    <line x1="12" y1="8" x2="12" y2="12"/>
                    <line x1="12" y1="16" x2="12.01" y2="16"/>
                  </svg>
                  Miễn phí vận chuyển cho đơn từ 500.000đ
                </p>
              )}
              {discount > 0 && (
                <div className="summary-line discount-line">
                  <span>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16">
                      <polyline points="20 12 20 22 4 22 4 12"/>
                      <rect x="2" y="7" width="20" height="5"/>
                      <line x1="12" y1="22" x2="12" y2="7"/>
                      <path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"/>
                      <path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"/>
                    </svg>
                    Giảm giá
                  </span>
                  <span className="discount-value">-{formatPrice(discount)}</span>
                </div>
              )}
            </div>

            <div className="summary-total">
              <span>Tổng cộng</span>
              <div className="total-right">
                {discount > 0 && (
                  <span className="total-original">{formatPrice(finalTotal + discount)}</span>
                )}
                <span className="total-final">{formatPrice(finalTotal)}</span>
                <span className="total-vat">(Đã bao gồm VAT)</span>
              </div>
            </div>

            {/* Checkout Button */}
            <button className="checkout-btn" onClick={handleCheckout}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="20" height="20">
                <rect x="1" y="3" width="15" height="13"/>
                <polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/>
                <circle cx="5.5" cy="18.5" r="2.5"/>
                <circle cx="18.5" cy="18.5" r="2.5"/>
              </svg>
              Tiến hành thanh toán
            </button>

            {/* Trust Badges */}
            <div className="trust-badges">
              <div className="trust-badge">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                  <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                </svg>
                Thanh toán an toàn
              </div>
              <div className="trust-badge">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16">
                  <polyline points="23 4 23 10 17 10"/>
                  <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/>
                </svg>
                Đổi trả trong 7 ngày
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
