import React, { useState, useMemo } from 'react';
import database from '../../../data/database.json';
import './Consultations.css';

const StaffConsultations = () => {
  const [statusFilter, setStatusFilter] = useState('all');

  const filtered = useMemo(() => {
    const consultations = database.consultationRequests || [];
    if (statusFilter === 'all') return consultations;
    return consultations.filter(c => c.status === statusFilter);
  }, [statusFilter]);

  return (
    <div className="staff-consultations">
      <h1>Yeu cau tu van</h1>
      <div className="filters">
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
          <option value="all">Tat ca</option>
          <option value="pending">Cho xu ly</option>
          <option value="responded">Da phan hoi</option>
        </select>
      </div>
      <div className="consultations-list">
        {filtered.length === 0 ? <p>Khong co yeu cau nao</p> :
          filtered.map(item => (
            <div key={item.id} className="consultation-card">
              <div className="card-header">
                <span>{item.guestName || 'Khach hang ID: ' + item.userId}</span>
                <span>{item.status}</span>
              </div>
              <p>{item.message}</p>
            </div>
          ))
        }
      </div>
    </div>
  );
};

export default StaffConsultations;
