import React, { createContext, useContext, useState, useCallback } from 'react';
import database from '../data/database.json';

const BrandContext = createContext();

export const BrandProvider = ({ children }) => {
  const [brands, setBrands] = useState(() => database.brands || []);

  // Get all brands
  const getAllBrands = useCallback(() => {
    return brands;
  }, [brands]);

  // Get brand by id
  const getBrandById = useCallback((id) => {
    return brands.find(b => b.id === id);
  }, [brands]);

  // Get brand by code
  const getBrandByCode = useCallback((code) => {
    return brands.find(b => b.code === code);
  }, [brands]);

  // Get brand by slug
  const getBrandBySlug = useCallback((slug) => {
    return brands.find(b => b.slug === slug);
  }, [brands]);

  // Get active brands only
  const getActiveBrands = useCallback(() => {
    return brands.filter(b => b.status === 'active');
  }, [brands]);

  // Create a new brand
  const createBrand = useCallback((brandData) => {
    const newId = Math.max(...brands.map(b => b.id), 0) + 1;
    const slug = brandData.slug || brandData.name.toLowerCase().replace(/\s+/g, '-');
    const newBrand = {
      id: newId,
      name: brandData.name,
      slug,
      code: brandData.code || slug.toUpperCase(),
      logo: brandData.logo || `https://placehold.co/120x60?text=${encodeURIComponent(brandData.name)}`,
      description: brandData.description || '',
      website: brandData.website || '',
      status: brandData.status || 'active',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    setBrands(prev => [...prev, newBrand]);
    database.brands.push(newBrand);
    return newBrand;
  }, [brands]);

  // Update a brand
  const updateBrand = useCallback((id, updates) => {
    setBrands(prev => prev.map(b =>
      b.id === id ? { ...b, ...updates, updatedAt: new Date().toISOString() } : b
    ));
    const index = database.brands.findIndex(b => b.id === id);
    if (index !== -1) {
      database.brands[index] = {
        ...database.brands[index],
        ...updates,
        updatedAt: new Date().toISOString()
      };
    }
  }, []);

  // Delete (deactivate) a brand
  const deleteBrand = useCallback((id) => {
    updateBrand(id, { status: 'inactive' });
  }, [updateBrand]);

  // Permanently delete a brand
  const permanentlyDeleteBrand = useCallback((id) => {
    setBrands(prev => prev.filter(b => b.id !== id));
    const index = database.brands.findIndex(b => b.id === id);
    if (index !== -1) {
      database.brands.splice(index, 1);
    }
  }, []);

  // Toggle brand status
  const toggleBrandStatus = useCallback((id) => {
    const brand = brands.find(b => b.id === id);
    if (!brand) return;
    const newStatus = brand.status === 'active' ? 'inactive' : 'active';
    updateBrand(id, { status: newStatus });
  }, [brands, updateBrand]);

  // Get brand with product count
  const getBrandWithProductCount = useCallback(() => {
    return brands.map(brand => {
      const productCount = (database.products || []).filter(
        p => p.brandId === brand.id && p.status === 'published'
      ).length;
      return {
        ...brand,
        productCount
      };
    });
  }, [brands]);

  // Get brand by id with product count
  const getBrandByIdWithCount = useCallback((id) => {
    const brand = brands.find(b => b.id === id);
    if (!brand) return null;
    const productCount = (database.products || []).filter(
      p => p.brandId === brand.id && p.status === 'published'
    ).length;
    return { ...brand, productCount };
  }, [brands]);

  // Get brand statistics
  const getBrandStats = useCallback(() => {
    return {
      total: brands.length,
      active: brands.filter(b => b.status === 'active').length,
      inactive: brands.filter(b => b.status === 'inactive').length,
      totalProducts: (database.products || []).filter(p => p.status === 'published').length
    };
  }, [brands]);

  return (
    <BrandContext.Provider value={{
      brands,
      getAllBrands,
      getBrandById,
      getBrandByCode,
      getBrandBySlug,
      getActiveBrands,
      createBrand,
      updateBrand,
      deleteBrand,
      permanentlyDeleteBrand,
      toggleBrandStatus,
      getBrandWithProductCount,
      getBrandByIdWithCount,
      getBrandStats
    }}>
      {children}
    </BrandContext.Provider>
  );
};

export const useBrands = () => {
  const context = useContext(BrandContext);
  if (!context) {
    throw new Error('useBrands must be used within BrandProvider');
  }
  return context;
};
