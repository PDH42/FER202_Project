import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import './Sidebar.css';

// Inline SVG Icons
const Icons = {
  dashboard: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
      <rect x="14" y="14" width="7" height="7" rx="1" />
    </svg>
  ),
  users: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  ),
  package: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16.5 9.4l-9-5.19" />
      <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
      <polyline points="3.27,6.96 12,12.01 20.73,6.96" />
      <line x1="12" y1="22.08" x2="12" y2="12" />
    </svg>
  ),
  shoppingCart: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="9" cy="21" r="1" />
      <circle cx="20" cy="21" r="1" />
      <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
    </svg>
  ),
  warehouse: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 8.35V20a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8.35A2 2 0 0 1 3.26 6.5l8-3.2a2 2 0 0 1 1.48 0l8 3.2A2 2 0 0 1 22 8.35Z" />
      <path d="M6 18h12" />
      <path d="M6 14h12" />
      <rect x="6" y="10" width="12" height="4" />
    </svg>
  ),
  tag: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" />
      <line x1="7" y1="7" x2="7.01" y2="7" />
    </svg>
  ),
  headphones: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 18v-6a9 9 0 0 1 18 0v6" />
      <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" />
    </svg>
  ),
  barChart: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="12" y1="20" x2="12" y2="10" />
      <line x1="18" y1="20" x2="18" y2="4" />
      <line x1="6" y1="20" x2="6" y2="16" />
    </svg>
  ),
  settings: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
    </svg>
  ),
  chevronDown: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="6 9 12 15 18 9" />
    </svg>
  ),
  chevronRight: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="9 18 15 12 9 6" />
    </svg>
  ),
  messageCircle: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
    </svg>
  ),
  laptop: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 16V7a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v9m16 0H4m16 0l1.28 2.55a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45L4 16" />
    </svg>
  ),
};

const ADMIN_MENU = [
  {
    label: 'Dashboard',
    path: '/admin/dashboard',
    icon: 'dashboard',
  },
  {
    label: 'Quản lý người dùng',
    path: '/admin/users',
    icon: 'users',
  },
  {
    label: 'Quản lý sản phẩm',
    icon: 'package',
    children: [
      { label: 'Sản phẩm', path: '/admin/products' },
      { label: 'Danh mục', path: '/admin/categories' },
      { label: 'Thương hiệu', path: '/admin/brands' },
    ],
  },
  {
    label: 'Quản lý đơn hàng',
    icon: 'shoppingCart',
    children: [
      { label: 'Danh sách đơn hàng', path: '/admin/orders' },
    ],
  },
  {
    label: 'Quản lý tồn kho',
    icon: 'warehouse',
    children: [
      { label: 'Kho hàng', path: '/admin/products' },
    ],
  },
  {
    label: 'Khuyến mãi',
    icon: 'tag',
    children: [
      { label: 'Mã giảm giá', path: '/admin/coupons' },
      { label: 'Banner', path: '/admin/banners' },
    ],
  },
  {
    label: 'Hỗ trợ',
    icon: 'headphones',
    children: [
      { label: 'Hỗ trợ khách hàng', path: '/admin/support' },
      { label: 'Bảo hành', path: '/admin/warranty' },
      { label: 'Đổi trả', path: '/admin/returns' },
    ],
  },
  {
    label: 'Báo cáo',
    path: '/admin/reports',
    icon: 'barChart',
  },
  {
    label: 'Cài đặt',
    path: '/admin/settings',
    icon: 'settings',
  },
];

const STAFF_MENU = [
  {
    label: 'Dashboard',
    path: '/staff/dashboard',
    icon: 'dashboard',
  },
  {
    label: 'Quản lý đơn hàng',
    icon: 'shoppingCart',
    badge: 'new',
    children: [
      { label: 'Danh sách đơn hàng', path: '/staff/orders' },
    ],
  },
  {
    label: 'Quản lý sản phẩm',
    icon: 'package',
    children: [
      { label: 'Sản phẩm', path: '/staff/products' },
      { label: 'Kho hàng', path: '/staff/inventory' },
    ],
  },
  {
    label: 'Hỗ trợ khách hàng',
    icon: 'headphones',
    children: [
      { label: 'Yêu cầu hỗ trợ', path: '/staff/support' },
      { label: 'Yêu cầu bảo hành', path: '/staff/warranty' },
      { label: 'Đánh giá sản phẩm', path: '/staff/reviews' },
    ],
  },
  {
    label: 'Tư vấn & Báo giá',
    icon: 'messageCircle',
    children: [
      { label: 'Yêu cầu tư vấn', path: '/staff/consultations' },
      { label: 'Báo giá', path: '/staff/quotations' },
    ],
  },
  {
    label: 'Báo cáo',
    path: '/staff/reports',
    icon: 'barChart',
  },
];

function SidebarMenuItem({ item, activePath, depth = 0 }) {
  const [isOpen, setIsOpen] = useState(() => {
    if (item.children) {
      return item.children.some((child) => activePath.startsWith(child.path));
    }
    return false;
  });

  const hasActiveChild = item.children
    ? item.children.some((child) => activePath.startsWith(child.path))
    : false;

  const handleClick = () => {
    if (item.children) {
      setIsOpen((prev) => !prev);
    }
  };

  return (
    <li className="sidebar-menu-item">
      {item.path ? (
        <NavLink
          to={item.path}
          className={({ isActive: navActive }) =>
            `sidebar-link ${navActive || hasActiveChild ? 'active' : ''}`
          }
          style={{ paddingLeft: depth > 0 ? `${24 + depth * 16}px` : undefined }}
        >
          {item.icon && (
            <span className="sidebar-icon">{Icons[item.icon]}</span>
          )}
          <span className="sidebar-link-text">{item.label}</span>
          {item.badge && (
            <span className="sidebar-badge">{item.badge}</span>
          )}
        </NavLink>
      ) : (
        <button
          className={`sidebar-link sidebar-link-btn ${hasActiveChild ? 'active' : ''}`}
          onClick={handleClick}
          style={{ paddingLeft: depth > 0 ? `${24 + depth * 16}px` : undefined }}
        >
          {item.icon && (
            <span className="sidebar-icon">{Icons[item.icon]}</span>
          )}
          <span className="sidebar-link-text">{item.label}</span>
          {item.badge && (
            <span className="sidebar-badge">{item.badge}</span>
          )}
          <span className={`sidebar-chevron ${isOpen ? 'open' : ''}`}>
            {Icons.chevronDown}
          </span>
        </button>
      )}

      {item.children && isOpen && (
        <ul className="sidebar-submenu">
          {item.children.map((child) => (
            <SidebarMenuItem
              key={child.path}
              item={child}
              activePath={activePath}
              depth={depth + 1}
            />
          ))}
        </ul>
      )}
    </li>
  );
}

export default function Sidebar({ role = 'ADMIN', activePath = '/', collapsed = false }) {
  const menu = role === 'ADMIN' ? ADMIN_MENU : STAFF_MENU;

  return (
    <aside className={`sidebar ${collapsed ? 'sidebar-collapsed' : ''}`}>
      {/* Logo */}
      <div className="sidebar-logo">
        <span className="sidebar-logo-icon">
          {Icons.laptop}
        </span>
        {!collapsed && <span className="sidebar-logo-text">LaptopShop</span>}
      </div>

      {/* Role Badge */}
      {!collapsed && (
        <div className="sidebar-role-badge">
          <span className={`role-badge ${role === 'ADMIN' ? 'role-admin' : 'role-staff'}`}>
            {role === 'ADMIN' ? 'Quản trị viên' : 'Nhân viên'}
          </span>
        </div>
      )}

      {/* Navigation */}
      <nav className="sidebar-nav">
        <ul className="sidebar-menu">
          {menu.map((item) => (
            <SidebarMenuItem
              key={item.label}
              item={item}
              activePath={activePath}
            />
          ))}
        </ul>
      </nav>

      {/* Footer */}
      <div className="sidebar-footer">
        {!collapsed && (
          <div className="sidebar-footer-text">
            <span>LaptopShop Admin</span>
            <span className="sidebar-version">v1.0.0</span>
          </div>
        )}
      </div>
    </aside>
  );
}
