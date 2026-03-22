import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import database from '../data/database.json';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedUser = localStorage.getItem('laptop_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  // Get user role details by roleId mapping: 1=ADMIN, 2=STAFF, 3=CUSTOMER
  const getUserRole = useCallback((userData) => {
    if (!userData) return null;
    const roleId = userData.roleId || 3;
    return database.roles.find(r => r.id === roleId) || database.roles[2];
  }, []);

  // Get user permissions based on roleId
  const getUserPermissions = useCallback((userData) => {
    if (!userData) return [];
    const roleId = userData.roleId || 3;
    const rolePerms = database.rolePermissions.filter(rp => rp.roleId === roleId);
    const permCodes = rolePerms.map(rp => {
      const perm = database.permissions.find(p => p.id === rp.permissionId);
      return perm ? perm.code : null;
    }).filter(Boolean);
    return permCodes;
  }, []);

  // Check if user has permission
  const hasPermission = useCallback((permissionCode) => {
    if (!user) return false;
    const permissions = getUserPermissions(user);
    return permissions.includes(permissionCode);
  }, [user, getUserPermissions]);

  // Check if user has specific role
  const hasRole = useCallback((roleCode) => {
    if (!user) return false;
    const role = getUserRole(user);
    return role ? role.code === roleCode : false;
  }, [user, getUserRole]);

  // Login - checks email and password against database.users
  const login = (email, password) => {
    const foundUser = database.users.find(
      (u) => u.email === email && u.password === password
    );
    if (foundUser) {
      const { password: _, ...userWithoutPassword } = foundUser;
      const role = getUserRole(userWithoutPassword);
      const userWithRole = { ...userWithoutPassword, roleDetails: role };
      setUser(userWithRole);
      localStorage.setItem('laptop_user', JSON.stringify(userWithRole));

      // Update last login
      const userIndex = database.users.findIndex(u => u.id === foundUser.id);
      if (userIndex !== -1) {
        database.users[userIndex].lastLoginAt = new Date().toISOString();
      }
      return { success: true, user: userWithRole };
    }
    return { success: false, error: 'Invalid email or password' };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('laptop_user');
  };

  const register = (userData) => {
    const exists = database.users.find((u) => u.email === userData.email);
    if (exists) return { success: false, error: 'Email already exists' };

    const newUser = {
      id: database.users.length + 1,
      fullName: userData.fullName,
      email: userData.email,
      password: userData.password,
      phone: userData.phone || '',
      roleId: 3, // CUSTOMER role
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${userData.email}`,
      status: 'active',
      gender: userData.gender || '',
      dateOfBirth: userData.dateOfBirth || '',
      lastLoginAt: null,
      isEmailVerified: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    database.users.push(newUser);
    const { password: _, ...userWithoutPassword } = newUser;
    const role = getUserRole(userWithoutPassword);
    const userWithRole = { ...userWithoutPassword, roleDetails: role };
    setUser(userWithRole);
    localStorage.setItem('laptop_user', JSON.stringify(userWithRole));
    return { success: true, user: userWithRole };
  };

  const updateProfile = (updates) => {
    if (!user) return { success: false, error: 'Not authenticated' };

    const userIndex = database.users.findIndex(u => u.id === user.id);
    if (userIndex === -1) return { success: false, error: 'User not found' };

    const updatedUser = {
      ...database.users[userIndex],
      ...updates,
      updatedAt: new Date().toISOString()
    };

    database.users[userIndex] = updatedUser;
    const { password: _, ...userWithoutPassword } = updatedUser;
    const role = getUserRole(userWithoutPassword);
    const userWithRole = { ...userWithoutPassword, roleDetails: role };
    setUser(userWithRole);
    localStorage.setItem('laptop_user', JSON.stringify(userWithRole));
    return { success: true, user: userWithRole };
  };

  const changePassword = (currentPassword, newPassword) => {
    if (!user) return { success: false, error: 'Not authenticated' };

    const userIndex = database.users.findIndex(u => u.id === user.id);
    if (userIndex === -1) return { success: false, error: 'User not found' };

    if (database.users[userIndex].password !== currentPassword) {
      return { success: false, error: 'Current password is incorrect' };
    }

    database.users[userIndex].password = newPassword;
    database.users[userIndex].updatedAt = new Date().toISOString();
    return { success: true };
  };

  const forgotPassword = (email) => {
    const foundUser = database.users.find(u => u.email === email);
    if (!foundUser) return { success: false, error: 'Email not found' };
    return { success: true, message: 'Password reset link sent to your email' };
  };

  const value = {
    user,
    loading,
    isAuthenticated: !!user,
    isAdmin: hasRole('ADMIN'),
    isStaff: hasRole('STAFF'),
    isCustomer: hasRole('CUSTOMER'),
    getUserRole,
    getUserPermissions,
    hasPermission,
    hasRole,
    login,
    logout,
    register,
    updateProfile,
    changePassword,
    forgotPassword
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};
