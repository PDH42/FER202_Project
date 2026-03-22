// Order statuses
export const ORDER_STATUS = {
  PENDING: 'pending',
  CONFIRMED: 'confirmed',
  PROCESSING: 'processing',
  SHIPPED: 'shipped',
  DELIVERED: 'delivered',
  CANCELLED: 'cancelled'
};

export const ORDER_STATUS_LABELS = {
  [ORDER_STATUS.PENDING]: 'Chờ xác nhận',
  [ORDER_STATUS.CONFIRMED]: 'Đã xác nhận',
  [ORDER_STATUS.PROCESSING]: 'Đang xử lý',
  [ORDER_STATUS.SHIPPED]: 'Đang giao',
  [ORDER_STATUS.DELIVERED]: 'Đã giao',
  [ORDER_STATUS.CANCELLED]: 'Đã hủy'
};

// Payment statuses
export const PAYMENT_STATUS = {
  PENDING: 'pending',
  PAID: 'paid',
  FAILED: 'failed',
  REFUNDED: 'refunded'
};

export const PAYMENT_STATUS_LABELS = {
  [PAYMENT_STATUS.PENDING]: 'Chờ thanh toán',
  [PAYMENT_STATUS.PAID]: 'Đã thanh toán',
  [PAYMENT_STATUS.FAILED]: 'Thanh toán thất bại',
  [PAYMENT_STATUS.REFUNDED]: 'Đã hoàn tiền'
};

// Shipping statuses
export const SHIPPING_STATUS = {
  PENDING: 'pending',
  PICKED_UP: 'picked_up',
  IN_TRANSIT: 'in_transit',
  OUT_FOR_DELIVERY: 'out_for_delivery',
  DELIVERED: 'delivered',
  FAILED: 'failed'
};

// Product statuses
export const PRODUCT_STATUS = {
  ACTIVE: 'active',
  INACTIVE: 'inactive'
};

// User roles
export const USER_ROLES = {
  ADMIN: 1,
  STAFF: 2,
  CUSTOMER: 3
};

// Ticket priorities
export const TICKET_PRIORITY = {
  LOW: 'low',
  MEDIUM: 'medium',
  HIGH: 'high'
};

// Ticket categories
export const TICKET_CATEGORY = {
  ORDER: 'order',
  PRODUCT: 'product',
  TECHNICAL: 'technical',
  BILLING: 'billing',
  OTHER: 'other'
};

// Coupon types
export const COUPON_TYPE = {
  PERCENTAGE: 'percentage',
  FIXED: 'fixed'
};

// Warranty statuses
export const WARRANTY_STATUS = {
  PENDING: 'pending',
  PENDING_INSPECTION: 'pending_inspection',
  IN_PROGRESS: 'in_progress',
  APPROVED: 'approved',
  REJECTED: 'rejected',
  COMPLETED: 'completed'
};

// Warranty issue types
export const WARRANTY_ISSUE_TYPE = {
  HARDWARE: 'hardware_issue',
  BATTERY: 'battery_issue',
  SCREEN: 'screen_issue',
  KEYBOARD: 'keyboard_issue',
  SOFTWARE: 'software_issue',
  OTHER: 'other'
};

// Quotation statuses
export const QUOTATION_STATUS = {
  PENDING: 'pending',
  SENT: 'sent',
  APPROVED: 'approved',
  REJECTED: 'rejected',
  EXPIRED: 'expired'
};
