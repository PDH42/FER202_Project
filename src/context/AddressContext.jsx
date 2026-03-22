import React, { createContext, useContext, useState, useCallback } from 'react';
import database from '../data/database.json';

const AddressContext = createContext();

export const AddressProvider = ({ children }) => {
  const [addresses, setAddresses] = useState(() => {
    return database.addresses;
  });

  const getAddressesByUserId = useCallback((userId) => {
    return addresses.filter(a => a.userId === userId && a.status === 'active');
  }, [addresses]);

  const getAddressById = useCallback((id) => {
    return addresses.find(a => a.id === id);
  }, [addresses]);

  const getDefaultAddress = useCallback((userId) => {
    return addresses.find(a => a.userId === userId && a.isDefault && a.status === 'active');
  }, [addresses]);

  const addAddress = useCallback((userId, addressData) => {
    const newId = Math.max(...addresses.map(a => a.id), 0) + 1;
    const newAddress = {
      id: newId,
      userId,
      receiverName: addressData.receiverName,
      phone: addressData.phone,
      province: addressData.province,
      district: addressData.district,
      ward: addressData.ward,
      street: addressData.street,
      postalCode: addressData.postalCode || '',
      isDefault: addressData.isDefault || false,
      status: 'active',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    // If this is set as default, unset other defaults
    if (newAddress.isDefault) {
      setAddresses(prev => prev.map(a =>
        a.userId === userId ? { ...a, isDefault: false } : a
      ));
    }

    setAddresses(prev => [...prev, newAddress]);
    return newAddress;
  }, [addresses]);

  const updateAddress = useCallback((id, addressData) => {
    // If setting as default, unset other defaults first
    if (addressData.isDefault) {
      const currentAddress = addresses.find(a => a.id === id);
      if (currentAddress) {
        setAddresses(prev => prev.map(a =>
          a.userId === currentAddress.userId && a.id !== id ? { ...a, isDefault: false } : a
        ));
      }
    }

    setAddresses(prev => prev.map(a =>
      a.id === id ? {
        ...a,
        ...addressData,
        updatedAt: new Date().toISOString()
      } : a
    ));
  }, [addresses]);

  const deleteAddress = useCallback((id) => {
    setAddresses(prev => prev.map(a =>
      a.id === id ? { ...a, status: 'inactive', isDefault: false } : a
    ));
  }, []);

  const setDefaultAddress = useCallback((id) => {
    const address = addresses.find(a => a.id === id);
    if (address) {
      setAddresses(prev => prev.map(a =>
        a.userId === address.userId
          ? { ...a, isDefault: a.id === id }
          : a
      ));
    }
  }, [addresses]);

  const formatAddress = useCallback((address) => {
    if (!address) return '';
    return `${address.street}, ${address.ward}, ${address.district}, ${address.province}`;
  }, []);

  return (
    <AddressContext.Provider value={{
      addresses,
      getAddressesByUserId,
      getAddressById,
      getDefaultAddress,
      addAddress,
      updateAddress,
      deleteAddress,
      setDefaultAddress,
      formatAddress
    }}>
      {children}
    </AddressContext.Provider>
  );
};

export const useAddress = () => {
  const context = useContext(AddressContext);
  if (!context) {
    throw new Error('useAddress must be used within AddressProvider');
  }
  return context;
};
