import React from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import Sidebar from '../Sidebar/Sidebar';
import './AdminLayout.css';

export default function AdminLayout() {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  React.useEffect(() => {
    if (user && user.roleDetails?.code !== 'ADMIN') {
      navigate('/');
    }
  }, [user, navigate]);

  if (!user) return null;

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="admin-layout">
      <Sidebar role="ADMIN" activePath={location.pathname} />
      <div className="admin-layout-main">
        <header className="admin-layout-header">
          <div className="header-welcome">
            <h2>{getPageTitle(location.pathname)}</h2>
            <p>Chào, <strong>{user.fullName}</strong> — Quản trị viên</p>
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
        <main className="admin-layout-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

function getPageTitle(path) {
  const map = {
    '/admin': 'Tổng quan',
    '/admin/dashboard': 'Tổng quan',
    '/admin/orders': 'Quản lý đơn hàng',
    '/admin/products': 'Quản lý sản phẩm',
    '/admin/categories': 'Quản lý danh mục',
    '/admin/brands': 'Quản lý thương hiệu',
    '/admin/inventory': 'Quản lý kho hàng',
    '/admin/users': 'Quản lý người dùng',
    '/admin/coupons': 'Quản lý mã giảm giá',
    '/admin/banners': 'Quản lý banner',
    '/admin/warranty': 'Yêu cầu bảo hành',
    '/admin/returns': 'Yêu cầu đổi trả',
    '/admin/support': 'Hỗ trợ khách hàng',
    '/admin/reports': 'Báo cáo thống kê',
    '/admin/settings': 'Cài đặt hệ thống',
  };
  return map[path] || 'Tổng quan';
}
