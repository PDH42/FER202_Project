import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [items, setItems] = useState([]);

  // Load cart from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem('laptop_cart');
    if (savedCart) {
      setItems(JSON.parse(savedCart));
    }
  }, []);

  // Persist cart to localStorage on change
  useEffect(() => {
    localStorage.setItem('laptop_cart', JSON.stringify(items));
  }, [items]);

  // Add item to cart by variantId. If already exists, increase quantity.
  const addToCart = useCallback((item) => {
    setItems(prev => {
      const existing = prev.find(i => i.variantId === item.variantId);
      if (existing) {
        const newQty = (existing.quantity || 1) + (item.quantity || 1);
        const maxQty = item.maxQuantity || existing.maxQuantity || 999;
        return prev.map(i =>
          i.variantId === item.variantId
            ? { ...i, quantity: Math.min(newQty, maxQty) }
            : i
        );
      }
      return [...prev, {
        variantId: item.variantId,
        productId: item.productId,
        productName: item.productName,
        variantName: item.variantName,
        thumbnail: item.thumbnail,
        price: item.price,
        oldPrice: item.oldPrice || null,
        quantity: item.quantity || 1,
        maxQuantity: item.maxQuantity || 999,
        sku: item.sku || '',
        addedAt: new Date().toISOString()
      }];
    });
  }, []);

  // Remove item from cart by variantId
  const removeFromCart = useCallback((variantId) => {
    setItems(prev => prev.filter(i => i.variantId !== variantId));
  }, []);

  // Update quantity by variantId
  const updateQuantity = useCallback((variantId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(variantId);
      return;
    }
    setItems(prev =>
      prev.map(i => {
        if (i.variantId === variantId) {
          const maxQty = i.maxQuantity || 999;
          return { ...i, quantity: Math.min(quantity, maxQty) };
        }
        return i;
      })
    );
  }, [removeFromCart]);

  // Clear entire cart
  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  // Get cart total (price * quantity sum)
  const getCartTotal = useCallback(() => {
    return items.reduce((sum, item) => sum + (item.price || 0) * (item.quantity || 0), 0);
  }, [items]);

  // Get all cart items
  const getCartItems = useCallback(() => {
    return items;
  }, [items]);

  // Get total item count
  const getCartCount = useCallback(() => {
    return items.reduce((sum, item) => sum + (item.quantity || 0), 0);
  }, [items]);

  // Check if a variant is in the cart
  const isInCart = useCallback((variantId) => {
    return items.some(i => i.variantId === variantId);
  }, [items]);

  // Get item by variantId
  const getCartItem = useCallback((variantId) => {
    return items.find(i => i.variantId === variantId);
  }, [items]);

  // Apply a coupon to the cart
  const applyCoupon = useCallback((discount) => {
    setItems(prev => prev.map(i => ({ ...i }))); // Trigger re-render if needed
    return discount;
  }, []);

  const value = {
    items,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    getCartTotal,
    getCartItems,
    getCartCount,
    isInCart,
    getCartItem,
    applyCoupon
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within CartProvider');
  }
  return context;
};
