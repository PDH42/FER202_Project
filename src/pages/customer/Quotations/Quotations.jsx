import React, { useState } from 'react';
import { useAuth } from '../../../context/AuthContext';
import { useQuotation } from '../../../context/QuotationContext';
import { useProducts } from '../../../context/ProductContext';
import { useToast } from '../../../context/ToastContext';
import './Quotations.css';

const QUOTATION_STATUS = {
  pending: { label: 'Chờ xử lý', className: 'pending' },
  sent: { label: 'Đã gửi', className: 'sent' },
  approved: { label: 'Đã chấp nhận', className: 'approved' },
  rejected: { label: 'Từ chối', className: 'rejected' },
  expired: { label: 'Hết hạn', className: 'expired' }
};

const Quotations = () => {
  const { user } = useAuth();
  const { getQuotationsByCustomerId, createQuotationRequest } = useQuotation();
  const { products, getProductById } = useProducts();
  const { success, error } = useToast();

  const [showCreateModal, setShowCreateModal] = useState(false);
  const [selectedQuotation, setSelectedQuotation] = useState(null);
  const [formData, setFormData] = useState({
    productId: '',
    quantity: 1,
    configuration: '',
    notes: '',
    unitPrice: ''
  });

  const quotations = getQuotationsByCustomerId(user?.id);

  const resetForm = () => {
    setFormData({
      productId: '',
      quantity: 1,
      configuration: '',
      notes: '',
      unitPrice: ''
    });
  };

  const handleOpenCreate = () => {
    resetForm();
    setShowCreateModal(true);
  };

  const handleCloseCreate = () => {
    setShowCreateModal(false);
    resetForm();
  };

  const handleProductChange = (productId) => {
    const product = getProductById(parseInt(productId));
    setFormData(prev => ({
      ...prev,
      productId,
      unitPrice: product ? product.price : ''
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.productId) {
      error('Vui lòng chọn sản phẩm');
      return;
    }

    const product = getProductById(parseInt(formData.productId));
    const quantity = parseInt(formData.quantity) || 1;
    const unitPrice = parseFloat(formData.unitPrice) || product?.price || 0;

    createQuotationRequest(user.id, {
      productId: parseInt(formData.productId),
      quantity,
      unitPrice,
      total: unitPrice * quantity,
      configuration: formData.configuration,
      note: formData.notes
    });

    success('Yêu cầu báo giá đã được gửi thành công');
    handleCloseCreate();
  };

  const handleViewDetails = (quotation) => {
    setSelectedQuotation(quotation);
  };

  const handleCloseDetails = () => {
    setSelectedQuotation(null);
  };

  const formatDate = (dateStr) => {
    return new Intl.DateTimeFormat('vi-VN', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    }).format(new Date(dateStr));
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND',
      maximumFractionDigits: 0
    }).format(amount);
  };

  const getQuotationProduct = (quotation) => {
    if (!quotation.items || quotation.items.length === 0) return null;
    return getProductById(quotation.items[0].productId);
  };

  const getProductName = (quotation) => {
    const product = getQuotationProduct(quotation);
    return product ? product.name : 'Sản phẩm không xác định';
  };

  return (
    <div className="quotations-page">
      <div className="page-header">
        <div className="header-content">
          <h1>Báo giá</h1>
          <p>Xem và quản lý các báo giá của bạn</p>
        </div>
        <button className="new-quote-btn" onClick={handleOpenCreate}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          Yêu cầu báo giá
        </button>
      </div>

      {quotations.length === 0 ? (
        <div className="empty-quotations">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M9 14l-5-5 5-5"/>
            <path d="M20 20v-7a4 4 0 00-4-4H4"/>
            <path d="M14 10h7"/>
            <path d="M14 14h7"/>
          </svg>
          <h3>Chưa có báo giá nào</h3>
          <p>Gửi yêu cầu báo giá cho sản phẩm bạn quan tâm</p>
          <button className="create-first-btn" onClick={handleOpenCreate}>
            Yêu cầu báo giá
          </button>
        </div>
      ) : (
        <div className="quotations-list">
          {quotations.map(quotation => {
            const statusInfo = QUOTATION_STATUS[quotation.status] || { label: quotation.status, className: '' };
            const product = getQuotationProduct(quotation);

            return (
              <div
                key={quotation.id}
                className="quotation-card"
                onClick={() => handleViewDetails(quotation)}
              >
                <div className="quotation-card-header">
                  <div className="quotation-info">
                    <span className="quotation-code">{quotation.quotationCode}</span>
                    <span className={`quotation-status ${statusInfo.className}`}>
                      {statusInfo.label}
                    </span>
                  </div>
                </div>

                <div className="quotation-card-body">
                  <div className="quotation-product">
                    {product && (
                      <img
                        src={product.image || product.images?.[0]?.url || 'https://via.placeholder.com/80'}
                        alt={product.name}
                        className="product-thumb"
                      />
                    )}
                    <div className="product-info">
                      <h4>{getProductName(quotation)}</h4>
                      {product && (
                        <span className="product-brand">{product.brand}</span>
                      )}
                    </div>
                  </div>

                  {quotation.configuration && (
                    <p className="quotation-config">
                      <strong>Cấu hình:</strong> {quotation.configuration}
                    </p>
                  )}

                  <div className="quotation-price-row">
                    <div className="quotation-detail">
                      <span className="detail-label">Số lượng</span>
                      <span className="detail-value">
                        {quotation.items?.[0]?.quantity || 1}
                      </span>
                    </div>
                    <div className="quotation-detail">
                      <span className="detail-label">Đơn giá</span>
                      <span className="detail-value">
                        {formatCurrency(quotation.items?.[0]?.unitPrice || 0)}
                      </span>
                    </div>
                    <div className="quotation-detail">
                      <span className="detail-label">Tổng tiền</span>
                      <span className="detail-value total-price">
                        {formatCurrency(quotation.total)}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="quotation-card-footer">
                  <div className="quotation-dates">
                    <span className="date-item">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
                        <line x1="16" y1="2" x2="16" y2="6"/>
                        <line x1="8" y1="2" x2="8" y2="6"/>
                        <line x1="3" y1="10" x2="21" y2="10"/>
                      </svg>
                      Tạo: {formatDate(quotation.createdAt)}
                    </span>
                    {quotation.validUntil && (
                      <span className="date-item">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <circle cx="12" cy="12" r="10"/>
                          <polyline points="12 6 12 12 16 14"/>
                        </svg>
                        Hết hạn: {formatDate(quotation.validUntil)}
                      </span>
                    )}
                  </div>
                  <span className="view-details-link">
                    Xem chi tiết
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polyline points="9 18 15 12 9 6"/>
                    </svg>
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Create Quotation Modal */}
      {showCreateModal && (
        <div className="modal-overlay" onClick={handleCloseCreate}>
          <div className="modal-content quotation-modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Yêu cầu báo giá</h2>
              <button className="close-btn" onClick={handleCloseCreate}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>

            <form onSubmit={handleSubmit} className="quotation-form">
              <div className="form-group">
                <label htmlFor="productId">Chọn sản phẩm <span className="required">*</span></label>
                <select
                  id="productId"
                  value={formData.productId}
                  onChange={e => handleProductChange(e.target.value)}
                  required
                >
                  <option value="">-- Chọn sản phẩm --</option>
                  {products.map(product => (
                    <option key={product.id} value={product.id}>
                      {product.name} - {product.brand}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="quantity">Số lượng</label>
                  <input
                    type="number"
                    id="quantity"
                    value={formData.quantity}
                    onChange={e => setFormData({...formData, quantity: e.target.value})}
                    min="1"
                    placeholder="1"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="unitPrice">Đơn giá dự kiến (VND)</label>
                  <input
                    type="number"
                    id="unitPrice"
                    value={formData.unitPrice}
                    onChange={e => setFormData({...formData, unitPrice: e.target.value})}
                    placeholder="Nhập giá dự kiến"
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="configuration">Cấu hình yêu cầu</label>
                <textarea
                  id="configuration"
                  value={formData.configuration}
                  onChange={e => setFormData({...formData, configuration: e.target.value})}
                  placeholder="VD: RAM 16GB, SSD 512GB, CPU i7..."
                  rows="3"
                ></textarea>
              </div>

              <div className="form-group">
                <label htmlFor="notes">Ghi chú thêm</label>
                <textarea
                  id="notes"
                  value={formData.notes}
                  onChange={e => setFormData({...formData, notes: e.target.value})}
                  placeholder="Các yêu cầu đặc biệt khác..."
                  rows="3"
                ></textarea>
              </div>

              {formData.productId && formData.unitPrice && (
                <div className="price-summary">
                  <div className="summary-row">
                    <span>Đơn giá:</span>
                    <span>{formatCurrency(parseFloat(formData.unitPrice) || 0)}</span>
                  </div>
                  <div className="summary-row">
                    <span>Số lượng:</span>
                    <span>{parseInt(formData.quantity) || 1}</span>
                  </div>
                  <div className="summary-row total">
                    <span>Tổng dự kiến:</span>
                    <span>{formatCurrency((parseFloat(formData.unitPrice) || 0) * (parseInt(formData.quantity) || 1))}</span>
                  </div>
                </div>
              )}

              <div className="form-actions">
                <button type="button" className="cancel-btn" onClick={handleCloseCreate}>
                  Hủy
                </button>
                <button type="submit" className="submit-btn">
                  Gửi yêu cầu
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Quotation Detail Modal */}
      {selectedQuotation && (
        <div className="modal-overlay" onClick={handleCloseDetails}>
          <div className="modal-content detail-modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <h2>{selectedQuotation.quotationCode}</h2>
                <span className={`quotation-status ${(QUOTATION_STATUS[selectedQuotation.status] || {}).className}`}>
                  {(QUOTATION_STATUS[selectedQuotation.status] || {}).label}
                </span>
              </div>
              <button className="close-btn" onClick={handleCloseDetails}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>

            <div className="detail-content">
              <div className="detail-section">
                <h4>Thông tin sản phẩm</h4>
                {(() => {
                  const product = getQuotationProduct(selectedQuotation);
                  return product ? (
                    <div className="detail-product">
                      <img
                        src={product.image || product.images?.[0]?.url || 'https://via.placeholder.com/80'}
                        alt={product.name}
                        className="detail-product-img"
                      />
                      <div>
                        <p className="detail-product-name">{product.name}</p>
                        <p className="detail-product-brand">{product.brand}</p>
                      </div>
                    </div>
                  ) : null;
                })()}
              </div>

              {selectedQuotation.configuration && (
                <div className="detail-section">
                  <h4>Cấu hình yêu cầu</h4>
                  <p className="detail-text">{selectedQuotation.configuration}</p>
                </div>
              )}

              <div className="detail-section">
                <h4>Chi tiết báo giá</h4>
                <div className="detail-grid">
                  <div className="detail-item">
                    <span className="detail-label">Số lượng</span>
                    <span className="detail-value">{selectedQuotation.items?.[0]?.quantity || 1}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Đơn giá</span>
                    <span className="detail-value">{formatCurrency(selectedQuotation.items?.[0]?.unitPrice || 0)}</span>
                  </div>
                  {selectedQuotation.items?.[0]?.discount > 0 && (
                    <div className="detail-item">
                      <span className="detail-label">Giảm giá</span>
                      <span className="detail-value discount">-{formatCurrency(selectedQuotation.items[0].discount)}</span>
                    </div>
                  )}
                  <div className="detail-item">
                    <span className="detail-label">Ngày tạo</span>
                    <span className="detail-value">{formatDate(selectedQuotation.createdAt)}</span>
                  </div>
                  {selectedQuotation.validUntil && (
                    <div className="detail-item">
                      <span className="detail-label">Hết hạn</span>
                      <span className="detail-value">{formatDate(selectedQuotation.validUntil)}</span>
                    </div>
                  )}
                </div>
              </div>

              <div className="total-section">
                <span className="total-label">Tổng tiền báo giá</span>
                <span className="total-amount">{formatCurrency(selectedQuotation.total)}</span>
              </div>

              {selectedQuotation.note && (
                <div className="detail-section">
                  <h4>Ghi chú</h4>
                  <p className="detail-text">{selectedQuotation.note}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Quotations;
