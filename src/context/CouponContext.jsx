import React, { createContext, useContext, useState, useCallback } from 'react';
import database from '../data/database.json';

const CouponContext = createContext();

export const CouponProvider = ({ children }) => {
  const [coupons, setCoupons] = useState(() => database.coupons || []);
  const [couponUsages, setCouponUsages] = useState(() => database.couponUsages || []);

  const getCouponById = useCallback((id) => {
    return coupons.find(c => c.id === id);
  }, [coupons]);

  const getCouponByCode = useCallback((code) => {
    return coupons.find(c => c.code === code);
  }, [coupons]);

  const getAllCoupons = useCallback(() => {
    return coupons;
  }, [coupons]);

  const getActiveCoupons = useCallback(() => {
    const now = new Date();
    return coupons.filter(c =>
      c.status === 'active' &&
      new Date(c.startDate) <= now &&
      new Date(c.endDate) >= now
    );
  }, [coupons]);

  // Validate a coupon code against order total
  const validateCoupon = useCallback((code, orderTotal) => {
    const coupon = getCouponByCode(code);
    if (!coupon) {
      return { valid: false, discount: 0, message: 'Coupon code not found' };
    }

    const now = new Date();
    if (coupon.status !== 'active') {
      return { valid: false, discount: 0, message: 'Coupon is not active' };
    }
    if (new Date(coupon.startDate) > now) {
      return { valid: false, discount: 0, message: 'Coupon is not yet valid' };
    }
    if (new Date(coupon.endDate) < now) {
      return { valid: false, discount: 0, message: 'Coupon has expired' };
    }
    if (coupon.usageLimit && coupon.usedCount >= coupon.usageLimit) {
      return { valid: false, discount: 0, message: 'Coupon usage limit reached' };
    }
    if (coupon.minOrderValue && orderTotal < coupon.minOrderValue) {
      return {
        valid: false,
        discount: 0,
        message: `Minimum order value is ${coupon.minOrderValue.toLocaleString()} VND`
      };
    }

    return { valid: true, discount: 0, message: 'Coupon is valid', coupon };
  }, [getCouponByCode]);

  // Apply coupon and calculate discount amount
  const applyCoupon = useCallback((code, orderSubtotal) => {
    const validation = validateCoupon(code, orderSubtotal);
    if (!validation.valid) {
      return { discount: 0, finalTotal: orderSubtotal, message: validation.message };
    }

    const coupon = validation.coupon;
    let discount = 0;

    if (coupon.discountType === 'fixed') {
      discount = coupon.discountValue;
    } else if (coupon.discountType === 'percent') {
      discount = Math.floor(orderSubtotal * coupon.discountValue / 100);
    }

    // Cap at maxDiscountValue
    if (coupon.maxDiscountValue && discount > coupon.maxDiscountValue) {
      discount = coupon.maxDiscountValue;
    }

    return {
      discount,
      finalTotal: Math.max(0, orderSubtotal - discount),
      message: 'Coupon applied successfully',
      coupon
    };
  }, [validateCoupon]);

  const addCoupon = useCallback((couponData) => {
    const newId = Math.max(...coupons.map(c => c.id), 0) + 1;
    const newCoupon = {
      id: newId,
      code: couponData.code,
      name: couponData.name || couponData.code,
      description: couponData.description || '',
      discountType: couponData.discountType,
      discountValue: couponData.discountValue,
      minOrderValue: couponData.minOrderValue || 0,
      maxDiscountValue: couponData.maxDiscountValue || null,
      usageLimit: couponData.usageLimit || null,
      usedCount: 0,
      startDate: couponData.startDate,
      endDate: couponData.endDate,
      status: couponData.status || 'active',
      createdBy: 1,
      approvedBy: 1,
      createdAt: new Date().toISOString()
    };
    setCoupons(prev => [...prev, newCoupon]);
    database.coupons.push(newCoupon);
    return newCoupon;
  }, [coupons]);

  const createCoupon = addCoupon;

  const updateCoupon = useCallback((id, updates) => {
    setCoupons(prev => prev.map(c =>
      c.id === id ? { ...c, ...updates } : c
    ));
    const dbIndex = database.coupons.findIndex(c => c.id === id);
    if (dbIndex !== -1) {
      database.coupons[dbIndex] = { ...database.coupons[dbIndex], ...updates };
    }
  }, []);

  const deleteCoupon = useCallback((id) => {
    setCoupons(prev => prev.filter(c => c.id !== id));
    const dbIndex = database.coupons.findIndex(c => c.id === id);
    if (dbIndex !== -1) {
      database.coupons.splice(dbIndex, 1);
    }
  }, []);

  const toggleCouponStatus = useCallback((id) => {
    setCoupons(prev => prev.map(c => {
      if (c.id === id) {
        const newStatus = c.status === 'active' ? 'inactive' : 'active';
        const dbIndex = database.coupons.findIndex(dbC => dbC.id === id);
        if (dbIndex !== -1) {
          database.coupons[dbIndex].status = newStatus;
        }
        return { ...c, status: newStatus };
      }
      return c;
    }));
  }, []);

  // Increment usage count
  const incrementUsage = useCallback((code) => {
    const coupon = coupons.find(c => c.code === code);
    if (coupon) {
      updateCoupon(coupon.id, { usedCount: (coupon.usedCount || 0) + 1 });
    }
  }, [coupons, updateCoupon]);

  const recordCouponUsage = useCallback((couponId, userId, orderId, discountAmount) => {
    const newId = Math.max(...couponUsages.map(u => u.id), 0) + 1;
    const newUsage = {
      id: newId,
      couponId,
      userId,
      orderId,
      usedAt: new Date().toISOString(),
      discountAmount
    };
    setCouponUsages(prev => [...prev, newUsage]);
    database.couponUsages.push(newUsage);

    const coupon = coupons.find(c => c.id === couponId);
    if (coupon) {
      updateCoupon(couponId, { usedCount: (coupon.usedCount || 0) + 1 });
    }
  }, [couponUsages, coupons, updateCoupon]);

  const getCouponStats = useCallback(() => {
    const now = new Date();
    const active = coupons.filter(c =>
      c.status === 'active' &&
      new Date(c.startDate) <= now &&
      new Date(c.endDate) >= now
    ).length;
    const expired = coupons.filter(c => new Date(c.endDate) < now).length;
    const totalUsage = coupons.reduce((sum, c) => sum + (c.usedCount || 0), 0);

    return {
      total: coupons.length,
      active,
      expired,
      totalUsage
    };
  }, [coupons]);

  return (
    <CouponContext.Provider value={{
      coupons,
      couponUsages,
      getCouponById,
      getCouponByCode,
      getAllCoupons,
      getActiveCoupons,
      validateCoupon,
      applyCoupon,
      addCoupon,
      createCoupon,
      updateCoupon,
      deleteCoupon,
      toggleCouponStatus,
      incrementUsage,
      recordCouponUsage,
      getCouponStats
    }}>
      {children}
    </CouponContext.Provider>
  );
};

export const useCoupons = () => {
  const context = useContext(CouponContext);
  if (!context) {
    throw new Error('useCoupons must be used within CouponProvider');
  }
  return context;
};

export const useCoupon = useCoupons;
