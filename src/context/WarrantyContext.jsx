import React, { createContext, useContext, useState, useCallback } from 'react';
import database from '../data/database.json';

const WarrantyContext = createContext();

export const WarrantyProvider = ({ children }) => {
  const [warrantyRequests, setWarrantyRequests] = useState(() => {
    return database.warrantyRequests || [];
  });

  const [warrantyCases, setWarrantyCases] = useState(() => {
    return database.warrantyCases || [];
  });

  const getWarrantiesByUserId = useCallback((userId) => {
    return warrantyRequests
      .filter(w => w.userId === userId)
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }, [warrantyRequests]);

  const getWarrantyById = useCallback((id) => {
    return warrantyRequests.find(w => w.id === id);
  }, [warrantyRequests]);

  const getWarrantiesByStatus = useCallback((status) => {
    return warrantyRequests
      .filter(w => w.status === status)
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }, [warrantyRequests]);

  const createWarrantyRequest = useCallback((userId, warrantyData) => {
    const newId = Math.max(...warrantyRequests.map(w => w.id), 0) + 1;
    const dateStr = new Date().toISOString().slice(0, 10).replace(/-/g, '');
    const requestCode = `WARR-${dateStr}-${String(newId).padStart(5, '0')}`;
    const newWarranty = {
      id: newId,
      requestCode,
      userId,
      orderId: warrantyData.orderId || null,
      productId: warrantyData.productId,
      variantId: warrantyData.variantId || null,
      issueType: warrantyData.issueType,
      serialNumber: warrantyData.serialNumber || '',
      invoiceNumber: warrantyData.invoiceNumber || '',
      description: warrantyData.description,
      status: 'pending',
      assignedStaffId: null,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    setWarrantyRequests(prev => [...prev, newWarranty]);
    return newWarranty;
  }, [warrantyRequests]);

  const updateWarrantyStatus = useCallback((warrantyId, status) => {
    setWarrantyRequests(prev => prev.map(w =>
      w.id === warrantyId ? { ...w, status, updatedAt: new Date().toISOString() } : w
    ));
  }, []);

  const addWarrantyNote = useCallback((warrantyId, staffId, note) => {
    const newId = Math.max(...warrantyCases.map(c => c.id), 0) + 1;
    const newCase = {
      id: newId,
      warrantyRequestId: warrantyId,
      staffId,
      note,
      status: 'note',
      createdAt: new Date().toISOString()
    };
    setWarrantyCases(prev => [...prev, newCase]);
    return newCase;
  }, [warrantyCases]);

  const getCasesByWarrantyId = useCallback((warrantyId) => {
    return warrantyCases
      .filter(c => c.warrantyRequestId === warrantyId)
      .sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
  }, [warrantyCases]);

  const getWarrantyStats = useCallback(() => {
    return {
      total: warrantyRequests.length,
      pending: warrantyRequests.filter(w => w.status === 'pending').length,
      inProgress: warrantyRequests.filter(w => w.status === 'in_progress' || w.status === 'pending_inspection').length,
      approved: warrantyRequests.filter(w => w.status === 'approved').length,
      rejected: warrantyRequests.filter(w => w.status === 'rejected').length,
      completed: warrantyRequests.filter(w => w.status === 'completed').length
    };
  }, [warrantyRequests]);

  return (
    <WarrantyContext.Provider value={{
      warrantyRequests,
      warrantyCases,
      getWarrantiesByUserId,
      getWarrantyById,
      getWarrantiesByStatus,
      createWarrantyRequest,
      updateWarrantyStatus,
      addWarrantyNote,
      getCasesByWarrantyId,
      getWarrantyStats
    }}>
      {children}
    </WarrantyContext.Provider>
  );
};

export const useWarranty = () => {
  const context = useContext(WarrantyContext);
  if (!context) {
    throw new Error('useWarranty must be used within WarrantyProvider');
  }
  return context;
};
