import React, { createContext, useContext, useState, useCallback } from 'react';
import database from '../data/database.json';

const InventoryContext = createContext();

export const InventoryProvider = ({ children }) => {
  const [inventories, setInventories] = useState(() => database.inventories || []);
  const [transactions, setTransactions] = useState(() => database.inventoryTransactions || []);

  const getInventoryById = useCallback((id) => {
    return inventories.find(inv => inv.id === id);
  }, [inventories]);

  // Get inventory record by variantId
  const getInventoryByVariantId = useCallback((variantId) => {
    return inventories.find(inv => inv.variantId === variantId);
  }, [inventories]);

  // Get all inventory records for a variant across warehouses
  const getInventoryByVariantIdAll = useCallback((variantId) => {
    return inventories.filter(inv => inv.variantId === variantId);
  }, [inventories]);

  const getAllInventory = useCallback(() => {
    return inventories;
  }, [inventories]);

  // Get low stock items (availableStock <= threshold)
  const getLowStockItems = useCallback((threshold = 5) => {
    return inventories.filter(inv =>
      inv.status === 'active' &&
      inv.availableStock > 0 &&
      inv.availableStock <= threshold
    );
  }, [inventories]);

  // Get out of stock items
  const getOutOfStockItems = useCallback(() => {
    return inventories.filter(inv =>
      inv.status === 'active' && inv.availableStock <= 0
    );
  }, [inventories]);

  // Update quantity for a variant at a warehouse
  const updateQuantity = useCallback((variantId, warehouseName, quantity) => {
    setInventories(prev => prev.map(inv => {
      if (inv.variantId === variantId && inv.warehouseName === warehouseName) {
        return {
          ...inv,
          currentStock: quantity + inv.stockOut,
          availableStock: quantity - inv.reservedStock,
          lastUpdatedAt: new Date().toISOString()
        };
      }
      return inv;
    }));

    const index = inventories.findIndex(
      inv => inv.variantId === variantId && inv.warehouseName === warehouseName
    );
    if (index !== -1) {
      database.inventories[index].currentStock = quantity + database.inventories[index].stockOut;
      database.inventories[index].availableStock = quantity - database.inventories[index].reservedStock;
      database.inventories[index].lastUpdatedAt = new Date().toISOString();
    }
  }, [inventories]);

  // Get stock for a specific warehouse
  const getWarehouseStock = useCallback((warehouseName) => {
    return inventories.filter(inv => inv.warehouseName === warehouseName);
  }, [inventories]);

  // Add a new inventory record
  const addInventoryRecord = useCallback((record) => {
    const newId = Math.max(...inventories.map(inv => inv.id), 0) + 1;
    const newRecord = {
      id: newId,
      variantId: record.variantId,
      warehouseName: record.warehouseName,
      stockIn: record.stockIn || 0,
      stockOut: record.stockOut || 0,
      currentStock: record.currentStock || 0,
      reservedStock: record.reservedStock || 0,
      availableStock: record.availableStock || 0,
      status: record.status || 'active',
      lastUpdatedAt: new Date().toISOString()
    };
    setInventories(prev => [...prev, newRecord]);
    database.inventories.push(newRecord);
    return newRecord;
  }, [inventories]);

  // Record stock in (receive goods)
  const recordStockIn = useCallback((variantId, warehouseName, quantity) => {
    const inv = inventories.find(i => i.variantId === variantId && i.warehouseName === warehouseName);
    if (inv) {
      updateQuantity(variantId, warehouseName, inv.currentStock + quantity);
    } else {
      addInventoryRecord({
        variantId,
        warehouseName,
        stockIn: quantity,
        stockOut: 0,
        currentStock: quantity,
        reservedStock: 0,
        availableStock: quantity
      });
    }
  }, [inventories, updateQuantity, addInventoryRecord]);

  // Record stock out (dispatch goods)
  const recordStockOut = useCallback((variantId, warehouseName, quantity) => {
    const inv = inventories.find(i => i.variantId === variantId && i.warehouseName === warehouseName);
    if (inv) {
      updateQuantity(variantId, warehouseName, Math.max(0, inv.currentStock - quantity));
    }
  }, [inventories, updateQuantity]);

  const updateInventoryQuantity = useCallback((id, quantityChange, note) => {
    setInventories(prev => prev.map(inv => {
      if (inv.id === id) {
        const newStock = Math.max(0, inv.currentStock + quantityChange);
        const newAvailable = Math.max(0, inv.availableStock + quantityChange);
        return {
          ...inv,
          currentStock: newStock,
          availableStock: newAvailable,
          lastUpdatedAt: new Date().toISOString()
        };
      }
      return inv;
    }));

    const inv = inventories.find(i => i.id === id);
    const newTransId = Math.max(...transactions.map(t => t.id), 0) + 1;
    const newTrans = {
      id: newTransId,
      variantId: inv?.variantId,
      type: quantityChange > 0 ? 'stock_in' : 'stock_out',
      quantity: Math.abs(quantityChange),
      referenceCode: `ADJ-${new Date().toISOString().slice(0, 10).replace(/-/g, '')}-${String(newTransId).padStart(4, '0')}`,
      note: note || 'Manual adjustment',
      status: 'completed',
      createdBy: null,
      createdAt: new Date().toISOString()
    };
    setTransactions(prev => [...prev, newTrans]);
  }, [inventories, transactions]);

  // Get inventory statistics
  const getInventoryStats = useCallback(() => {
    const activeRecords = inventories.filter(inv => inv.status === 'active');
    const totalItems = activeRecords.length;
    const lowStock = activeRecords.filter(inv => inv.availableStock > 0 && inv.availableStock <= 5).length;
    const outOfStock = activeRecords.filter(inv => inv.availableStock <= 0).length;

    // Calculate total value based on variant prices
    let totalValue = 0;
    activeRecords.forEach(inv => {
      const variant = database.productVariants?.find(v => v.id === inv.variantId);
      if (variant) {
        totalValue += (inv.availableStock || 0) * (variant.price || 0);
      }
    });

    return {
      totalItems,
      lowStock,
      outOfStock,
      totalValue,
      totalWarehouses: [...new Set(activeRecords.map(inv => inv.warehouseName))].length
    };
  }, [inventories]);

  const getTransactionsByVariantId = useCallback((variantId) => {
    return transactions.filter(t => t.variantId === variantId)
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }, [transactions]);

  return (
    <InventoryContext.Provider value={{
      inventories,
      transactions,
      getInventoryById,
      getInventoryByVariantId,
      getInventoryByVariantIdAll,
      getAllInventory,
      getLowStockItems,
      getOutOfStockItems,
      updateQuantity,
      getWarehouseStock,
      addInventoryRecord,
      recordStockIn,
      recordStockOut,
      updateInventoryQuantity,
      getInventoryStats,
      getTransactionsByVariantId
    }}>
      {children}
    </InventoryContext.Provider>
  );
};

export const useInventory = () => {
  const context = useContext(InventoryContext);
  if (!context) {
    throw new Error('useInventory must be used within InventoryProvider');
  }
  return context;
};
