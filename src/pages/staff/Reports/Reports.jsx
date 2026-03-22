import React from 'react';
import database from '../../../data/database.json';
import './Reports.css';

const StaffReports = () => {
  const orders = database.orders || [];
  const products = database.products || [];
  const totalRevenue = orders.filter(o => o.paymentStatus === 'paid').reduce((sum, o) => sum + (o.total || 0), 0);

  return (
    <div className="staff-reports">
      <h1>Bao cao thong ke</h1>
      <div className="report-cards">
        <div className="report-card">
          <h3>Tong don hang</h3>
          <p className="report-value">{orders.length}</p>
        </div>
        <div className="report-card">
          <h3>Tong doanh thu</h3>
          <p className="report-value">
            {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND', maximumFractionDigits: 0 }).format(totalRevenue)}
          </p>
        </div>
        <div className="report-card">
          <h3>Tong san pham</h3>
          <p className="report-value">{products.length}</p>
        </div>
      </div>
    </div>
  );
};

export default StaffReports;
