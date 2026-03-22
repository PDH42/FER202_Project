import React, { useState, useMemo } from 'react';
import database from '../../../data/database.json';
import './Warranty.css';

const StaffWarranty = () => {
  const [statusFilter, setStatusFilter] = useState('all');

  const filtered = useMemo(() => {
    const requests = database.warrantyRequests || [];
    if (statusFilter === 'all') return requests;
    return requests.filter(r => r.status === statusFilter);
  }, [statusFilter]);

  return (
    <div className="staff-warranty">
      <h1>Yeu cau bao hanh</h1>
      <div className="filters">
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
          <option value="all">Tat ca</option>
          <option value="pending_inspection">Cho kiem tra</option>
          <option value="approved">Da duyet</option>
          <option value="rejected">Da tu choi</option>
        </select>
      </div>
      <div className="warranty-list">
        {filtered.length === 0 ? (
          <p className="empty-message">Khong co yeu cau</p>
        ) : (
          filtered.map(req => (
            <div key={req.id} className="warranty-card">
              <div className="card-header">
                <span className="request-code">{req.requestCode}</span>
                <span className={`badge status-${req.status}`}>{req.status}</span>
              </div>
              <p className="request-description">{req.description}</p>
              <small>Ngay: {new Date(req.createdAt).toLocaleDateString('vi-VN')}</small>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default StaffWarranty;
