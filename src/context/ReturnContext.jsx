import React, { createContext, useContext, useState, useCallback } from 'react';
import database from '../data/database.json';

const ReturnContext = createContext();

export const ReturnProvider = ({ children }) => {
  const [returnRequests, setReturnRequests] = useState(() => database.returnRequests || []);

  const getAllReturnRequests = useCallback(() => {
    return [...returnRequests].sort((a, b) => new Date(b.requestedAt) - new Date(a.requestedAt));
  }, [returnRequests]);

  const getReturnRequestById = useCallback((id) => {
    return returnRequests.find(r => r.id === id);
  }, [returnRequests]);

  const getReturnRequestsByStatus = useCallback((status) => {
    return returnRequests.filter(r => r.status === status)
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }, [returnRequests]);

  const getReturnRequestsByUserId = useCallback((userId) => {
    return returnRequests.filter(r => r.userId === userId)
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }, [returnRequests]);

  const updateReturnStatus = useCallback((id, status) => {
    const updated = {
      status,
      updatedAt: new Date().toISOString(),
      ...(status === 'approved' || status === 'rejected' ? { reviewedAt: new Date().toISOString() } : {})
    };
    setReturnRequests(prev => prev.map(r =>
      r.id === id ? { ...r, ...updated } : r
    ));
    const index = database.returnRequests.findIndex(r => r.id === id);
    if (index !== -1) {
      database.returnRequests[index] = { ...database.returnRequests[index], ...updated };
    }
  }, []);

  const getReturnStats = useCallback(() => {
    return {
      total: returnRequests.length,
      pending: returnRequests.filter(r => r.status === 'pending').length,
      approved: returnRequests.filter(r => r.status === 'approved').length,
      rejected: returnRequests.filter(r => r.status === 'rejected').length,
      completed: returnRequests.filter(r => r.status === 'completed').length
    };
  }, [returnRequests]);

  const createReturnRequest = useCallback((userId, orderId, reason, description, items) => {
    const newRequest = {
      id: Date.now(),
      orderId,
      userId,
      reason,
      description,
      items: items || [],
      status: 'pending',
      requestedAt: new Date().toISOString(),
      reviewedBy: null,
      reviewedAt: null
    };
    setReturnRequests(prev => [newRequest, ...prev]);
    database.returnRequests.push(newRequest);
    return newRequest;
  }, []);

  return (
    <ReturnContext.Provider value={{
      returnRequests,
      getAllReturnRequests,
      getReturnRequestById,
      getReturnRequestsByStatus,
      getReturnRequestsByUserId,
      updateReturnStatus,
      getReturnStats,
      createReturnRequest
    }}>
      {children}
    </ReturnContext.Provider>
  );
};

export const useReturn = () => {
  const context = useContext(ReturnContext);
  if (!context) {
    throw new Error('useReturn must be used within ReturnProvider');
  }
  return context;
};
