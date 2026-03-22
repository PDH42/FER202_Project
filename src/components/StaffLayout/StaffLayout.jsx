import React from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import Sidebar from '../Sidebar/Sidebar';
import './StaffLayout.css';

export default function StaffLayout() {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  React.useEffect(() => {
    if (user && user.roleDetails?.code === 'ADMIN') {
      navigate('/admin');
    } else if (user && user.roleDetails?.code !== 'STAFF') {
      navigate('/');
    }
  }, [user, navigate]);

  if (!user) return null;

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="staff-layout">
      <Sidebar role="STAFF" activePath={location.pathname} />
      <div className="staff-layout-main">
        <header className="staff-layout-header">
          <div className="header-welcome">
            <h2>
              {location.pathname === '/staff' || location.pathname === '/staff/dashboard'
                ? 'Tổng quan'
                : getPageTitle(location.pathname)}
            </h2>
            <p>Chào, <strong>{user.fullName}</strong> — Nhân viên</p>
          </div>
          <div className="header-actions">
            <button className="header-logout-btn" onClick={handleLogout}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                <polyline points="16 17 21 12 16 7" />
                <line x1="21" y1="12" x2="9" y2="12" />
              </svg>
              Đăng xuất
            </button>
          </div>
        </header>
        <main className="staff-layout-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

function getPageTitle(path) {
  const map = {
    '/staff/orders': 'Quản lý đơn hàng',
    '/staff/inventory': 'Quản lý kho hàng',
    '/staff/support': 'Hỗ trợ khách hàng',
    '/staff/reviews': 'Quản lý đánh giá',
    '/staff/consultations': 'Yêu cầu tư vấn',
    '/staff/quotations': 'Báo giá',
    '/staff/products': 'Quản lý sản phẩm',
    '/staff/warranty': 'Yêu cầu bảo hành',
    '/staff/reports': 'Báo cáo & Thống kê',
  };
  return map[path] || 'Dashboard';
}
