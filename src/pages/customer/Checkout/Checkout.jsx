import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../../../context/CartContext';
import { useAuth } from '../../../context/AuthContext';
import { useOrders } from '../../../context/OrderContext';
import { useCoupons } from '../../../context/CouponContext';
import { useToast } from '../../../context/ToastContext';
import './Checkout.css';

const Checkout = () => {
  const { items, getCartTotal, clearCart } = useCart();
  const { user } = useAuth();
  const { createOrder } = useOrders();
  const { applyCoupon } = useCoupons();
  const toast = useToast();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: user?.fullName || '',
    email: user?.email || '',
    phone: user?.phone || '',
    address: '',
    note: ''
  });
  const [paymentMethod, setPaymentMethod] = useState('cod');
  const [couponCode, setCouponCode] = useState('');
  const [discount, setDiscount] = useState(0);
  const [couponError, setCouponError] = useState('');

  const formatPrice = (price) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND',
      maximumFractionDigits: 0
    }).format(price);
  };

  const totalPrice = getCartTotal();
  const shippingFee = totalPrice >= 500000 ? 0 : 30000;
  const finalTotal = totalPrice + shippingFee - discount;

  const handleApplyCoupon = () => {
    if (!couponCode.trim()) return;
    const result = applyCoupon(couponCode, totalPrice);
    if (result.discount > 0) {
      setDiscount(result.discount);
      setCouponError('');
      toast.success('Áp dụng mã giảm giá thành công!');
    } else {
      setDiscount(0);
      setCouponError(result.message);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!user) {
      navigate('/login');
      return;
    }

    createOrder(
      {
        userId: user.id,
        shippingAddress: formData.address,
        phone: formData.phone,
        note: formData.note,
        subTotal: totalPrice,
        discount: discount,
        shippingFee: shippingFee,
        total: finalTotal,
        couponCode: couponCode || null,
        paymentMethod: paymentMethod,
      },
      items.map(item => ({
        productId: item.productId,
        variantId: item.variantId || null,
        sku: item.sku || '',
        productName: item.productName,
        variantName: item.variantName || 'Default',
        quantity: item.quantity,
        unitPrice: item.price,
      })),
      { status: 'pending' },
      { address: formData.address, phone: formData.phone, note: formData.note }
    );

    clearCart();
    toast.success('Đặt hàng thành công!');
    navigate('/orders');
  };

  if (items.length === 0) {
    navigate('/cart');
    return null;
  }

  return (
    <div className='checkout-page'>
      <h1>Thanh toán</h1>
      <form onSubmit={handleSubmit} className='checkout-form'>
        <div className='checkout-main'>
          <div className='form-section'>
            <h2>Thông tin giao hàng</h2>
            <div className='form-group'>
              <label>Họ tên</label>
              <input
                type='text'
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                required
              />
            </div>
            <div className='form-group'>
              <label>Email</label>
              <input
                type='email'
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                required
              />
            </div>
            <div className='form-group'>
              <label>Số điện thoại</label>
              <input
                type='tel'
                value={formData.phone}
                onChange={(e) => setFormData({...formData, phone: e.target.value})}
                required
              />
            </div>
            <div className='form-group'>
              <label>Địa chỉ giao hàng</label>
              <textarea
                value={formData.address}
                onChange={(e) => setFormData({...formData, address: e.target.value})}
                required
                rows={3}
              />
            </div>
            <div className='form-group'>
              <label>Ghi chú</label>
              <textarea
                value={formData.note}
                onChange={(e) => setFormData({...formData, note: e.target.value})}
                rows={2}
              />
            </div>
          </div>

          <div className='form-section'>
            <h2>Phương thức thanh toán</h2>
            <div className='payment-options'>
              <label className='payment-option'>
                <input type='radio' name='payment' value='cod'
                  checked={paymentMethod === 'cod'}
                  onChange={(e) => setPaymentMethod(e.target.value)} />
                <span>Tiền mặt khi nhận hàng (COD)</span>
              </label>
              <label className='payment-option'>
                <input type='radio' name='payment' value='bank_transfer'
                  checked={paymentMethod === 'bank_transfer'}
                  onChange={(e) => setPaymentMethod(e.target.value)} />
                <span>Chuyển khoản ngân hàng</span>
              </label>
              <label className='payment-option'>
                <input type='radio' name='payment' value='vnpay'
                  checked={paymentMethod === 'vnpay'}
                  onChange={(e) => setPaymentMethod(e.target.value)} />
                <span>Thẻ quốc tế Visa/Mastercard</span>
              </label>
            </div>
          </div>
        </div>

        <div className='checkout-summary'>
          <h2>Đơn hàng của bạn</h2>
          <div className='order-items'>
            {items.map(item => (
              <div key={item.variantId} className='order-item'>
                <img src={item.thumbnail} alt={item.productName} />
                <div className='order-item-info'>
                  <h4>{item.productName}</h4>
                  {item.variantName && item.variantName !== 'Default' && (
                    <span>{item.variantName}</span>
                  )}
                  <span>Số lượng: {item.quantity}</span>
                </div>
                <span className='order-item-price'>{formatPrice(item.price * item.quantity)}</span>
              </div>
            ))}
          </div>

          <div className='coupon-section'>
            <div className='coupon-input-row'>
              <input
                type='text'
                placeholder='Nhập mã giảm giá'
                value={couponCode}
                onChange={(e) => { setCouponCode(e.target.value); setCouponError(''); }}
              />
              <button type='button' className='apply-coupon-btn' onClick={handleApplyCoupon}>Áp dụng</button>
            </div>
            {couponError && <p className='coupon-error'>{couponError}</p>}
            {discount > 0 && <p className='coupon-success'>Đã áp dụng mã giảm giá!</p>}
          </div>

          <div className='summary-row'>
            <span>Tạm tính</span>
            <span>{formatPrice(totalPrice)}</span>
          </div>
          {discount > 0 && (
            <div className='summary-row discount'>
              <span>Giảm giá</span>
              <span>-{formatPrice(discount)}</span>
            </div>
          )}
          <div className='summary-row'>
            <span>Vận chuyển</span>
            <span>{shippingFee === 0 ? 'Miễn phí' : formatPrice(shippingFee)}</span>
          </div>
          <div className='summary-total'>
            <span>Tổng tiền</span>
            <span>{formatPrice(finalTotal)}</span>
          </div>
          <button type='submit' className='place-order-btn'>Đặt hàng</button>
        </div>
      </form>
    </div>
  );
};

export default Checkout;
