import React, { createContext, useContext, useState, useCallback } from 'react';
import database from '../data/database.json';

const QuotationContext = createContext();

export const QuotationProvider = ({ children }) => {
  const [quotations, setQuotations] = useState(() => {
    return database.quotations || [];
  });

  const getQuotationsByCustomerId = useCallback((customerId) => {
    return quotations
      .filter(q => q.customerId === customerId)
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }, [quotations]);

  const getQuotationById = useCallback((id) => {
    return quotations.find(q => q.id === id);
  }, [quotations]);

  const createQuotationRequest = useCallback((customerId, quotationData) => {
    const newId = Math.max(...quotations.map(q => q.id), 0) + 1;
    const dateStr = new Date().toISOString().slice(0, 10).replace(/-/g, '');
    const quotationCode = `QT-${dateStr}-${String(newId).padStart(4, '0')}`;
    const newQuotation = {
      id: newId,
      quotationCode,
      customerId,
      staffId: null,
      status: 'pending',
      items: quotationData.items || [{
        productId: quotationData.productId,
        variantId: quotationData.variantId || null,
        quantity: quotationData.quantity || 1,
        unitPrice: quotationData.unitPrice || 0,
        discount: quotationData.discount || 0
      }],
      total: quotationData.total || 0,
      note: quotationData.note || '',
      configuration: quotationData.configuration || '',
      validUntil: quotationData.validUntil || null,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    setQuotations(prev => [...prev, newQuotation]);
    return newQuotation;
  }, [quotations]);

  const updateQuotationStatus = useCallback((quotationId, status, staffId) => {
    setQuotations(prev => prev.map(q =>
      q.id === quotationId ? {
        ...q,
        status,
        staffId: staffId || q.staffId,
        updatedAt: new Date().toISOString()
      } : q
    ));
  }, []);

  const getQuotationsByStatus = useCallback((status) => {
    return quotations
      .filter(q => q.status === status)
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }, [quotations]);

  const getQuotationStats = useCallback(() => {
    return {
      total: quotations.length,
      pending: quotations.filter(q => q.status === 'pending' || q.status === 'sent').length,
      accepted: quotations.filter(q => q.status === 'accepted').length,
      rejected: quotations.filter(q => q.status === 'rejected').length,
      expired: quotations.filter(q => q.status === 'expired').length
    };
  }, [quotations]);

  return (
    <QuotationContext.Provider value={{
      quotations,
      getQuotationsByCustomerId,
      getQuotationById,
      createQuotationRequest,
      updateQuotationStatus,
      getQuotationsByStatus,
      getQuotationStats
    }}>
      {children}
    </QuotationContext.Provider>
  );
};

export const useQuotation = () => {
  const context = useContext(QuotationContext);
  if (!context) {
    throw new Error('useQuotation must be used within QuotationProvider');
  }
  return context;
};
