import React, { useState, useEffect } from 'react';
import database from '../../../data/database.json';


const StaffDashboard = () => {
  const [stats, setStats] = useState({
    totalOrders: 0,
    pendingOrders: 0,
    processingOrders: 0,
    completedOrders: 0,
    totalProducts: 0,
    lowStock: 0,
    pendingSupport: 0,
    pendingConsultations: 0,
  });

  useEffect(() => {
    const orders = database.orders || [];
    const products = database.products || [];
    const supportTickets = database.supportTickets || [];
    const consultations = database.consultationRequests || [];

    setStats({
      totalOrders: orders.length,
      pendingOrders: orders.filter(o => o.status === 'pending').length,
      processingOrders: orders.filter(o => o.status === 'processing' || o.status === 'shipping').length,
      completedOrders: orders.filter(o => o.status === 'delivered').length,
      totalProducts: products.length,
      lowStock: products.filter(p => (p.stock || 0) <= 5).length,
      pendingSupport: supportTickets.filter(s => s.status === 'open' || s.status === 'in_progress').length,
      pendingConsultations: consultations.filter(c => c.status === 'pending').length,
    });
  }, []);

  return (
    <div className="staff-dashboard">
      <h1>Tổng quan</h1>
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon orders-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
              <line x1="3" y1="6" x2="21" y2="6"/>
              <path d="M16 10a4 4 0 0 1-8 0"/>
            </svg>
          </div>
          <div className="stat-info">
            <span className="stat-value">{stats.totalOrders}</span>
            <span className="stat-label">Tổng đơn hàng</span>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon pending-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10"/>
              <polyline points="12 6 12 12 16 14"/>
            </svg>
          </div>
          <div className="stat-info">
            <span className="stat-value">{stats.pendingOrders}</span>
            <span className="stat-label">Chờ xử lý</span>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon processing-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="23 4 23 10 17 10"/>
              <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/>
            </svg>
          </div>
          <div className="stat-info">
            <span className="stat-value">{stats.processingOrders}</span>
            <span className="stat-label">Đang xử lý</span>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon completed-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
              <polyline points="22 4 12 14.01 9 11.01"/>
            </svg>
          </div>
          <div className="stat-info">
            <span className="stat-value">{stats.completedOrders}</span>
            <span className="stat-label">Hoàn thành</span>
          </div>
        </div>
      </div>
      <div className="dashboard-sections">
        <div className="dashboard-section">
          <h2>Sản phẩm</h2>
          <div className="section-stats">
            <p>Tổng sản phẩm: <strong>{stats.totalProducts}</strong></p>
            <p>Sắp hết hàng: <strong className="warning">{stats.lowStock}</strong></p>
          </div>
        </div>
        <div className="dashboard-section">
          <h2>Hỗ trợ</h2>
          <div className="section-stats">
            <p>Yêu cầu hỗ trợ: <strong>{stats.pendingSupport}</strong></p>
            <p>Yêu cầu tư vấn: <strong>{stats.pendingConsultations}</strong></p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StaffDashboard;
