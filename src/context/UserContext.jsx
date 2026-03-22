import React, { createContext, useContext, useState, useCallback } from 'react';
import database from '../data/database.json';

const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [users, setUsers] = useState(() => database.users || []);

  const getUserById = useCallback((id) => {
    return users.find(u => u.id === id);
  }, [users]);

  const getAllUsers = useCallback(() => {
    return users;
  }, [users]);

  const getUsersByRole = useCallback((roleCode) => {
    const roleMap = { ADMIN: 1, STAFF: 2, CUSTOMER: 3 };
    const roleId = roleMap[roleCode] || 3;
    return users.filter(u => u.roleId === roleId);
  }, [users]);

  // Get users by roleId (numeric)
  const getUsersByRoleId = useCallback((roleId) => {
    return users.filter(u => u.roleId === roleId);
  }, [users]);

  const getUsersByStatus = useCallback((status) => {
    return users.filter(u => u.status === status);
  }, [users]);

  const searchUsers = useCallback((query) => {
    const lower = query.toLowerCase();
    return users.filter(u =>
      u.fullName?.toLowerCase().includes(lower) ||
      u.email?.toLowerCase().includes(lower) ||
      u.phone?.includes(query)
    );
  }, [users]);

  // Create a new user (admin only)
  const createUser = useCallback((userData) => {
    const exists = users.find(u => u.email === userData.email);
    if (exists) return { success: false, error: 'Email already exists' };

    const newId = Math.max(...users.map(u => u.id), 0) + 1;
    const roleMap = { ADMIN: 1, STAFF: 2, CUSTOMER: 3 };
    const newUser = {
      id: newId,
      fullName: userData.fullName,
      email: userData.email,
      password: userData.password || '123456',
      phone: userData.phone || '',
      roleId: roleMap[userData.role] || userData.roleId || 3,
      avatar: userData.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${userData.email}`,
      status: userData.status || 'active',
      gender: userData.gender || '',
      dateOfBirth: userData.dateOfBirth || '',
      lastLoginAt: null,
      isEmailVerified: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    setUsers(prev => [...prev, newUser]);
    database.users.push(newUser);
    return { success: true, user: newUser };
  }, [users]);

  const addUser = createUser;

  const updateUser = useCallback((id, updates) => {
    const roleMap = { ADMIN: 1, STAFF: 2, CUSTOMER: 3 };
    setUsers(prev => prev.map(u => {
      if (u.id === id) {
        const updated = {
          ...u,
          ...updates,
          roleId: updates.role ? roleMap[updates.role] : (updates.roleId || u.roleId),
          updatedAt: new Date().toISOString()
        };
        const dbIndex = database.users.findIndex(dbU => dbU.id === id);
        if (dbIndex !== -1) {
          database.users[dbIndex] = updated;
        }
        return updated;
      }
      return u;
    }));
  }, []);

  // Toggle user status (active/inactive)
  const toggleStatus = useCallback((id) => {
    setUsers(prev => prev.map(u => {
      if (u.id === id) {
        const newStatus = u.status === 'active' ? 'inactive' : 'active';
        const updated = { ...u, status: newStatus, updatedAt: new Date().toISOString() };
        const dbIndex = database.users.findIndex(dbU => dbU.id === id);
        if (dbIndex !== -1) {
          database.users[dbIndex].status = newStatus;
          database.users[dbIndex].updatedAt = new Date().toISOString();
        }
        return updated;
      }
      return u;
    }));
  }, []);

  const toggleUserStatus = toggleStatus;

  // Soft delete - set status to inactive
  const deleteUser = useCallback((id) => {
    toggleStatus(id);
  }, [toggleStatus]);

  // Permanently delete a user
  const permanentlyDeleteUser = useCallback((id) => {
    setUsers(prev => prev.filter(u => u.id !== id));
    const dbIndex = database.users.findIndex(dbU => dbU.id === id);
    if (dbIndex !== -1) {
      database.users.splice(dbIndex, 1);
    }
  }, []);

  // Get role name by roleId
  const getRoleName = useCallback((roleId) => {
    const role = database.roles?.find(r => r.id === roleId);
    return role ? role.name : 'Unknown';
  }, []);

  // Get role code by roleId
  const getRoleCode = useCallback((roleId) => {
    const role = database.roles?.find(r => r.id === roleId);
    return role ? role.code : 'UNKNOWN';
  }, []);

  const getUserStats = useCallback(() => {
    return {
      total: users.length,
      active: users.filter(u => u.status === 'active').length,
      inactive: users.filter(u => u.status === 'inactive').length,
      suspended: users.filter(u => u.status === 'suspended').length,
      pending: users.filter(u => u.status === 'pending_verification').length,
      byRole: {
        admin: users.filter(u => u.roleId === 1).length,
        staff: users.filter(u => u.roleId === 2).length,
        customer: users.filter(u => u.roleId === 3).length
      }
    };
  }, [users]);

  return (
    <UserContext.Provider value={{
      users,
      getUserById,
      getAllUsers,
      getUsersByRole,
      getUsersByRoleId,
      getUsersByStatus,
      searchUsers,
      createUser,
      addUser,
      updateUser,
      toggleStatus,
      toggleUserStatus,
      deleteUser,
      permanentlyDeleteUser,
      getUserStats,
      getRoleName,
      getRoleCode
    }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUsers = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUsers must be used within UserProvider');
  }
  return context;
};
