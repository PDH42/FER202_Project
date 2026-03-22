import React, { createContext, useContext, useState, useCallback } from 'react';
import database from '../data/database.json';

const CategoryContext = createContext();

export const CategoryProvider = ({ children }) => {
  const [categories, setCategories] = useState(() => database.categories || []);

  // Get all categories
  const getAllCategories = useCallback(() => {
    return categories;
  }, [categories]);

  // Get category by id
  const getCategoryById = useCallback((id) => {
    return categories.find(c => c.id === id);
  }, [categories]);

  // Get category by code
  const getCategoryByCode = useCallback((code) => {
    return categories.find(c => c.code === code);
  }, [categories]);

  // Get category by slug
  const getCategoryBySlug = useCallback((slug) => {
    return categories.find(c => c.slug === slug);
  }, [categories]);

  // Get active categories only
  const getActiveCategories = useCallback(() => {
    return categories.filter(c => c.status === 'active');
  }, [categories]);

  // Get category tree (hierarchical structure)
  // Supports parentId for nested categories
  const getCategoryTree = useCallback(() => {
    const activeCats = categories.filter(c => c.status === 'active');

    // Build tree by parentId
    const rootCategories = activeCats.filter(c => !c.parentId);
    const buildTree = (parent) => {
      const children = activeCats.filter(c => c.parentId === parent.id);
      return {
        ...parent,
        children: children.map(child => buildTree(child))
      };
    };

    return rootCategories.map(root => buildTree(root));
  }, [categories]);

  // Get flat category tree (all levels)
  const getFlatCategoryTree = useCallback(() => {
    return getCategoryTree();
  }, [getCategoryTree]);

  // Get root categories (no parent)
  const getRootCategories = useCallback(() => {
    return categories.filter(c => !c.parentId && c.status === 'active');
  }, [categories]);

  // Get child categories
  const getChildCategories = useCallback((parentId) => {
    return categories.filter(c => c.parentId === parentId && c.status === 'active');
  }, [categories]);

  // Create a new category
  const createCategory = useCallback((categoryData) => {
    const newId = Math.max(...categories.map(c => c.id), 0) + 1;
    const slug = categoryData.slug || categoryData.name.toLowerCase().replace(/\s+/g, '-');
    const newCategory = {
      id: newId,
      name: categoryData.name,
      slug,
      code: categoryData.code || slug.toUpperCase(),
      description: categoryData.description || '',
      parentId: categoryData.parentId || null,
      icon: categoryData.icon || '',
      image: categoryData.image || '',
      sortOrder: categoryData.sortOrder || 0,
      status: categoryData.status || 'active',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    setCategories(prev => [...prev, newCategory]);
    database.categories.push(newCategory);
    return newCategory;
  }, [categories]);

  // Update a category
  const updateCategory = useCallback((id, updates) => {
    setCategories(prev => prev.map(c =>
      c.id === id ? { ...c, ...updates, updatedAt: new Date().toISOString() } : c
    ));
    const index = database.categories.findIndex(c => c.id === id);
    if (index !== -1) {
      database.categories[index] = {
        ...database.categories[index],
        ...updates,
        updatedAt: new Date().toISOString()
      };
    }
  }, []);

  // Delete (deactivate) a category
  const deleteCategory = useCallback((id) => {
    updateCategory(id, { status: 'inactive' });
    // Also deactivate children
    const children = categories.filter(c => c.parentId === id);
    children.forEach(child => {
      updateCategory(child.id, { status: 'inactive' });
    });
  }, [categories, updateCategory]);

  // Permanently delete a category
  const permanentlyDeleteCategory = useCallback((id) => {
    setCategories(prev => prev.filter(c => c.id !== id));
    const index = database.categories.findIndex(c => c.id === id);
    if (index !== -1) {
      database.categories.splice(index, 1);
    }
  }, []);

  // Toggle category status
  const toggleCategoryStatus = useCallback((id) => {
    const category = categories.find(c => c.id === id);
    if (!category) return;
    const newStatus = category.status === 'active' ? 'inactive' : 'active';
    updateCategory(id, { status: newStatus });
  }, [categories, updateCategory]);

  // Get category with product count
  const getCategoryWithProductCount = useCallback(() => {
    return categories.map(category => {
      // Count products in this category and its children
      const childIds = categories
        .filter(c => c.parentId === category.id)
        .map(c => c.id);
      const allIds = [category.id, ...childIds];
      const productCount = (database.products || []).filter(
        p => allIds.includes(p.categoryId) && p.status === 'published'
      ).length;
      return {
        ...category,
        productCount
      };
    });
  }, [categories]);

  // Get category by id with product count
  const getCategoryByIdWithCount = useCallback((id) => {
    const category = categories.find(c => c.id === id);
    if (!category) return null;
    const childIds = categories
      .filter(c => c.parentId === category.id)
      .map(c => c.id);
    const allIds = [category.id, ...childIds];
    const productCount = (database.products || []).filter(
      p => allIds.includes(p.categoryId) && p.status === 'published'
    ).length;
    return { ...category, productCount };
  }, [categories]);

  // Get category statistics
  const getCategoryStats = useCallback(() => {
    return {
      total: categories.length,
      active: categories.filter(c => c.status === 'active').length,
      inactive: categories.filter(c => c.status === 'inactive').length,
      totalProducts: (database.products || []).filter(p => p.status === 'published').length
    };
  }, [categories]);

  return (
    <CategoryContext.Provider value={{
      categories,
      getAllCategories,
      getCategoryById,
      getCategoryByCode,
      getCategoryBySlug,
      getActiveCategories,
      getCategoryTree,
      getFlatCategoryTree,
      getRootCategories,
      getChildCategories,
      createCategory,
      updateCategory,
      deleteCategory,
      permanentlyDeleteCategory,
      toggleCategoryStatus,
      getCategoryWithProductCount,
      getCategoryByIdWithCount,
      getCategoryStats
    }}>
      {children}
    </CategoryContext.Provider>
  );
};

export const useCategories = () => {
  const context = useContext(CategoryContext);
  if (!context) {
    throw new Error('useCategories must be used within CategoryProvider');
  }
  return context;
};
