import React, { createContext, useContext, useState, useCallback } from 'react';
import database from '../data/database.json';

const ConsultationContext = createContext();

export const ConsultationProvider = ({ children }) => {
  const [consultations, setConsultations] = useState(() => database.consultationRequests || []);

  const getAllConsultations = useCallback(() => {
    return [...consultations].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }, [consultations]);

  const getConsultationsByStatus = useCallback((status) => {
    return consultations.filter(c => c.status === status)
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }, [consultations]);

  const getConsultationsByStaffId = useCallback((staffId) => {
    return consultations.filter(c => c.assignedStaffId === staffId)
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }, [consultations]);

  const getConsultationById = useCallback((id) => {
    return consultations.find(c => c.id === id);
  }, [consultations]);

  const getUnassignedConsultations = useCallback(() => {
    return consultations.filter(c => !c.assignedStaffId || c.status === 'pending')
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }, [consultations]);

  const assignConsultation = useCallback((id, staffId) => {
    const idx = consultations.findIndex(c => c.id === id);
    if (idx === -1) return { success: false, error: 'Khong tim thay yeu cau tu van' };

    const updated = {
      ...consultations[idx],
      assignedStaffId: staffId,
      status: 'in_progress',
      updatedAt: new Date().toISOString()
    };

    const newList = [...consultations];
    newList[idx] = updated;
    setConsultations(newList);

    const dbIdx = database.consultationRequests.findIndex(c => c.id === id);
    if (dbIdx !== -1) database.consultationRequests[dbIdx] = updated;

    return { success: true, consultation: updated };
  }, [consultations]);

  const respondToConsultation = useCallback((id, responseMessage, staffId) => {
    const idx = consultations.findIndex(c => c.id === id);
    if (idx === -1) return { success: false, error: 'Khong tim thay yeu cau tu van' };

    const newResponses = [
      ...(consultations[idx].responses || []),
      { id: Date.now(), staffId, message: responseMessage, createdAt: new Date().toISOString() }
    ];

    const updated = {
      ...consultations[idx],
      responses: newResponses,
      status: 'responded',
      responseMessage: responseMessage,
      updatedAt: new Date().toISOString()
    };

    const newList = [...consultations];
    newList[idx] = updated;
    setConsultations(newList);

    const dbIdx = database.consultationRequests.findIndex(c => c.id === id);
    if (dbIdx !== -1) database.consultationRequests[dbIdx] = updated;

    return { success: true, consultation: updated };
  }, [consultations]);

  const updateConsultationStatus = useCallback((id, status) => {
    const idx = consultations.findIndex(c => c.id === id);
    if (idx === -1) return { success: false, error: 'Khong tim thay yeu cau tu van' };

    const updated = { ...consultations[idx], status, updatedAt: new Date().toISOString() };
    const newList = [...consultations];
    newList[idx] = updated;
    setConsultations(newList);

    const dbIdx = database.consultationRequests.findIndex(c => c.id === id);
    if (dbIdx !== -1) database.consultationRequests[dbIdx] = updated;

    return { success: true, consultation: updated };
  }, [consultations]);

  const closeConsultation = useCallback((id) => {
    return updateConsultationStatus(id, 'closed');
  }, [updateConsultationStatus]);

  const createConsultation = useCallback((data) => {
    const newId = Math.max(...consultations.map(c => c.id), 0) + 1;
    const newItem = {
      id: newId,
      userId: data.userId || null,
      fullName: data.fullName,
      email: data.email,
      phone: data.phone || '',
      budgetMin: data.budgetMin || 0,
      budgetMax: data.budgetMax || 0,
      preferredCategory: data.preferredCategory || '',
      message: data.message,
      status: 'pending',
      assignedStaffId: null,
      responses: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    const newList = [...consultations, newItem];
    setConsultations(newList);
    if (!database.consultationRequests) database.consultationRequests = [];
    database.consultationRequests.push(newItem);

    return { success: true, consultation: newItem };
  }, [consultations]);

  const getConsultationStats = useCallback(() => {
    const total = consultations.length;
    const pending = consultations.filter(c => c.status === 'pending').length;
    const responded = consultations.filter(c => c.status === 'responded').length;
    const closed = consultations.filter(c => c.status === 'closed').length;
    const inProgress = consultations.filter(c => c.status === 'in_progress').length;
    return { total, pending, responded, closed, inProgress };
  }, [consultations]);

  const value = {
    consultations,
    getAllConsultations,
    getConsultationsByStatus,
    getConsultationsByStaffId,
    getConsultationById,
    getUnassignedConsultations,
    assignConsultation,
    respondToConsultation,
    updateConsultationStatus,
    closeConsultation,
    createConsultation,
    getConsultationStats
  };

  return (
    <ConsultationContext.Provider value={value}>
      {children}
    </ConsultationContext.Provider>
  );
};

export const useConsultations = () => {
  const context = useContext(ConsultationContext);
  if (!context) throw new Error('useConsultations must be used within ConsultationProvider');
  return context;
};
