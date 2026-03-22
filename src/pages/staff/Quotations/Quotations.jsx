import React, { useState, useMemo } from 'react';
import database from '../../../data/database.json';
import './Quotations.css';

const StaffQuotations = () => {
  const [statusFilter, setStatusFilter] = useState('all');

  const getCustomerName = (customerId) => {
    const users = database.users || [];
    const user = users.find(u => u.id === customerId);
    return user?.fullName || 'N/A';
  };

  const filteredQuotations = useMemo(() => {
    const quotations = database.quotations || [];
    if (statusFilter === 'all') return quotations;
    return quotations.filter(q => q.status === statusFilter);
  }, [statusFilter]);

  const formatPrice = (price) => {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND', maximumFractionDigits: 0 }).format(price);
  };

  return (
    <div className='staff-quotations'>
      <h1>Bao gia</h1>
      <div className='filters'>
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
          <option value='all'>Tat ca</option>
          <option value='sent'>Da gui</option>
          <option value='accepted'>Da chap nhan</option>
        </select>
      </div>
      <div className='quotations-table'>
        <table>
          <thead><tr><th>Ma</th><th>Khach hang</th><th>Tong tien</th><th>Trang thai</th><th>Ngay</th></tr></thead>
          <tbody>
            {filteredQuotations.length === 0 ? <tr><td colSpan='5'>Khong co</td></tr> :
              filteredQuotations.map(q => <tr key={q.id}><td>{q.quotationCode}</td><td>{getCustomerName(q.customerId)}</td><td>{formatPrice(q.total)}</td><td>{q.status}</td><td>{new Date(q.createdAt).toLocaleDateString('vi-VN')}</td></tr>)
            }
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default StaffQuotations;