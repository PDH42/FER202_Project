import './StatusBadge.css';

const STATUS_CONFIG = {
  order: {
    pending:   { label: 'Chờ xác nhận', dot: '#f59e0b', bg: 'rgba(245,158,11,0.1)' },
    confirmed: { label: 'Đã xác nhận',   dot: '#3b82f6', bg: 'rgba(59,130,246,0.1)' },
    processing:{ label: 'Đang xử lý',    dot: '#6366f1', bg: 'rgba(99,102,241,0.1)' },
    shipped:   { label: 'Đang giao',     dot: '#a855f7', bg: 'rgba(168,85,247,0.1)' },
    delivered: { label: 'Đã giao',       dot: '#10b981', bg: 'rgba(16,185,129,0.1)' },
    cancelled: { label: 'Đã hủy',        dot: '#ef4444', bg: 'rgba(239,68,68,0.1)' },
  },
  payment: {
    pending:  { label: 'Chờ thanh toán',   dot: '#f59e0b', bg: 'rgba(245,158,11,0.1)' },
    paid:     { label: 'Đã thanh toán',    dot: '#10b981', bg: 'rgba(16,185,129,0.1)' },
    failed:   { label: 'Thanh toán thất bại', dot: '#ef4444', bg: 'rgba(239,68,68,0.1)' },
    refunded: { label: 'Đã hoàn tiền',     dot: '#64748b', bg: 'rgba(100,116,139,0.1)' },
  },
  product: {
    active:     { label: 'Đang bán', dot: '#10b981', bg: 'rgba(16,185,129,0.1)' },
    inactive:   { label: 'Ngừng bán', dot: '#64748b', bg: 'rgba(100,116,139,0.1)' },
    out_of_stock:{ label: 'Hết hàng', dot: '#ef4444', bg: 'rgba(239,68,68,0.1)' },
    low_stock:  { label: 'Sắp hết',   dot: '#f59e0b', bg: 'rgba(245,158,11,0.1)' },
  },
  warranty: {
    pending:   { label: 'Chờ duyệt',   dot: '#f59e0b', bg: 'rgba(245,158,11,0.1)' },
    approved:  { label: 'Đã duyệt',    dot: '#10b981', bg: 'rgba(16,185,129,0.1)' },
    rejected:  { label: 'Từ chối',     dot: '#ef4444', bg: 'rgba(239,68,68,0.1)' },
    completed: { label: 'Hoàn thành',  dot: '#3b82f6', bg: 'rgba(59,130,246,0.1)' },
  },
  return: {
    pending:   { label: 'Chờ duyệt',   dot: '#f59e0b', bg: 'rgba(245,158,11,0.1)' },
    approved:  { label: 'Đã duyệt',    dot: '#10b981', bg: 'rgba(16,185,129,0.1)' },
    rejected:  { label: 'Từ chối',     dot: '#ef4444', bg: 'rgba(239,68,68,0.1)' },
    received:  { label: 'Đã nhận hàng', dot: '#3b82f6', bg: 'rgba(59,130,246,0.1)' },
    refunded:  { label: 'Đã hoàn tiền', dot: '#10b981', bg: 'rgba(16,185,129,0.1)' },
  },
  ticket: {
    open:        { label: 'Mở',              dot: '#f59e0b', bg: 'rgba(245,158,11,0.1)' },
    in_progress: { label: 'Đang xử lý',       dot: '#3b82f6', bg: 'rgba(59,130,246,0.1)' },
    resolved:    { label: 'Đã giải quyết',    dot: '#10b981', bg: 'rgba(16,185,129,0.1)' },
    closed:      { label: 'Đã đóng',          dot: '#64748b', bg: 'rgba(100,116,139,0.1)' },
  },
  custom: {},
};

const SIZE_CLASS = {
  sm: 'badge-sm',
  md: 'badge-md',
  lg: 'badge-lg',
};

export default function StatusBadge({
  status,
  type = 'custom',
  size = 'md',
}) {
  const configMap = STATUS_CONFIG[type] || STATUS_CONFIG.custom;
  const config = configMap[status] || { label: status, dot: '#64748b', bg: 'rgba(100,116,139,0.1)' };

  return (
    <span
      className={`status-badge ${SIZE_CLASS[size] || SIZE_CLASS.md}`}
      style={{
        '--badge-dot-color': config.dot,
        '--badge-bg-color': config.bg,
      }}
    >
      <span className="badge-dot" />
      <span className="badge-label">{config.label}</span>
    </span>
  );
}
