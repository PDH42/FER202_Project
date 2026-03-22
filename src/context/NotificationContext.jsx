import React, { createContext, useContext, useState, useCallback } from 'react';
import database from '../data/database.json';

const NotificationContext = createContext();

export const NotificationProvider = ({ children }) => {
  const [notifications, setNotifications] = useState(() => {
    // Transform database notifications to use isRead
    return (database.notifications || []).map(n => ({
      ...n,
      isRead: n.status === 'read'
    }));
  });

  const getNotificationsByUserId = useCallback((userId) => {
    return notifications
      .filter(n => n.userId === userId)
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }, [notifications]);

  const getUnreadCount = useCallback((userId) => {
    return notifications.filter(n => n.userId === userId && !n.isRead).length;
  }, [notifications]);

  const markAsRead = useCallback((id) => {
    setNotifications(prev => prev.map(n =>
      n.id === id ? { ...n, isRead: true } : n
    ));
  }, []);

  const markAllAsRead = useCallback((userId) => {
    setNotifications(prev => prev.map(n =>
      n.userId === userId ? { ...n, isRead: true } : n
    ));
  }, []);

  const deleteNotification = useCallback((id) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  }, []);

  const addNotification = useCallback((userId, notificationData) => {
    const newId = Math.max(...notifications.map(n => n.id), 0) + 1;
    const newNotification = {
      id: newId,
      userId,
      type: notificationData.type || 'order',
      title: notificationData.title,
      message: notificationData.message,
      isRead: false,
      createdAt: new Date().toISOString()
    };
    setNotifications(prev => [newNotification, ...prev]);
    return newNotification;
  }, [notifications]);

  return (
    <NotificationContext.Provider value={{
      notifications,
      getNotificationsByUserId,
      getUnreadCount,
      markAsRead,
      markAllAsRead,
      deleteNotification,
      addNotification
    }}>
      {children}
    </NotificationContext.Provider>
  );
};

export const useNotification = () => {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error('useNotification must be used within NotificationProvider');
  }
  return context;
};
