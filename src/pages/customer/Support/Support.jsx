import React, { useState, useEffect, useRef } from 'react';
import { useAuth } from '../../../context/AuthContext';
import { useSupport } from '../../../context/SupportContext';
import { useToast } from '../../../context/ToastContext';
import './Support.css';

const TICKET_CATEGORIES = {
  order: { label: 'Đơn hàng', icon: 'M20 7H4a2 2 0 00-2 2v10a2 2 0 002 2h16a2 2 0 002-2V9a2 2 0 00-2-2z M16 7V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2' },
  product: { label: 'Sản phẩm', icon: 'M20 7H4a2 2 0 00-2 2v10a2 2 0 002 2h16a2 2 0 002-2V9a2 2 0 00-2-2z' },
  technical: { label: 'Kỹ thuật', icon: 'M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z' },
  billing: { label: 'Thanh toán', icon: 'M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z' },
  other: { label: 'Khác', icon: 'M8 12h.01M12 12h.01M16 12h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z' }
};

const TICKET_STATUSES = {
  open: { label: 'Mới', className: 'open' },
  in_progress: { label: 'Đang xử lý', className: 'in-progress' },
  resolved: { label: 'Đã giải quyết', className: 'resolved' },
  closed: { label: 'Đã đóng', className: 'closed' }
};

const TICKET_PRIORITIES = {
  low: { label: 'Thấp', className: 'priority-low' },
  medium: { label: 'Trung bình', className: 'priority-medium' },
  high: { label: 'Cao', className: 'priority-high' }
};

const Support = () => {
  const { user } = useAuth();
  const { getTicketsByUserId, createTicket, getMessagesByTicketId, addMessage, updateTicketStatus } = useSupport();
  const { success, error } = useToast();

  const [activeTab, setActiveTab] = useState('all');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [messages, setMessages] = useState([]);
  const [replyText, setReplyText] = useState('');
  const [formData, setFormData] = useState({
    category: '',
    subject: '',
    description: '',
    priority: 'medium',
    orderId: ''
  });
  const messagesEndRef = useRef(null);

  const allTickets = getTicketsByUserId(user?.id);

  const filteredTickets = activeTab === 'all'
    ? allTickets
    : activeTab === 'open'
    ? allTickets.filter(t => t.status === 'open')
    : activeTab === 'in_progress'
    ? allTickets.filter(t => t.status === 'in_progress')
    : activeTab === 'resolved'
    ? allTickets.filter(t => t.status === 'resolved' || t.status === 'closed')
    : allTickets;

  const tabCounts = {
    all: allTickets.length,
    open: allTickets.filter(t => t.status === 'open').length,
    in_progress: allTickets.filter(t => t.status === 'in_progress').length,
    resolved: allTickets.filter(t => t.status === 'resolved' || t.status === 'closed').length
  };

  useEffect(() => {
    if (selectedTicket) {
      const msgs = getMessagesByTicketId(selectedTicket.id);
      setMessages(msgs);
      setTimeout(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }
  }, [selectedTicket, allTickets, getMessagesByTicketId]);

  const resetForm = () => {
    setFormData({
      category: '',
      subject: '',
      description: '',
      priority: 'medium',
      orderId: ''
    });
  };

  const handleOpenCreate = () => {
    resetForm();
    setShowCreateModal(true);
  };

  const handleCloseCreate = () => {
    setShowCreateModal(false);
    resetForm();
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.category || !formData.subject || !formData.description) {
      error('Vui lòng điền đầy đủ thông tin');
      return;
    }

    createTicket(user.id, {
      ...formData,
      orderId: formData.orderId ? parseInt(formData.orderId) : null
    });
    success('Ticket hỗ trợ đã được gửi thành công');
    handleCloseCreate();
  };

  const handleViewTicket = (ticket) => {
    setSelectedTicket(ticket);
  };

  const handleCloseDetail = () => {
    setSelectedTicket(null);
    setReplyText('');
  };

  const handleSendReply = (e) => {
    e.preventDefault();
    if (!replyText.trim()) return;

    addMessage(selectedTicket.id, user.id, 'customer', replyText.trim());
    const updated = getMessagesByTicketId(selectedTicket.id);
    setMessages([...updated]);
    setReplyText('');
    success('Tin nhắn đã được gửi');
  };

  const handleCloseTicket = () => {
    updateTicketStatus(selectedTicket.id, 'closed');
    setSelectedTicket(prev => ({ ...prev, status: 'closed' }));
    success('Ticket đã được đóng');
  };

  const formatDate = (dateStr) => {
    return new Intl.DateTimeFormat('vi-VN', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(new Date(dateStr));
  };

  const formatTimeAgo = (dateStr) => {
    const now = new Date();
    const date = new Date(dateStr);
    const seconds = Math.floor((now - date) / 1000);
    if (seconds < 60) return 'Vừa xong';
    if (seconds < 3600) return `${Math.floor(seconds / 60)} phút trước`;
    if (seconds < 86400) return `${Math.floor(seconds / 3600)} giờ trước`;
    if (seconds < 604800) return `${Math.floor(seconds / 86400)} ngày trước`;
    return formatDate(dateStr);
  };

  return (
    <div className="support-page">
      <div className="page-header">
        <div className="header-content">
          <h1>Hỗ trợ khách hàng</h1>
          <p>Gửi yêu cầu hỗ trợ và theo dõi trạng thái xử lý</p>
        </div>
        <button className="new-ticket-btn" onClick={handleOpenCreate}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          Tạo ticket mới
        </button>
      </div>

      {/* Tabs */}
      <div className="support-tabs">
        {[
          { key: 'all', label: 'Tất cả' },
          { key: 'open', label: 'Đang mở' },
          { key: 'in_progress', label: 'Đang xử lý' },
          { key: 'resolved', label: 'Đã giải quyết' }
        ].map(tab => (
          <button
            key={tab.key}
            className={`tab-btn ${activeTab === tab.key ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.key)}
          >
            {tab.label}
            {tabCounts[tab.key] > 0 && (
              <span className="tab-count">{tabCounts[tab.key]}</span>
            )}
          </button>
        ))}
      </div>

      {filteredTickets.length === 0 ? (
        <div className="empty-tickets">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
          </svg>
          <h3>Không có ticket nào</h3>
          <p>
            {activeTab === 'all'
              ? 'Bạn chưa có yêu cầu hỗ trợ nào'
              : 'Không có ticket trong danh mục này'}
          </p>
          <button className="create-first-btn" onClick={handleOpenCreate}>
            Tạo ticket hỗ trợ
          </button>
        </div>
      ) : (
        <div className="tickets-list">
          {filteredTickets.map(ticket => {
            const statusInfo = TICKET_STATUSES[ticket.status] || { label: ticket.status, className: '' };
            const priorityInfo = TICKET_PRIORITIES[ticket.priority] || { label: ticket.priority, className: '' };
            const categoryInfo = TICKET_CATEGORIES[ticket.category] || { label: ticket.category };
            const msgs = getMessagesByTicketId(ticket.id);
            const lastMsg = msgs[msgs.length - 1];

            return (
              <div
                key={ticket.id}
                className="ticket-card"
                onClick={() => handleViewTicket(ticket)}
              >
                <div className="ticket-header">
                  <div className="ticket-info">
                    <span className="ticket-code">{ticket.ticketCode}</span>
                    <span className={`ticket-status ${statusInfo.className}`}>
                      {statusInfo.label}
                    </span>
                  </div>
                  <span className={`ticket-priority ${priorityInfo.className}`}>
                    {priorityInfo.label}
                  </span>
                </div>

                <div className="ticket-content">
                  <h3 className="ticket-subject">{ticket.subject}</h3>
                  <div className="ticket-meta">
                    <span className="ticket-category-badge">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d={categoryInfo.icon} />
                      </svg>
                      {categoryInfo.label}
                    </span>
                    {ticket.orderId && (
                      <span className="ticket-order-link">Đơn hàng #{ticket.orderId}</span>
                    )}
                  </div>
                  {lastMsg && (
                    <p className="ticket-preview">
                      {lastMsg.senderRole === 'customer' ? 'Bạn: ' : 'NV: '}
                      {lastMsg.message.length > 100
                        ? lastMsg.message.substring(0, 100) + '...'
                        : lastMsg.message}
                    </p>
                  )}
                </div>

                <div className="ticket-footer">
                  <span className="ticket-date">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="10"/>
                      <polyline points="12 6 12 12 16 14"/>
                    </svg>
                    {formatTimeAgo(ticket.updatedAt)}
                  </span>
                  <span className="ticket-replies">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
                    </svg>
                    {msgs.length} tin nhắn
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Create Ticket Modal */}
      {showCreateModal && (
        <div className="modal-overlay" onClick={handleCloseCreate}>
          <div className="modal-content create-ticket-modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Tạo ticket hỗ trợ</h2>
              <button className="close-btn" onClick={handleCloseCreate}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>

            <form onSubmit={handleSubmit} className="support-form">
              <div className="form-group">
                <label>Danh mục <span className="required">*</span></label>
                <div className="category-grid">
                  {Object.entries(TICKET_CATEGORIES).map(([key, val]) => (
                    <label
                      key={key}
                      className={`category-option ${formData.category === key ? 'selected' : ''}`}
                    >
                      <input
                        type="radio"
                        name="category"
                        value={key}
                        checked={formData.category === key}
                        onChange={e => setFormData({...formData, category: e.target.value})}
                      />
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d={val.icon} />
                      </svg>
                      <span>{val.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="subject">Tiêu đề <span className="required">*</span></label>
                <input
                  type="text"
                  id="subject"
                  value={formData.subject}
                  onChange={e => setFormData({...formData, subject: e.target.value})}
                  placeholder="Mô tả ngắn gọn vấn đề của bạn"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="description">Nội dung chi tiết <span className="required">*</span></label>
                <textarea
                  id="description"
                  value={formData.description}
                  onChange={e => setFormData({...formData, description: e.target.value})}
                  placeholder="Mô tả chi tiết vấn đề của bạn..."
                  rows="5"
                  required
                ></textarea>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="priority">Mức độ ưu tiên</label>
                  <select
                    id="priority"
                    value={formData.priority}
                    onChange={e => setFormData({...formData, priority: e.target.value})}
                  >
                    <option value="low">Thấp</option>
                    <option value="medium">Trung bình</option>
                    <option value="high">Cao</option>
                  </select>
                </div>
                <div className="form-group">
                  <label htmlFor="orderId">Mã đơn hàng (nếu có)</label>
                  <input
                    type="text"
                    id="orderId"
                    value={formData.orderId}
                    onChange={e => setFormData({...formData, orderId: e.target.value})}
                    placeholder="VD: 1, 2, 3"
                  />
                </div>
              </div>

              <div className="form-actions">
                <button type="button" className="cancel-btn" onClick={handleCloseCreate}>
                  Hủy
                </button>
                <button type="submit" className="submit-btn">
                  Gửi ticket
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Ticket Detail Modal */}
      {selectedTicket && (
        <div className="modal-overlay" onClick={handleCloseDetail}>
          <div className="modal-content ticket-detail-modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <div className="detail-header-left">
                <h2>{selectedTicket.ticketCode}</h2>
                <div className="detail-badges">
                  <span className={`ticket-status ${(TICKET_STATUSES[selectedTicket.status] || {}).className}`}>
                    {(TICKET_STATUSES[selectedTicket.status] || {}).label}
                  </span>
                  <span className={`ticket-priority ${(TICKET_PRIORITIES[selectedTicket.priority] || {}).className}`}>
                    {(TICKET_PRIORITIES[selectedTicket.priority] || {}).label}
                  </span>
                  <span className="detail-category">
                    {(TICKET_CATEGORIES[selectedTicket.category] || {}).label}
                  </span>
                </div>
              </div>
              <button className="close-btn" onClick={handleCloseDetail}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>

            <div className="detail-subject-header">
              <h3>{selectedTicket.subject}</h3>
              <span className="detail-date">Tạo: {formatDate(selectedTicket.createdAt)}</span>
            </div>

            {/* Status Timeline */}
            <div className="ticket-status-timeline">
              {[
                { status: 'open', label: 'Mới', icon: 'M12 5v14M5 12h14' },
                { status: 'in_progress', label: 'Đang xử lý', icon: 'M12 2v4m0 12v4M4.93 4.93l2.83 2.83m8.48 8.48l2.83 2.83M2 12h4m12 0h4M4.93 19.07l2.83-2.83m8.48-8.48l2.83-2.83' },
                { status: 'resolved', label: 'Đã giải quyết', icon: 'M22 11.08V12a10 10 0 11-5.93-9.14M22 4L12 14.01l-3-3' }
              ].map((step, idx) => {
                const statusOrder = ['open', 'in_progress', 'resolved', 'closed'];
                const currentIdx = statusOrder.indexOf(selectedTicket.status);
                const stepIdx = statusOrder.indexOf(step.status);
                const isActive = stepIdx <= currentIdx;
                const isCurrent = stepIdx === currentIdx;

                return (
                  <div key={step.status} className={`timeline-step ${isActive ? 'active' : ''} ${isCurrent ? 'current' : ''}`}>
                    <div className="timeline-step-icon">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d={step.icon} />
                      </svg>
                    </div>
                    <span className="timeline-step-label">{step.label}</span>
                  </div>
                );
              })}
            </div>

            {/* Messages */}
            <div className="ticket-messages">
              {messages.map((msg, idx) => {
                const isCustomer = msg.senderRole === 'customer';
                const senderName = isCustomer ? 'Bạn' : 'Nhân viên hỗ trợ';

                return (
                  <div key={msg.id} className={`message ${isCustomer ? 'message-customer' : 'message-staff'}`}>
                    <div className="message-avatar">
                      {isCustomer ? (
                        <div className="avatar customer-avatar">
                          {user?.fullName?.charAt(0) || 'U'}
                        </div>
                      ) : (
                        <div className="avatar staff-avatar">
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/>
                            <circle cx="12" cy="7" r="4"/>
                          </svg>
                        </div>
                      )}
                    </div>
                    <div className="message-body">
                      <div className="message-header">
                        <span className="message-sender">{senderName}</span>
                        <span className="message-time">{formatTimeAgo(msg.createdAt)}</span>
                      </div>
                      <div className="message-content">
                        {msg.message}
                      </div>
                    </div>
                  </div>
                );
              })}
              <div ref={messagesEndRef} />
            </div>

            {/* Reply Form */}
            {selectedTicket.status !== 'closed' && (
              <form className="reply-form" onSubmit={handleSendReply}>
                <input
                  type="text"
                  value={replyText}
                  onChange={e => setReplyText(e.target.value)}
                  placeholder="Nhập tin nhắn trả lời..."
                  className="reply-input"
                />
                <button type="submit" className="reply-btn" disabled={!replyText.trim()}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="22" y1="2" x2="11" y2="13"/>
                    <polygon points="22 2 15 22 11 13 2 9 22 2"/>
                  </svg>
                </button>
              </form>
            )}

            <div className="detail-actions">
              {(selectedTicket.status === 'open' || selectedTicket.status === 'in_progress' || selectedTicket.status === 'resolved') && (
                <button className="close-ticket-btn" onClick={handleCloseTicket}>
                  Đóng ticket
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Support;
