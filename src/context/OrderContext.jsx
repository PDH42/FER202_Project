import React, { createContext, useContext, useState, useCallback } from 'react';
import database from '../data/database.json';

const OrderContext = createContext();

export const OrderProvider = ({ children }) => {
  const [orders, setOrders] = useState(() => database.orders || []);
  const [orderItems, setOrderItems] = useState(() => database.orderItems || []);

  // Get order by id with items attached
  const getOrderById = useCallback((id) => {
    const order = orders.find(o => o.id === id);
    if (!order) return null;
    const items = orderItems.filter(oi => oi.orderId === id);
    return { ...order, items };
  }, [orders, orderItems]);

  // Get orders for a specific user, sorted by createdAt desc
  const getOrdersByUserId = useCallback((userId) => {
    return orders
      .filter(o => o.userId === userId)
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }, [orders]);

  // Get all orders (for admin/staff)
  const getAllOrders = useCallback(() => {
    return orders.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }, [orders]);

  // Get orders by status
  const getOrdersByStatus = useCallback((status) => {
    return orders
      .filter(o => o.orderStatus === status)
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }, [orders]);

  // Get orders by payment status
  const getOrdersByPaymentStatus = useCallback((status) => {
    return orders
      .filter(o => o.paymentStatus === status)
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }, [orders]);

  // Create order with orderItems, payment, and shippingLabel
  const createOrder = useCallback((orderData, itemsData, paymentData, shippingData) => {
    const now = new Date().toISOString();
    const newOrderId = Math.max(...orders.map(o => o.id), 0) + 1;
    const dateStr = now.slice(0, 10).replace(/-/g, '');
    const orderCode = `ORD-${dateStr}-${String(newOrderId).padStart(4, '0')}`;

    const newOrder = {
      id: newOrderId,
      orderCode,
      userId: orderData.userId,
      addressId: orderData.addressId,
      couponCode: orderData.couponCode || null,
      subTotal: orderData.subTotal,
      discount: orderData.discount || 0,
      shippingFee: orderData.shippingFee || 0,
      total: orderData.total,
      paymentMethod: orderData.paymentMethod,
      paymentStatus: paymentData?.status || 'pending',
      orderStatus: 'pending',
      shippingStatus: 'pending',
      status: 'pending',
      note: orderData.note || '',
      confirmedBy: null,
      cancelReason: null,
      createdAt: now,
      updatedAt: now
    };

    setOrders(prev => [...prev, newOrder]);
    database.orders.push(newOrder);

    // Create order items
    const newOrderItems = itemsData.map((item, idx) => {
      const newItemId = Math.max(...orderItems.map(oi => oi.id), 0) + 1 + idx;
      return {
        id: newItemId,
        orderId: newOrderId,
        productId: item.productId,
        variantId: item.variantId,
        sku: item.sku || '',
        productName: item.productName,
        variantName: item.variantName,
        quantity: item.quantity,
        unitPrice: item.unitPrice,
        lineTotal: item.unitPrice * item.quantity
      };
    });

    setOrderItems(prev => [...prev, ...newOrderItems]);
    database.orderItems.push(...newOrderItems);

    // Create payment record
    if (paymentData) {
      const paymentId = Math.max(...(database.payments || []).map(p => p.id), 0) + 1;
      const payment = {
        id: paymentId,
        orderId: newOrderId,
        amount: orderData.total,
        method: orderData.paymentMethod,
        status: paymentData.status || 'pending',
        transactionId: paymentData.transactionId || null,
        paidAt: paymentData.paidAt || null,
        createdAt: now
      };
      if (!database.payments) database.payments = [];
      database.payments.push(payment);
    }

    // Create shipping label
    if (shippingData) {
      const shippingId = Math.max(...(database.shippingLabels || []).map(s => s.id), 0) + 1;
      const shippingLabel = {
        id: shippingId,
        orderId: newOrderId,
        carrier: shippingData.carrier || 'standard',
        trackingNumber: shippingData.trackingNumber || null,
        estimatedDelivery: shippingData.estimatedDelivery || null,
        status: 'pending',
        shippedAt: null,
        deliveredAt: null,
        createdAt: now
      };
      if (!database.shippingLabels) database.shippingLabels = [];
      database.shippingLabels.push(shippingLabel);
    }

    return { ...newOrder, items: newOrderItems };
  }, [orders, orderItems]);

  // Update order status
  const updateOrderStatus = useCallback((id, orderStatus) => {
    setOrders(prev => prev.map(o =>
      o.id === id ? { ...o, orderStatus, status: orderStatus, updatedAt: new Date().toISOString() } : o
    ));
    const index = database.orders.findIndex(o => o.id === id);
    if (index !== -1) {
      database.orders[index].orderStatus = orderStatus;
      database.orders[index].status = orderStatus;
      database.orders[index].updatedAt = new Date().toISOString();
    }
  }, []);

  // Update payment status
  const updatePaymentStatus = useCallback((id, paymentStatus) => {
    setOrders(prev => prev.map(o =>
      o.id === id ? { ...o, paymentStatus, updatedAt: new Date().toISOString() } : o
    ));
    const index = database.orders.findIndex(o => o.id === id);
    if (index !== -1) {
      database.orders[index].paymentStatus = paymentStatus;
      database.orders[index].updatedAt = new Date().toISOString();
    }
    // Also update payments table
    if (database.payments) {
      const paymentIndex = database.payments.findIndex(p => p.orderId === id);
      if (paymentIndex !== -1) {
        database.payments[paymentIndex].status = paymentStatus;
        if (paymentStatus === 'paid') {
          database.payments[paymentIndex].paidAt = new Date().toISOString();
        }
      }
    }
  }, []);

  // Update shipping status
  const updateShippingStatus = useCallback((id, shippingStatus) => {
    setOrders(prev => prev.map(o =>
      o.id === id ? { ...o, shippingStatus, updatedAt: new Date().toISOString() } : o
    ));
    const index = database.orders.findIndex(o => o.id === id);
    if (index !== -1) {
      database.orders[index].shippingStatus = shippingStatus;
      database.orders[index].updatedAt = new Date().toISOString();
    }
    // Also update shippingLabels table
    if (database.shippingLabels) {
      const shippingIndex = database.shippingLabels.findIndex(s => s.orderId === id);
      if (shippingIndex !== -1) {
        database.shippingLabels[shippingIndex].status = shippingStatus;
        if (shippingStatus === 'shipped') {
          database.shippingLabels[shippingIndex].shippedAt = new Date().toISOString();
        } else if (shippingStatus === 'delivered') {
          database.shippingLabels[shippingIndex].deliveredAt = new Date().toISOString();
        }
      }
    }
  }, []);

  // Cancel order
  const cancelOrder = useCallback((id, reason) => {
    setOrders(prev => prev.map(o =>
      o.id === id ? {
        ...o,
        orderStatus: 'cancelled',
        status: 'cancelled',
        cancelReason: reason || 'Cancelled by user',
        updatedAt: new Date().toISOString()
      } : o
    ));
    const index = database.orders.findIndex(o => o.id === id);
    if (index !== -1) {
      database.orders[index].orderStatus = 'cancelled';
      database.orders[index].status = 'cancelled';
      database.orders[index].cancelReason = reason || 'Cancelled by user';
      database.orders[index].updatedAt = new Date().toISOString();
    }
  }, []);

  // Get order statistics
  const getOrderStats = useCallback(() => {
    return {
      total: orders.length,
      pending: orders.filter(o => o.orderStatus === 'pending').length,
      processing: orders.filter(o => o.orderStatus === 'processing').length,
      shipping: orders.filter(o => o.shippingStatus === 'shipping' || o.orderStatus === 'shipping').length,
      shipped: orders.filter(o => o.shippingStatus === 'shipped' || o.orderStatus === 'shipped').length,
      delivered: orders.filter(o => o.orderStatus === 'delivered').length,
      cancelled: orders.filter(o => o.orderStatus === 'cancelled').length,
      totalRevenue: orders.filter(o => o.paymentStatus === 'paid').reduce((sum, o) => sum + (o.total || 0), 0)
    };
  }, [orders]);

  // Get items for an order
  const getOrderItems = useCallback((orderId) => {
    return orderItems.filter(oi => oi.orderId === orderId);
  }, [orderItems]);

  // Confirm order (admin/staff)
  const confirmOrder = useCallback((orderId, staffId) => {
    updateOrderStatus(orderId, 'processing');
    setOrders(prev => prev.map(o =>
      o.id === orderId ? { ...o, confirmedBy: staffId } : o
    ));
    const index = database.orders.findIndex(o => o.id === orderId);
    if (index !== -1) {
      database.orders[index].confirmedBy = staffId;
    }
  }, [updateOrderStatus]);

  return (
    <OrderContext.Provider value={{
      orders,
      orderItems,
      getOrderById,
      getOrdersByUserId,
      getAllOrders,
      getOrdersByStatus,
      getOrdersByPaymentStatus,
      getOrderItems,
      createOrder,
      updateOrderStatus,
      updatePaymentStatus,
      updateShippingStatus,
      cancelOrder,
      confirmOrder,
      getOrderStats
    }}>
      {children}
    </OrderContext.Provider>
  );
};

export const useOrders = () => {
  const context = useContext(OrderContext);
  if (!context) {
    throw new Error('useOrders must be used within OrderProvider');
  }
  return context;
};
