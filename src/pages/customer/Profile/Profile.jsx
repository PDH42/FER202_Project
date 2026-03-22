import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../../context/AuthContext';
import { useOrders } from '../../../context/OrderContext';
import { useAddress } from '../../../context/AddressContext';
import { useToast } from '../../../context/ToastContext';
import './Profile.css';

const Profile = () => {
  const { user, updateProfile, changePassword, logout } = useAuth();
  const { orders } = useOrders();
  const { getAddressesByUserId } = useAddress();
  const { success, error } = useToast();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState('profile');
  const [isEditing, setIsEditing] = useState(false);
  const [showAvatarModal, setShowAvatarModal] = useState(false);
  const [avatarUrl, setAvatarUrl] = useState('');

  const [formData, setFormData] = useState({
    fullName: user?.fullName || '',
    phone: user?.phone || '',
    gender: user?.gender || '',
    dateOfBirth: user?.dateOfBirth || ''
  });

  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  const [notificationSettings, setNotificationSettings] = useState({
    orderUpdates: true,
    promotions: true,
    newsletter: false
  });

  const [message, setMessage] = useState({ type: '', text: '' });
  const [saving, setSaving] = useState(false);

  const userOrders = orders.filter(o => o.userId === user?.id);
  const userAddresses = getAddressesByUserId(user?.id);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handlePasswordChange = (e) => {
    setPasswordData({ ...passwordData, [e.target.name]: e.target.value });
  };

  const handleNotificationToggle = (key) => {
    setNotificationSettings(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const handleProfileSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage({ type: '', text: '' });

    await new Promise(resolve => setTimeout(resolve, 500));

    const result = updateProfile(formData);
    setSaving(false);

    if (result.success) {
      setMessage({ type: 'success', text: 'Cap nhat thong tin thanh cong!' });
      setIsEditing(false);
      success('Cap nhat thong tin thanh cong!');
    } else {
      setMessage({ type: 'error', text: result.error });
      error(result.error);
    }
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    setMessage({ type: '', text: '' });

    if (passwordData.newPassword !== passwordData.confirmPassword) {
      setMessage({ type: 'error', text: 'Mat khau khong khop!' });
      return;
    }

    if (passwordData.newPassword.length < 6) {
      setMessage({ type: 'error', text: 'Mat khau phai co it nhat 6 ky tu!' });
      return;
    }

    setSaving(true);
    await new Promise(resolve => setTimeout(resolve, 500));

    const result = changePassword(passwordData.currentPassword, passwordData.newPassword);
    setSaving(false);

    if (result.success) {
      setMessage({ type: 'success', text: 'Doi mat khau thanh cong!' });
      setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
      success('Doi mat khau thanh cong!');
    } else {
      setMessage({ type: 'error', text: result.error });
      error(result.error);
    }
  };

  const handleNotificationSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    await new Promise(resolve => setTimeout(resolve, 500));
    setSaving(false);
    setMessage({ type: 'success', text: 'Luu cau hinh thong bao thanh cong!' });
    success('Luu cau hinh thong bao thanh cong!');
  };

  const handleAvatarChange = () => {
    setShowAvatarModal(true);
    setAvatarUrl(user?.avatar || '');
  };

  const handleAvatarSave = () => {
    if (!avatarUrl.trim()) {
      error('Vui long nhap URL avatar');
      return;
    }

    const result = updateProfile({ avatar: avatarUrl });
    if (result.success) {
      success('Cap nhat avatar thanh cong!');
      setShowAvatarModal(false);
    }
  };

  const handleAvatarUrlInput = (e) => {
    const value = e.target.value;
    setAvatarUrl(value);

    // Auto-generate dicebear URL from email if it's a dicebear URL
    if (value.includes('dicebear.com')) {
      return;
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return 'Chua co';
    return new Date(dateStr).toLocaleDateString('vi-VN', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
  };

  if (!user) {
    return (
      <div className="profile-page">
        <div className="not-logged-in-container">
          <div className="not-logged-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
              <circle cx="12" cy="7" r="4"/>
            </svg>
          </div>
          <h2>Vui long dang nhap de xem thong tin tai khoan</h2>
          <p>Ban can dang nhap de truy cap trang nay.</p>
          <Link to="/login" className="login-redirect-btn">
            Dang nhap ngay
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="profile-page">
      {/* Profile Header */}
      <div className="profile-header">
        <div className="profile-avatar-wrapper">
          <div className="profile-avatar">
            <img src={user.avatar} alt={user.fullName} />
          </div>
          <button className="avatar-change-btn" onClick={handleAvatarChange} title="Doi avatar">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/>
              <circle cx="12" cy="13" r="4"/>
            </svg>
          </button>
        </div>
        <div className="profile-info">
          <h1>{user.fullName}</h1>
          <p className="profile-email">{user.email}</p>
          <div className="profile-badges">
            <span className="role-badge">{user.roleDetails?.name || 'Khach hang'}</span>
            {user.isEmailVerified && <span className="verified-badge">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                <polyline points="22 4 12 14.01 9 11.01"/>
              </svg>
              Da xac thuc
            </span>}
          </div>
        </div>
        <div className="profile-stats">
          <div className="stat-item">
            <span className="stat-value">{userOrders.length}</span>
            <span className="stat-label">Don hang</span>
          </div>
          <div className="stat-item">
            <span className="stat-value">{userAddresses.length}</span>
            <span className="stat-label">Dia chi</span>
          </div>
          <div className="stat-item">
            <span className="stat-value">{formatDate(user.createdAt).split('/')[2]}</span>
            <span className="stat-label">Tham gia</span>
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="profile-tabs">
        <button
          className={`tab-btn ${activeTab === 'profile' ? 'active' : ''}`}
          onClick={() => setActiveTab('profile')}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
            <circle cx="12" cy="7" r="4"/>
          </svg>
          Thong tin tai khoan
        </button>
        <button
          className={`tab-btn ${activeTab === 'password' ? 'active' : ''}`}
          onClick={() => setActiveTab('password')}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
            <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
          </svg>
          Doi mat khau
        </button>
        <button
          className={`tab-btn ${activeTab === 'notifications' ? 'active' : ''}`}
          onClick={() => setActiveTab('notifications')}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
            <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
          </svg>
          Cai dat thong bao
        </button>
      </div>

      {/* Message */}
      {message.text && (
        <div className={`message-banner ${message.type}`}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {message.type === 'success' ? (
              <><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></>
            ) : (
              <><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></>
            )}
          </svg>
          {message.text}
          <button className="message-close" onClick={() => setMessage({ type: '', text: '' })}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>
      )}

      {/* Tab Content */}
      <div className="profile-content">
        {/* Account Info Tab */}
        {activeTab === 'profile' && (
          <div className="tab-panel">
            <div className="panel-header">
              <h2>Thong tin ca nhan</h2>
              <button
                className={`edit-toggle-btn ${isEditing ? 'editing' : ''}`}
                onClick={() => setIsEditing(!isEditing)}
              >
                {isEditing ? (
                  <>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
                    </svg>
                    Huy
                  </>
                ) : (
                  <>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
                      <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
                    </svg>
                    Chinh sua
                  </>
                )}
              </button>
            </div>

            <form onSubmit={handleProfileSubmit} className="profile-form">
              <div className="form-grid">
                <div className="form-group">
                  <label>Ho va ten</label>
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleInputChange}
                    disabled={!isEditing}
                    placeholder="Nhap ho va ten"
                  />
                </div>
                <div className="form-group">
                  <label>Email</label>
                  <input
                    type="email"
                    value={user.email}
                    disabled
                    className="read-only"
                  />
                </div>
                <div className="form-group">
                  <label>So dien thoai</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    disabled={!isEditing}
                    placeholder="Nhap so dien thoai"
                  />
                </div>
                <div className="form-group">
                  <label>Gioi tinh</label>
                  <select
                    name="gender"
                    value={formData.gender}
                    onChange={handleInputChange}
                    disabled={!isEditing}
                  >
                    <option value="">Chon gioi tinh</option>
                    <option value="male">Nam</option>
                    <option value="female">Nu</option>
                    <option value="other">Khac</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Ngay sinh</label>
                  <input
                    type="date"
                    name="dateOfBirth"
                    value={formData.dateOfBirth}
                    onChange={handleInputChange}
                    disabled={!isEditing}
                  />
                </div>
                <div className="form-group">
                  <label>Ngay tham gia</label>
                  <input
                    type="text"
                    value={formatDate(user.createdAt)}
                    disabled
                    className="read-only"
                  />
                </div>
              </div>

              {isEditing && (
                <div className="form-actions">
                  <button type="submit" className="save-btn" disabled={saving}>
                    {saving ? (
                      <><span className="btn-spinner"></span> Dang luu...</>
                    ) : (
                      <>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/>
                          <polyline points="17 21 17 13 7 13 7 21"/>
                          <polyline points="7 3 7 8 15 8"/>
                        </svg>
                        Luu thay doi
                      </>
                    )}
                  </button>
                </div>
              )}
            </form>
          </div>
        )}

        {/* Change Password Tab */}
        {activeTab === 'password' && (
          <div className="tab-panel">
            <div className="panel-header">
              <h2>Doi mat khau</h2>
            </div>
            <p className="panel-description">
              De bao mat tai khoan, vui long dat mat khau manh va khong chia se mat khau voi nguoi khac.
            </p>

            <form onSubmit={handlePasswordSubmit} className="password-form">
              <div className="password-fields">
                <div className="form-group">
                  <label>Mat khau hien tai <span className="required">*</span></label>
                  <div className="password-input-wrapper">
                    <input
                      type="password"
                      name="currentPassword"
                      value={passwordData.currentPassword}
                      onChange={handlePasswordChange}
                      placeholder="Nhap mat khau hien tai"
                      required
                    />
                    <svg className="password-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                      <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                    </svg>
                  </div>
                </div>
                <div className="form-group">
                  <label>Mat khau moi <span className="required">*</span></label>
                  <div className="password-input-wrapper">
                    <input
                      type="password"
                      name="newPassword"
                      value={passwordData.newPassword}
                      onChange={handlePasswordChange}
                      placeholder="Nhap mat khau moi (it nhat 6 ky tu)"
                      required
                      minLength={6}
                    />
                    <svg className="password-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                      <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                    </svg>
                  </div>
                </div>
                <div className="form-group">
                  <label>Xac nhan mat khau moi <span className="required">*</span></label>
                  <div className="password-input-wrapper">
                    <input
                      type="password"
                      name="confirmPassword"
                      value={passwordData.confirmPassword}
                      onChange={handlePasswordChange}
                      placeholder="Xac nhan mat khau moi"
                      required
                    />
                    <svg className="password-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                      <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                    </svg>
                  </div>
                </div>
              </div>

              <div className="form-actions">
                <button type="submit" className="save-btn" disabled={saving}>
                  {saving ? (
                    <><span className="btn-spinner"></span> Dang xu ly...</>
                  ) : (
                    <>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                        <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                      </svg>
                      Doi mat khau
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Notification Settings Tab */}
        {activeTab === 'notifications' && (
          <div className="tab-panel">
            <div className="panel-header">
              <h2>Cai dat thong bao</h2>
            </div>
            <p className="panel-description">
              Quy dinh cac loai thong bao ban muon nhan tu chung toi.
            </p>

            <form onSubmit={handleNotificationSubmit} className="notification-settings-form">
              <div className="notification-settings-list">
                {/* Order Updates */}
                <div className="notification-setting-item">
                  <div className="setting-info">
                    <div className="setting-icon order">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
                        <line x1="3" y1="6" x2="21" y2="6"/>
                        <path d="M16 10a4 4 0 0 1-8 0"/>
                      </svg>
                    </div>
                    <div className="setting-text">
                      <h4>Cap nhat don hang</h4>
                      <p>Nhan thong bao ve trang thai don hang cua ban</p>
                    </div>
                  </div>
                  <label className="toggle-switch">
                    <input
                      type="checkbox"
                      checked={notificationSettings.orderUpdates}
                      onChange={() => handleNotificationToggle('orderUpdates')}
                    />
                    <span className="toggle-slider"></span>
                  </label>
                </div>

                {/* Promotions */}
                <div className="notification-setting-item">
                  <div className="setting-info">
                    <div className="setting-icon promotion">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/>
                        <line x1="7" y1="7" x2="7.01" y2="7"/>
                      </svg>
                    </div>
                    <div className="setting-text">
                      <h4>Khuyen mai va uu dai</h4>
                      <p>Nhan thong bao ve cac chuong trinh khuyen mai dac biet</p>
                    </div>
                  </div>
                  <label className="toggle-switch">
                    <input
                      type="checkbox"
                      checked={notificationSettings.promotions}
                      onChange={() => handleNotificationToggle('promotions')}
                    />
                    <span className="toggle-slider"></span>
                  </label>
                </div>

                {/* Newsletter */}
                <div className="notification-setting-item">
                  <div className="setting-info">
                    <div className="setting-icon newsletter">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                        <polyline points="22,6 12,13 2,6"/>
                      </svg>
                    </div>
                    <div className="setting-text">
                      <h4>Ban tin</h4>
                      <p>Nhan ban tin va cong thong tin tu LaptopShop</p>
                    </div>
                  </div>
                  <label className="toggle-switch">
                    <input
                      type="checkbox"
                      checked={notificationSettings.newsletter}
                      onChange={() => handleNotificationToggle('newsletter')}
                    />
                    <span className="toggle-slider"></span>
                  </label>
                </div>
              </div>

              <div className="form-actions">
                <button type="submit" className="save-btn" disabled={saving}>
                  {saving ? (
                    <><span className="btn-spinner"></span> Dang luu...</>
                  ) : (
                    <>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/>
                        <polyline points="17 21 17 13 7 13 7 21"/>
                        <polyline points="7 3 7 8 15 8"/>
                      </svg>
                      Luu cai dat
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Quick Links */}
        <div className="quick-links-section">
          <h3>Truy cap nhanh</h3>
          <div className="quick-links-grid">
            <Link to="/orders" className="quick-link-card">
              <div className="quick-link-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
                  <line x1="3" y1="6" x2="21" y2="6"/>
                  <path d="M16 10a4 4 0 0 1-8 0"/>
                </svg>
              </div>
              <div className="quick-link-text">
                <h4>Don hang cua toi</h4>
                <span>{userOrders.length} don hang</span>
              </div>
              <svg className="quick-link-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="9 18 15 12 9 6"/>
              </svg>
            </Link>

            <Link to="/addresses" className="quick-link-card">
              <div className="quick-link-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                  <circle cx="12" cy="10" r="3"/>
                </svg>
              </div>
              <div className="quick-link-text">
                <h4>Dia chi giao hang</h4>
                <span>{userAddresses.length} dia chi</span>
              </div>
              <svg className="quick-link-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="9 18 15 12 9 6"/>
              </svg>
            </Link>

            <Link to="/wishlist" className="quick-link-card">
              <div className="quick-link-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                </svg>
              </div>
              <div className="quick-link-text">
                <h4>Danh sach yeu thich</h4>
                <span>Xem san pham da luu</span>
              </div>
              <svg className="quick-link-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="9 18 15 12 9 6"/>
              </svg>
            </Link>

            <Link to="/notifications" className="quick-link-card">
              <div className="quick-link-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
                  <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
                </svg>
              </div>
              <div className="quick-link-text">
                <h4>Thong bao</h4>
                <span>Xem thong bao cua ban</span>
              </div>
              <svg className="quick-link-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="9 18 15 12 9 6"/>
              </svg>
            </Link>
          </div>
        </div>

        {/* Logout */}
        <div className="profile-logout-section">
          <button onClick={handleLogout} className="logout-btn">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
              <polyline points="16 17 21 12 16 7"/>
              <line x1="21" y1="12" x2="9" y2="12"/>
            </svg>
            Dang xuat
          </button>
        </div>
      </div>

      {/* Avatar Modal */}
      {showAvatarModal && (
        <div className="modal-overlay" onClick={() => setShowAvatarModal(false)}>
          <div className="modal-content avatar-modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Doi Avatar</h2>
              <button className="close-modal-btn" onClick={() => setShowAvatarModal(false)}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
                </svg>
              </button>
            </div>
            <div className="modal-body">
              <div className="avatar-preview">
                <img src={avatarUrl || 'https://api.dicebear.com/7.x/avataaars/svg?seed=default'} alt="Avatar preview" />
              </div>
              <div className="avatar-options">
                <p>Su dung URL avatar hoac chon ten de tao avatar tu dong:</p>
                <div className="avatar-seed-input">
                  <input
                    type="text"
                    value={avatarUrl}
                    onChange={handleAvatarUrlInput}
                    placeholder="Nhap URL avatar (hoac ten de tu dong tao)"
                  />
                </div>
                <p className="avatar-hint">Vi du: nhap "user123" de tao avatar tu dong</p>
              </div>
            </div>
            <div className="modal-actions">
              <button className="modal-cancel-btn" onClick={() => setShowAvatarModal(false)}>
                Huy
              </button>
              <button className="modal-save-btn" onClick={handleAvatarSave}>
                Luu avatar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Profile;
