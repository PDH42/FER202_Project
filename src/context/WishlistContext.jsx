import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import database from '../data/database.json';

const WishlistContext = createContext();

export const WishlistProvider = ({ children }) => {
  // Wishlist stored in localStorage as array of { productId, variantId, addedAt }
  const [wishlist, setWishlist] = useState([]);
  const [loading, setLoading] = useState(true);

  // Load from localStorage on mount
  useEffect(() => {
    const savedWishlist = localStorage.getItem('laptop_wishlist');
    if (savedWishlist) {
      setWishlist(JSON.parse(savedWishlist));
    }
    setLoading(false);
  }, []);

  // Persist to localStorage on change
  useEffect(() => {
    localStorage.setItem('laptop_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  // Add item to wishlist
  const addToWishlist = useCallback((productId, variantId = null) => {
    setWishlist(prev => {
      const exists = prev.some(item =>
        item.productId === productId && item.variantId === variantId
      );
      if (exists) return prev;
      return [...prev, {
        productId,
        variantId,
        addedAt: new Date().toISOString()
      }];
    });
  }, []);

  // Remove item from wishlist
  const removeFromWishlist = useCallback((productId, variantId = null) => {
    setWishlist(prev => prev.filter(item =>
      !(item.productId === productId && item.variantId === variantId)
    ));
  }, []);

  // Check if product (or variant) is in wishlist
  const isInWishlist = useCallback((productId, variantId = null) => {
    return wishlist.some(item =>
      item.productId === productId && (variantId === null || item.variantId === variantId)
    );
  }, [wishlist]);

  // Toggle wishlist item
  const toggleWishlist = useCallback((productId, variantId = null) => {
    if (isInWishlist(productId, variantId)) {
      removeFromWishlist(productId, variantId);
    } else {
      addToWishlist(productId, variantId);
    }
  }, [isInWishlist, addToWishlist, removeFromWishlist]);

  // Clear entire wishlist
  const clearWishlist = useCallback(() => {
    setWishlist([]);
  }, []);

  // Get wishlist products joined with product data
  const getWishlistProducts = useCallback(() => {
    return wishlist.map(item => {
      const product = database.products.find(p => p.id === item.productId);
      const variant = product
        ? database.productVariants.find(v => v.productId === item.productId && v.id === item.variantId)
        : null;
      const brand = product
        ? database.brands.find(b => b.id === product.brandId)
        : null;
      return {
        ...item,
        product,
        variant,
        brand
      };
    }).filter(item => item.product !== null);
  }, [wishlist]);

  // Get wishlist count
  const getWishlistCount = useCallback(() => {
    return wishlist.length;
  }, [wishlist]);

  const value = {
    wishlist,
    loading,
    addToWishlist,
    removeFromWishlist,
    isInWishlist,
    toggleWishlist,
    clearWishlist,
    getWishlistProducts,
    getWishlistCount,
    wishlistCount: wishlist.length
  };

  return (
    <WishlistContext.Provider value={value}>
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () => {
  const context = useContext(WishlistContext);
  if (!context) {
    throw new Error('useWishlist must be used within WishlistProvider');
  }
  return context;
};
