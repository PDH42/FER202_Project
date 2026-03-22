import React, { createContext, useContext, useState, useCallback } from 'react';
import database from '../data/database.json';

const SupportContext = createContext();

export const SupportProvider = ({ children }) => {
  const [tickets, setTickets] = useState(() => {
    return database.supportTickets || [];
  });

  const [messages, setMessages] = useState(() => {
    return database.supportMessages || [];
  });

  const getTicketsByUserId = useCallback((userId) => {
    return tickets
      .filter(t => t.userId === userId)
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }, [tickets]);

  const getAllTickets = useCallback(() => {
    return tickets.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }, [tickets]);

  const getTicketsByStatus = useCallback((status) => {
    return tickets
      .filter(t => t.status === status)
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }, [tickets]);

  const getTicketsByStaffId = useCallback((staffId) => {
    return tickets
      .filter(t => t.assignedStaffId === staffId)
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }, [tickets]);

  const getTicketById = useCallback((id) => {
    return tickets.find(t => t.id === id);
  }, [tickets]);

  const createTicket = useCallback((userId, ticketData) => {
    const newId = Math.max(...tickets.map(t => t.id), 0) + 1;
    const ticketCode = `SUP-${new Date().toISOString().slice(0,10).replace(/-/g, '')}-${String(newId).padStart(4, '0')}`;
    const newTicket = {
      id: newId,
      ticketCode,
      userId,
      orderId: ticketData.orderId || null,
      category: ticketData.category,
      subject: ticketData.subject,
      description: ticketData.description,
      priority: ticketData.priority || 'medium',
      status: 'open',
      assignedStaffId: null,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    setTickets(prev => [...prev, newTicket]);

    // Add initial message
    const msgId = Math.max(...messages.map(m => m.id), 0) + 1;
    const newMessage = {
      id: msgId,
      ticketId: newId,
      senderId: userId,
      senderRole: 'customer',
      message: ticketData.description,
      createdAt: new Date().toISOString()
    };
    setMessages(prev => [...prev, newMessage]);

    return newTicket;
  }, [tickets, messages]);

  const updateTicketStatus = useCallback((ticketId, status) => {
    setTickets(prev => prev.map(t =>
      t.id === ticketId ? { ...t, status, updatedAt: new Date().toISOString() } : t
    ));
  }, []);

  const assignTicket = useCallback((ticketId, staffId) => {
    setTickets(prev => prev.map(t =>
      t.id === ticketId ? {
        ...t,
        assignedStaffId: staffId,
        status: t.status === 'open' ? 'in_progress' : t.status,
        updatedAt: new Date().toISOString()
      } : t
    ));
  }, []);

  const updatePriority = useCallback((ticketId, priority) => {
    setTickets(prev => prev.map(t =>
      t.id === ticketId ? { ...t, priority, updatedAt: new Date().toISOString() } : t
    ));
  }, []);

  const getMessagesByTicketId = useCallback((ticketId) => {
    return messages
      .filter(m => m.ticketId === ticketId)
      .sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
  }, [messages]);

  const addMessage = useCallback((ticketId, senderId, senderRole, message) => {
    const newId = Math.max(...messages.map(m => m.id), 0) + 1;
    const newMessage = {
      id: newId,
      ticketId,
      senderId,
      senderRole,
      message,
      createdAt: new Date().toISOString()
    };
    setMessages(prev => [...prev, newMessage]);

    // Update ticket status if customer replies to closed ticket
    const ticket = tickets.find(t => t.id === ticketId);
    if (ticket && ticket.status === 'closed' && senderRole === 'customer') {
      setTickets(prev => prev.map(t =>
        t.id === ticketId ? { ...t, status: 'in_progress', updatedAt: new Date().toISOString() } : t
      ));
    }

    return newMessage;
  }, [messages, tickets]);

  const getTicketStats = useCallback(() => {
    return {
      total: tickets.length,
      open: tickets.filter(t => t.status === 'open').length,
      inProgress: tickets.filter(t => t.status === 'in_progress').length,
      resolved: tickets.filter(t => t.status === 'resolved').length,
      closed: tickets.filter(t => t.status === 'closed').length
    };
  }, [tickets]);

  return (
    <SupportContext.Provider value={{
      tickets,
      messages,
      getTicketsByUserId,
      getAllTickets,
      getTicketsByStatus,
      getTicketsByStaffId,
      getTicketById,
      createTicket,
      updateTicketStatus,
      assignTicket,
      updatePriority,
      getMessagesByTicketId,
      addMessage,
      getTicketStats
    }}>
      {children}
    </SupportContext.Provider>
  );
};

export const useSupport = () => {
  const context = useContext(SupportContext);
  if (!context) {
    throw new Error('useSupport must be used within SupportProvider');
  }
  return context;
};
