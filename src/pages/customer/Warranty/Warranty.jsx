import React, { useState } from 'react';
import { useAuth } from '../../../context/AuthContext';
import { useWarranty } from '../../../context/WarrantyContext';
import { useOrders } from '../../../context/OrderContext';
import { useProducts } from '../../../context/ProductContext';
import { useToast } from '../../../context/ToastContext';
import './Warranty.css';

const WARRANTY_STATUS = {
  pending: { label: 'Chờ xử lý', className: 'pending' },
  pending_inspection: { label: 'Chờ kiểm tra', className: 'pending-inspection' },
  in_progress: { label: 'Đang xử lý', className: 'in-progress' },
  approved: { label: 'Đã duyệt', className: 'approved' },
  rejected: { label: 'Từ chối', className: 'rejected' },
  completed: { label: 'Hoàn thành', className: 'completed' }
};

const ISSUE_TYPE = {
  hardware_issue: { label: 'Lỗi phần cứng', className: 'type-hardware' },
  battery_issue: { label: 'Lỗi pin', className: 'type-battery' },
  screen_issue: { label: 'Lỗi màn hình', className: 'type-screen' },
  keyboard_issue: { label: 'Lỗi bàn phím', className: 'type-keyboard' },
  software_issue: { label: 'Lỗi phần mềm', className: 'type-software' },
  other: { label: 'Khác', className: 'type-other' }
};

const REQUEST_TYPE = {
  repair: { label: 'Sửa chữa' },
  replace: { label: 'Đổi mới' },
  refund: { label: 'Hoàn tiền' }
};

const Warranty = () => {
  const { user } = useAuth();
  const { getWarrantiesByUserId, createWarrantyRequest } = useWarranty();
  const { getOrdersByUserId } = useOrders();
  const { getProductById } = useProducts();
  const { success, error } = useToast();

  const [showCreateModal, setShowCreateModal] = useState(false);
  const [selectedWarranty, setSelectedWarranty] = useState(null);
  const [formData, setFormData] = useState({
    orderId: '',
    productId: '',
    variantId: '',
    requestType: 'repair',
    serialNumber: '',
    invoiceNumber: '',
    description: ''
  });

  const warranties = getWarrantiesByUserId(user?.id);
  const userOrders = getOrdersByUserId(user?.id);

  const resetForm = () => {
    setFormData({
      orderId: '',
      productId: '',
      variantId: '',
      requestType: 'repair',
      serialNumber: '',
      invoiceNumber: '',
      description: ''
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

  const handleOrderChange = (orderId) => {
    setFormData(prev => ({ ...prev, orderId, productId: '', variantId: '' }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.orderId || !formData.productId || !formData.description) {
      error('Vui lòng điền đầy đủ thông tin bắt buộc');
      return;
    }

    createWarrantyRequest(user.id, {
      orderId: parseInt(formData.orderId),
      productId: parseInt(formData.productId),
      variantId: formData.variantId ? parseInt(formData.variantId) : null,
      issueType: formData.requestType,
      serialNumber: formData.serialNumber,
      invoiceNumber: formData.invoiceNumber,
      description: formData.description
    });

    success('Yêu cầu bảo hành đã được gửi thành công');
    handleCloseCreate();
  };

  const handleViewDetails = (warranty) => {
    setSelectedWarranty(warranty);
  };

  const handleCloseDetails = () => {
    setSelectedWarranty(null);
  };

  const formatDate = (dateStr) => {
    return new Intl.DateTimeFormat('vi-VN', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(new Date(dateStr));
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND',
      maximumFractionDigits: 0
    }).format(amount);
  };

  const getSelectedOrderItems = () => {
    if (!formData.orderId) return [];
    const order = userOrders.find(o => o.id === parseInt(formData.orderId));
    return order ? order.items || [] : [];
  };

  const getWarrantyProduct = (warranty) => {
    const product = getProductById(warranty.productId);
    return product;
  };

  const selectedOrderItems = getSelectedOrderItems();

  return (
    <div className="warranty-page">
      <div className="page-header">
        <div className="header-content">
          <h1>Yêu cầu bảo hành</h1>
          <p>Theo dõi và quản lý các yêu cầu bảo hành của bạn</p>
        </div>
        <button className="new-request-btn" onClick={handleOpenCreate}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          Tạo yêu cầu mới
        </button>
      </div>

      {warranties.length === 0 ? (
        <div className="empty-warranties">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>
          </svg>
          <h3>Chưa có yêu cầu bảo hành</h3>
          <p>Nếu sản phẩm của bạn cần bảo hành, hãy tạo yêu cầu ngay</p>
          <button className="create-first-btn" onClick={handleOpenCreate}>
            Tạo yêu cầu bảo hành
          </button>
        </div>
      ) : (
        <div className="warranties-list">
          {warranties.map(warranty => {
            const product = getWarrantyProduct(warranty);
            const statusInfo = WARRANTY_STATUS[warranty.status] || { label: warranty.status, className: '' };
            const issueInfo = ISSUE_TYPE[warranty.issueType] || { label: warranty.issueType, className: '' };

            return (
              <div
                key={warranty.id}
                className={`warranty-card ${selectedWarranty?.id === warranty.id ? 'selected' : ''}`}
                onClick={() => handleViewDetails(warranty)}
              >
                <div className="warranty-card-header">
                  <div className="warranty-info">
                    <span className="warranty-code">{warranty.requestCode}</span>
                    <span className={`warranty-status ${statusInfo.className}`}>
                      {statusInfo.label}
                    </span>
                  </div>
                  <span className={`issue-type-badge ${issueInfo.className}`}>
                    {issueInfo.label}
                  </span>
                </div>

                <div className="warranty-card-body">
                  <div className="warranty-product">
                    {product && (
                      <>
                        <img
                          src={product.image || product.images?.[0]?.url || 'https://via.placeholder.com/80'}
                          alt={product.name}
                          className="product-thumb"
                        />
                        <div className="product-info">
                          <h4>{product.name}</h4>
                          <span className="product-brand">{product.brand}</span>
                        </div>
                      </>
                    )}
                  </div>
                  <p className="warranty-description">
                    {warranty.description.length > 120
                      ? warranty.description.substring(0, 120) + '...'
                      : warranty.description}
                  </p>
                </div>

                <div className="warranty-card-footer">
                  <span className="warranty-date">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
                      <line x1="16" y1="2" x2="16" y2="6"/>
                      <line x1="8" y1="2" x2="8" y2="6"/>
                      <line x1="3" y1="10" x2="21" y2="10"/>
                    </svg>
                    {formatDate(warranty.createdAt)}
                  </span>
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

      {/* Create Warranty Request Modal */}
      {showCreateModal && (
        <div className="modal-overlay" onClick={handleCloseCreate}>
          <div className="modal-content warranty-modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Tạo yêu cầu bảo hành</h2>
              <button className="close-btn" onClick={handleCloseCreate}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>

            <form onSubmit={handleSubmit} className="warranty-form">
              <div className="form-group">
                <label htmlFor="orderId">Chọn đơn hàng <span className="required">*</span></label>
                <select
                  id="orderId"
                  value={formData.orderId}
                  onChange={e => handleOrderChange(e.target.value)}
                  required
                >
                  <option value="">-- Chọn đơn hàng --</option>
                  {userOrders.map(order => (
                    <option key={order.id} value={order.id}>
                      #{order.id} - {formatDate(order.createdAt)}
                    </option>
                  ))}
                </select>
              </div>

              {formData.orderId && (
                <div className="form-group">
                  <label htmlFor="productId">Chọn sản phẩm <span className="required">*</span></label>
                  <select
                    id="productId"
                    value={formData.productId}
                    onChange={e => setFormData(prev => ({ ...prev, productId: e.target.value, variantId: '' }))}
                    required
                  >
                    <option value="">-- Chọn sản phẩm --</option>
                    {selectedOrderItems.map((item, index) => (
                      <option key={index} value={item.productId}>
                        {item.name}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              <div className="form-group">
                <label>Loại yêu cầu <span className="required">*</span></label>
                <div className="radio-group">
                  {Object.entries(REQUEST_TYPE).map(([key, val]) => (
                    <label key={key} className="radio-label">
                      <input
                        type="radio"
                        name="requestType"
                        value={key}
                        checked={formData.requestType === key}
                        onChange={e => setFormData(prev => ({ ...prev, requestType: e.target.value }))}
                      />
                      <span>{val.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="serialNumber">Số serial</label>
                  <input
                    type="text"
                    id="serialNumber"
                    value={formData.serialNumber}
                    onChange={e => setFormData({...formData, serialNumber: e.target.value})}
                    placeholder="VD: SN123456789"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="invoiceNumber">Số hóa đơn</label>
                  <input
                    type="text"
                    id="invoiceNumber"
                    value={formData.invoiceNumber}
                    onChange={e => setFormData({...formData, invoiceNumber: e.target.value})}
                    placeholder="VD: INV-001"
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="description">Mô tả vấn đề <span className="required">*</span></label>
                <textarea
                  id="description"
                  value={formData.description}
                  onChange={e => setFormData({...formData, description: e.target.value})}
                  placeholder="Mô tả chi tiết vấn đề sản phẩm của bạn..."
                  rows="5"
                  required
                ></textarea>
              </div>

              <div className="form-group">
                <label>Hình ảnh đính kèm (tùy chọn)</label>
                <div className="file-upload">
                  <input type="file" id="warrantyImages" accept="image/*" multiple />
                  <label htmlFor="warrantyImages" className="file-upload-label">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                      <polyline points="17 8 12 3 7 8"/>
                      <line x1="12" y1="3" x2="12" y2="15"/>
                    </svg>
                    Chọn hình ảnh
                  </label>
                </div>
              </div>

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

      {/* Warranty Detail View */}
      {selectedWarranty && (
        <div className="modal-overlay" onClick={handleCloseDetails}>
          <div className="modal-content detail-modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Chi tiết yêu cầu bảo hành</h2>
              <button className="close-btn" onClick={handleCloseDetails}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>

            <div className="detail-content">
              <div className="detail-header-section">
                <div className="detail-meta">
                  <span className="detail-code">{selectedWarranty.requestCode}</span>
                  <span className={`warranty-status ${(WARRANTY_STATUS[selectedWarranty.status] || {}).className}`}>
                    {(WARRANTY_STATUS[selectedWarranty.status] || {}).label}
                  </span>
                </div>
                <span className={`issue-type-badge ${(ISSUE_TYPE[selectedWarranty.issueType] || {}).className}`}>
                  {(ISSUE_TYPE[selectedWarranty.issueType] || {}).label}
                </span>
              </div>

              <div className="detail-section">
                <h4>Thông tin sản phẩm</h4>
                <div className="detail-product">
                  {(() => {
                    const product = getWarrantyProduct(selectedWarranty);
                    return product ? (
                      <>
                        <img
                          src={product.image || product.images?.[0]?.url || 'https://via.placeholder.com/80'}
                          alt={product.name}
                          className="detail-product-img"
                        />
                        <div>
                          <p className="detail-product-name">{product.name}</p>
                          <p className="detail-product-brand">{product.brand}</p>
                          <p className="detail-product-price">{formatCurrency(product.price)}</p>
                        </div>
                      </>
                    ) : (
                      <p className="text-muted">Sản phẩm không tìm thấy</p>
                    );
                  })()}
                </div>
              </div>

              <div className="detail-section">
                <h4>Thông tin yêu cầu</h4>
                <div className="detail-grid">
                  <div className="detail-item">
                    <span className="detail-label">Loại yêu cầu</span>
                    <span className="detail-value">
                      {(REQUEST_TYPE[selectedWarranty.issueType] || {}).label || selectedWarranty.issueType}
                    </span>
                  </div>
                  {selectedWarranty.serialNumber && (
                    <div className="detail-item">
                      <span className="detail-label">Số serial</span>
                      <span className="detail-value">{selectedWarranty.serialNumber}</span>
                    </div>
                  )}
                  {selectedWarranty.invoiceNumber && (
                    <div className="detail-item">
                      <span className="detail-label">Số hóa đơn</span>
                      <span className="detail-value">{selectedWarranty.invoiceNumber}</span>
                    </div>
                  )}
                  <div className="detail-item">
                    <span className="detail-label">Ngày tạo</span>
                    <span className="detail-value">{formatDate(selectedWarranty.createdAt)}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Cập nhật lần cuối</span>
                    <span className="detail-value">{formatDate(selectedWarranty.updatedAt)}</span>
                  </div>
                </div>
              </div>

              <div className="detail-section">
                <h4>Mô tả vấn đề</h4>
                <p className="detail-description">{selectedWarranty.description}</p>
              </div>

              {/* Timeline */}
              <div className="detail-section">
                <h4>Lịch sử xử lý</h4>
                <div className="warranty-timeline">
                  <div className="timeline-item">
                    <div className="timeline-dot"></div>
                    <div className="timeline-content">
                      <span className="timeline-title">Yêu cầu được tạo</span>
                      <span className="timeline-date">{formatDate(selectedWarranty.createdAt)}</span>
                    </div>
                  </div>
                  {selectedWarranty.status !== 'pending' && (
                    <div className="timeline-item">
                      <div className="timeline-dot in-progress"></div>
                      <div className="timeline-content">
                        <span className="timeline-title">Đang xử lý</span>
                        <span className="timeline-date">{formatDate(selectedWarranty.updatedAt)}</span>
                      </div>
                    </div>
                  )}
                  {(selectedWarranty.status === 'completed' || selectedWarranty.status === 'approved') && (
                    <div className="timeline-item">
                      <div className="timeline-dot approved"></div>
                      <div className="timeline-content">
                        <span className="timeline-title">
                          {selectedWarranty.status === 'completed' ? 'Hoàn thành' : 'Đã duyệt'}
                        </span>
                        <span className="timeline-date">{formatDate(selectedWarranty.updatedAt)}</span>
                      </div>
                    </div>
                  )}
                  {selectedWarranty.status === 'rejected' && (
                    <div className="timeline-item">
                      <div className="timeline-dot rejected"></div>
                      <div className="timeline-content">
                        <span className="timeline-title">Yêu cầu bị từ chối</span>
                        <span className="timeline-date">{formatDate(selectedWarranty.updatedAt)}</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Warranty;
