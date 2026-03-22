import React, { useState, useMemo } from 'react';
import database from '../../../data/database.json';
import './Support.css';

const StaffSupport = () => {
  const [statusFilter, setStatusFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredTickets = useMemo(() => {
    const tickets = database.supportTickets || [];
    let result = tickets;
    if (statusFilter !== 'all') {
      result = result.filter(t => t.status === statusFilter);
    }
    if (searchQuery) {
      result = result.filter(t =>
        t.ticketCode?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        t.subject?.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    return result;
  }, [statusFilter, searchQuery]);

  const getCustomerName = (userId) => {
    const user = database.users.find(u => u.id === userId);
    return user?.fullName || 'Khach vang lai';
  };

  return (
    <div className="staff-support">
      <h1>Ho tro khach hang</h1>
      <div className="filters">
        <input
          type="text"
          placeholder="Tim kiem..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="search-input"
        />
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="status-filter"
        >
          <option value="all">Tat ca</option>
          <option value="open">Moi</option>
          <option value="in_progress">Dang xu ly</option>
          <option value="closed">Da dong</option>
        </select>
      </div>
      <div className="tickets-list">
        {filteredTickets.length === 0 ? (
          <p className="empty-message">Khong co yeu cau ho tro nao</p>
        ) : (
          filteredTickets.map(ticket => (
            <div key={ticket.id} className="ticket-card">
              <div className="ticket-header">
                <span className="ticket-code">{ticket.ticketCode}</span>
                <span className={`badge status-${ticket.status}`}>{ticket.status}</span>
              </div>
              <h3>{ticket.subject}</h3>
              <p className="ticket-description">{ticket.description}</p>
              <div className="ticket-footer">
                <span>Khach hang: {getCustomerName(ticket.userId)}</span>
                <span>{new Date(ticket.createdAt).toLocaleDateString('vi-VN')}</span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default StaffSupport;