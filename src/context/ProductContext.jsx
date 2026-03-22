import React, { createContext, useContext, useState, useCallback } from 'react';
import database from '../data/database.json';

const ProductContext = createContext();

export const ProductProvider = ({ children }) => {
  const [products, setProducts] = useState(() => database.products || []);
  const [brands] = useState(() => database.brands || []);
  const [categories] = useState(() => database.categories || []);
  const [productVariants] = useState(() => database.productVariants || []);
  const [productSpecifications] = useState(() => database.productSpecifications || []);
  const [productImages] = useState(() => database.productImages || []);

  // Get product by id with variants, specs, and images attached
  const getProductById = useCallback((id) => {
    const product = products.find(p => p.id === id);
    if (!product) return null;

    const variants = productVariants.filter(v => v.productId === id);
    const specs = productSpecifications.find(s => s.productId === id) || null;
    const images = productImages.filter(i => i.productId === id);

    return {
      ...product,
      variants,
      specifications: specs,
      images
    };
  }, [products, productVariants, productSpecifications, productImages]);

  // Get product by slug
  const getProductBySlug = useCallback((slug) => {
    const product = products.find(p => p.slug === slug);
    if (!product) return null;

    const variants = productVariants.filter(v => v.productId === product.id);
    const specs = productSpecifications.find(s => s.productId === product.id) || null;
    const images = productImages.filter(i => i.productId === product.id);

    return {
      ...product,
      variants,
      specifications: specs,
      images
    };
  }, [products, productVariants, productSpecifications, productImages]);

  // Get products by categoryId
  const getProductsByCategory = useCallback((categoryId) => {
    return products.filter(p => p.categoryId === categoryId && p.status === 'published');
  }, [products]);

  // Get products by brandId
  const getProductsByBrand = useCallback((brandId) => {
    return products.filter(p => p.brandId === brandId && p.status === 'published');
  }, [products]);

  // Search products by name, brand, description
  const searchProducts = useCallback((query) => {
    const lowerQuery = query.toLowerCase();
    return products.filter(p => {
      if (p.status !== 'published') return false;
      const brand = brands.find(b => b.id === p.brandId);
      const brandName = brand ? brand.name.toLowerCase() : '';
      return (
        p.name.toLowerCase().includes(lowerQuery) ||
        brandName.includes(lowerQuery) ||
        (p.description && p.description.toLowerCase().includes(lowerQuery)) ||
        (p.shortDescription && p.shortDescription.toLowerCase().includes(lowerQuery))
      );
    });
  }, [products, brands]);

  // Filter products by multiple criteria
  const filterProducts = useCallback((filters = {}) => {
    return products.filter(p => {
      if (p.status !== 'published' && filters.status !== 'draft') return false;
      if (filters.brandId?.length && !filters.brandId.includes(p.brandId)) return false;
      if (filters.categoryId?.length && !filters.categoryId.includes(p.categoryId)) return false;

      // Filter by price using default variant price
      const defaultVariant = productVariants.find(v => v.productId === p.id && v.isDefault);
      const variant = defaultVariant || productVariants.find(v => v.productId === p.id);
      const price = variant ? variant.price : 0;

      if (filters.priceMin && price < filters.priceMin) return false;
      if (filters.priceMax && price > filters.priceMax) return false;
      if (filters.isFeatured && !p.isFeatured) return false;
      if (filters.isVisible && !p.isVisible) return false;
      if (filters.status && p.status !== filters.status) return false;
      return true;
    });
  }, [products, productVariants]);

  // Get featured products (isFeatured=true, limit 8)
  const getFeaturedProducts = useCallback(() => {
    return products
      .filter(p => p.isFeatured && p.status === 'published')
      .slice(0, 8);
  }, [products]);

  // Get new products (isNew=true, limit 8)
  const getNewProducts = useCallback(() => {
    return products
      .filter(p => p.isNew && p.status === 'published')
      .slice(0, 8);
  }, [products]);

  // Get best selling products (sort by soldCount desc, limit 8)
  const getBestSellingProducts = useCallback(() => {
    return products
      .filter(p => p.status === 'published')
      .sort((a, b) => (b.soldCount || 0) - (a.soldCount || 0))
      .slice(0, 8);
  }, [products]);

  // Get related products (same category, exclude self)
  const getRelatedProducts = useCallback((productId, limit = 4) => {
    const product = products.find(p => p.id === productId);
    if (!product) return [];

    return products
      .filter(p => p.id !== productId && p.categoryId === product.categoryId && p.status === 'published')
      .slice(0, limit);
  }, [products]);

  // Get products by array of ids
  const getProductsByIds = useCallback((ids) => {
    return products.filter(p => ids.includes(p.id));
  }, [products]);

  // Admin: Add product
  const addProduct = useCallback((productData) => {
    const newId = Math.max(...products.map(p => p.id), 0) + 1;
    const newProduct = {
      ...productData,
      id: newId,
      averageRating: 0,
      reviewCount: 0,
      viewCount: 0,
      soldCount: 0,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    setProducts(prev => [...prev, newProduct]);
    database.products.push(newProduct);
    return newProduct;
  }, [products]);

  // Admin: Update product
  const updateProduct = useCallback((id, updates) => {
    setProducts(prev => prev.map(p =>
      p.id === id ? { ...p, ...updates, updatedAt: new Date().toISOString() } : p
    ));
    const index = database.products.findIndex(p => p.id === id);
    if (index !== -1) {
      database.products[index] = { ...database.products[index], ...updates, updatedAt: new Date().toISOString() };
    }
  }, []);

  // Admin: Delete product
  const deleteProduct = useCallback((id) => {
    setProducts(prev => prev.filter(p => p.id !== id));
    const index = database.products.findIndex(p => p.id === id);
    if (index !== -1) {
      database.products.splice(index, 1);
    }
  }, []);

  // Variant CRUD
  const addVariant = useCallback((variantData) => {
    const newId = Math.max(...productVariants.map(v => v.id), 0) + 1;
    const newVariant = {
      ...variantData,
      id: newId,
      soldQuantity: 0,
      status: variantData.status || 'active',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    database.productVariants.push(newVariant);
    return newVariant;
  }, [productVariants]);

  const updateVariant = useCallback((id, updates) => {
    const index = database.productVariants.findIndex(v => v.id === id);
    if (index !== -1) {
      database.productVariants[index] = {
        ...database.productVariants[index],
        ...updates,
        updatedAt: new Date().toISOString()
      };
    }
  }, []);

  const deleteVariant = useCallback((id) => {
    const index = database.productVariants.findIndex(v => v.id === id);
    if (index !== -1) {
      database.productVariants.splice(index, 1);
    }
  }, []);

  // Category helpers
  const getCategoryById = useCallback((id) => {
    return categories.find(c => c.id === id);
  }, [categories]);

  const getCategoryByCode = useCallback((code) => {
    return categories.find(c => c.code === code);
  }, [categories]);

  const getCategoryBySlug = useCallback((slug) => {
    return categories.find(c => c.slug === slug);
  }, [categories]);

  // Brand helpers
  const getBrandById = useCallback((id) => {
    return brands.find(b => b.id === id);
  }, [brands]);

  const getBrandByCode = useCallback((code) => {
    return brands.find(b => b.code === code);
  }, [brands]);

  const getBrandBySlug = useCallback((slug) => {
    return brands.find(b => b.slug === slug);
  }, [brands]);

  // Get product stats
  const getProductStats = useCallback(() => {
    return {
      total: products.length,
      published: products.filter(p => p.status === 'published').length,
      draft: products.filter(p => p.status === 'draft').length,
      hidden: products.filter(p => p.status === 'hidden').length,
      outOfStock: products.filter(p => {
        const variants = productVariants.filter(v => v.productId === p.id);
        return variants.length > 0 && variants.every(v => v.availableQuantity <= 0);
      }).length,
      lowStock: products.filter(p => {
        const variants = productVariants.filter(v => v.productId === p.id);
        return variants.some(v => v.availableQuantity > 0 && v.availableQuantity <= 5);
      }).length
    };
  }, [products, productVariants]);

  // Increment view count
  const incrementViewCount = useCallback((productId) => {
    const product = products.find(p => p.id === productId);
    if (product) {
      const newCount = (product.viewCount || 0) + 1;
      updateProduct(productId, { viewCount: newCount });
    }
  }, [products, updateProduct]);

  return (
    <ProductContext.Provider value={{
      // Products
      products,
      getProductById,
      getProductBySlug,
      getProductsByCategory,
      getProductsByBrand,
      searchProducts,
      filterProducts,
      getFeaturedProducts,
      getNewProducts,
      getBestSellingProducts,
      getRelatedProducts,
      getProductsByIds,
      addProduct,
      updateProduct,
      deleteProduct,
      getProductStats,
      incrementViewCount,

      // Categories
      categories,
      getCategoryById,
      getCategoryByCode,
      getCategoryBySlug,

      // Brands
      brands,
      getBrandById,
      getBrandByCode,
      getBrandBySlug,

      // Variants
      productVariants,
      getVariantById: (id) => productVariants.find(v => v.id === id),
      getVariantsByProductId: (pid) => productVariants.filter(v => v.productId === pid),
      addVariant,
      updateVariant,
      deleteVariant,

      // Specifications
      productSpecifications,
      getSpecificationsByProductId: (pid) => productSpecifications.find(s => s.productId === pid),

      // Images
      productImages,
      getImagesByProductId: (pid) => productImages.filter(i => i.productId === pid)
    }}>
      {children}
    </ProductContext.Provider>
  );
};

export const useProducts = () => {
  const context = useContext(ProductContext);
  if (!context) {
    throw new Error('useProducts must be used within ProductProvider');
  }
  return context;
};
