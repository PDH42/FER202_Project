import React, { useState } from 'react';
import { useAuth } from '../../../context/AuthContext';
import { useAddress } from '../../../context/AddressContext';
import { useToast } from '../../../context/ToastContext';
import './Addresses.css';

const Addresses = () => {
  const { user } = useAuth();
  const { getAddressesByUserId, addAddress, updateAddress, deleteAddress, setDefaultAddress } = useAddress();
  const { success, error } = useToast();

  const [showModal, setShowModal] = useState(false);
  const [editingAddress, setEditingAddress] = useState(null);
  const [formData, setFormData] = useState({
    receiverName: '',
    phone: '',
    province: '',
    district: '',
    ward: '',
    street: '',
    postalCode: '',
    isDefault: false
  });

  const addresses = getAddressesByUserId(user?.id);

  const resetForm = () => {
    setFormData({
      receiverName: '',
      phone: '',
      province: '',
      district: '',
      ward: '',
      street: '',
      postalCode: '',
      isDefault: false
    });
    setEditingAddress(null);
  };

  const handleOpenModal = (address = null) => {
    if (address) {
      setEditingAddress(address);
      setFormData({
        receiverName: address.receiverName,
        phone: address.phone,
        province: address.province,
        district: address.district,
        ward: address.ward,
        street: address.street,
        postalCode: address.postalCode || '',
        isDefault: address.isDefault
      });
    } else {
      resetForm();
    }
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    resetForm();
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.receiverName || !formData.phone || !formData.province ||
        !formData.district || !formData.ward || !formData.street) {
      error('Vui lòng điền đầy đủ thông tin');
      return;
    }

    if (editingAddress) {
      updateAddress(editingAddress.id, formData);
      success('Cập nhật địa chỉ thành công');
    } else {
      addAddress(user.id, formData);
      success('Thêm địa chỉ thành công');
    }

    handleCloseModal();
  };

  const handleDelete = (id) => {
    if (window.confirm('Bạn có chắc chắn muốn xóa địa chỉ này?')) {
      deleteAddress(id);
      success('Xóa địa chỉ thành công');
    }
  };

  const handleSetDefault = (id) => {
    setDefaultAddress(id);
    success('Đặt làm địa chỉ mặc định');
  };

  // List of Vietnamese provinces
  const provinces = [
    'TP.HCM', 'Hà Nội', 'Đà Nẵng', 'Hải Phòng', 'Cần Thơ',
    'An Giang', 'Bà Rịa - Vũng Tàu', 'Bắc Giang', 'Bắc Kạn', 'Bạc Liêu',
    'Bắc Ninh', 'Bến Tre', 'Bình Định', 'Bình Dương', 'Bình Phước',
    'Bình Thuận', 'Cà Mau', 'Cao Bằng', 'Đắk Lắk', 'Đắk Nông',
    'Điện Biên', 'Đồng Nai', 'Đồng Tháp', 'Gia Lai', 'Hà Giang',
    'Hà Nam', 'Hà Tĩnh', 'Hải Dương', 'Hậu Giang', 'Hòa Bình',
    'Hưng Yên', 'Khánh Hòa', 'Kiên Giang', 'Kon Tum', 'Lai Châu',
    'Lâm Đồng', 'Lạng Sơn', 'Lào Cai', 'Long An', 'Nam Định',
    'Nghệ An', 'Ninh Bình', 'Ninh Thuận', 'Phú Thọ', 'Phú Yên',
    'Quảng Bình', 'Quảng Nam', 'Quảng Ngãi', 'Quảng Ninh', 'Quảng Trị',
    'Sóc Trăng', 'Sơn La', 'Tây Ninh', 'Thái Bình', 'Thái Nguyên',
    'Thanh Hóa', 'Thừa Thiên Huế', 'Tiền Giang', 'Trà Vinh', 'Tuyên Quang',
    'Vĩnh Long', 'Vĩnh Phúc', 'Yên Bái'
  ];

  return (
    <div className="addresses-page">
      <div className="page-header">
        <div className="header-content">
          <h1>Quản lý địa chỉ</h1>
          <p>Quản lý danh sách địa chỉ giao hàng của bạn</p>
        </div>
        <button className="add-address-btn" onClick={() => handleOpenModal()}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          Thêm địa chỉ mới
        </button>
      </div>

      {addresses.length === 0 ? (
        <div className="empty-addresses">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
            <circle cx="12" cy="10" r="3" />
          </svg>
          <h3>Chưa có địa chỉ nào</h3>
          <p>Thêm địa chỉ giao hàng để mua sắm nhanh hơn</p>
          <button className="add-first-btn" onClick={() => handleOpenModal()}>
            Thêm địa chỉ đầu tiên
          </button>
        </div>
      ) : (
        <div className="addresses-grid">
          {addresses.map(address => (
            <div key={address.id} className={`address-card ${address.isDefault ? 'default' : ''}`}>
              {address.isDefault && <span className="default-badge">Mặc định</span>}

              <div className="address-content">
                <div className="address-header">
                  <h3>{address.receiverName}</h3>
                  <span className="address-phone">{address.phone}</span>
                </div>

                <p className="address-full">
                  {address.street}, {address.ward}, {address.district}, {address.province}
                </p>
              </div>

              <div className="address-actions">
                <button className="edit-btn" onClick={() => handleOpenModal(address)}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                  </svg>
                  Sửa
                </button>

                {!address.isDefault && (
                  <>
                    <button className="default-btn" onClick={() => handleSetDefault(address.id)}>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                      Đặt mặc định
                    </button>
                    <button className="delete-btn" onClick={() => handleDelete(address.id)}>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <polyline points="3 6 5 6 21 6" />
                        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                      </svg>
                      Xóa
                    </button>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={handleCloseModal}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2>{editingAddress ? 'Sửa địa chỉ' : 'Thêm địa chỉ mới'}</h2>
              <button className="close-btn" onClick={handleCloseModal}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>

            <form onSubmit={handleSubmit} className="address-form">
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="receiverName">Họ tên người nhận <span className="required">*</span></label>
                  <input
                    type="text"
                    id="receiverName"
                    value={formData.receiverName}
                    onChange={e => setFormData({...formData, receiverName: e.target.value})}
                    placeholder="Nguyễn Văn A"
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="phone">Số điện thoại <span className="required">*</span></label>
                  <input
                    type="tel"
                    id="phone"
                    value={formData.phone}
                    onChange={e => setFormData({...formData, phone: e.target.value})}
                    placeholder="0912345678"
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="province">Tỉnh/Thành phố <span className="required">*</span></label>
                  <select
                    id="province"
                    value={formData.province}
                    onChange={e => setFormData({...formData, province: e.target.value, district: '', ward: ''})}
                    required
                  >
                    <option value="">Chọn Tỉnh/TP</option>
                    {provinces.map(prov => (
                      <option key={prov} value={prov}>{prov}</option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label htmlFor="district">Quận/Huyện <span className="required">*</span></label>
                  <input
                    type="text"
                    id="district"
                    value={formData.district}
                    onChange={e => setFormData({...formData, district: e.target.value})}
                    placeholder="Quận 1"
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="ward">Phường/Xã <span className="required">*</span></label>
                  <input
                    type="text"
                    id="ward"
                    value={formData.ward}
                    onChange={e => setFormData({...formData, ward: e.target.value})}
                    placeholder="Phường Bến Thành"
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="postalCode">Mã bưu điện</label>
                  <input
                    type="text"
                    id="postalCode"
                    value={formData.postalCode}
                    onChange={e => setFormData({...formData, postalCode: e.target.value})}
                    placeholder="700000"
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="street">Địa chỉ chi tiết <span className="required">*</span></label>
                <input
                  type="text"
                  id="street"
                  value={formData.street}
                  onChange={e => setFormData({...formData, street: e.target.value})}
                  placeholder="Số nhà, tên đường"
                  required
                />
              </div>

              <div className="form-group checkbox-group">
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    checked={formData.isDefault}
                    onChange={e => setFormData({...formData, isDefault: e.target.checked})}
                  />
                  <span className="checkmark"></span>
                  Đặt làm địa chỉ mặc định
                </label>
              </div>

              <div className="form-actions">
                <button type="button" className="cancel-btn" onClick={handleCloseModal}>
                  Hủy
                </button>
                <button type="submit" className="submit-btn">
                  {editingAddress ? 'Cập nhật' : 'Thêm địa chỉ'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Addresses;
