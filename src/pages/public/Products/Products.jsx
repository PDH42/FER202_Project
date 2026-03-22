import React, { useState, useMemo, useRef, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { useProducts } from '../../../context/ProductContext';
import ProductCardWithVariants from './ProductCardWithVariants';
import './Products.css';

const SORT_OPTIONS = [
  { value: 'newest', label: 'Mới nhất', icon: '✨' },
  { value: 'price-asc', label: 'Giá thấp → cao', icon: '↑' },
  { value: 'price-desc', label: 'Giá cao → thấp', icon: '↓' },
  { value: 'bestseller', label: 'Bán chạy nhất', icon: '🔥' },
  { value: 'rating', label: 'Đánh giá cao', icon: '⭐' },
  { value: 'name-asc', label: 'Tên A → Z', icon: '🔤' },
];

const VIEW_MODES = [
  { key: 'grid', cols: 3, icon: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="3" y="3" width="7" height="7" rx="1"/>
      <rect x="14" y="3" width="7" height="7" rx="1"/>
      <rect x="3" y="14" width="7" height="7" rx="1"/>
      <rect x="14" y="14" width="7" height="7" rx="1"/>
    </svg>
  )},
  { key: 'compact', cols: 4, icon: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="3" y="3" width="4" height="4" rx="0.5"/>
      <rect x="10" y="3" width="4" height="4" rx="0.5"/>
      <rect x="17" y="3" width="4" height="4" rx="0.5"/>
      <rect x="3" y="10" width="4" height="4" rx="0.5"/>
      <rect x="10" y="10" width="4" height="4" rx="0.5"/>
      <rect x="17" y="10" width="4" height="4" rx="0.5"/>
      <rect x="3" y="17" width="4" height="4" rx="0.5"/>
      <rect x="10" y="17" width="4" height="4" rx="0.5"/>
      <rect x="17" y="17" width="4" height="4" rx="0.5"/>
    </svg>
  )},
];

// Map category slug from URL to categoryId
const CATEGORY_SLUG_MAP = {
  'gaming': 1,
  'ultrabook': 2,
  'business': 3,
  'pro': 4,
  'creator': 5,
  'student': 6,
};

const Products = () => {
  const { products, brands, categories, productVariants } = useProducts();
  const [searchParams] = useSearchParams();
  const categoryParam = searchParams.get('category');
  const searchParam = searchParams.get('search');
  const sidebarRef = useRef(null);

  const [selectedBrands, setSelectedBrands] = useState([]);
  const [selectedCategories, setSelectedCategories] = useState(() => {
    if (!categoryParam) return [];
    // If it's a number, use it directly
    const num = parseInt(categoryParam);
    if (!isNaN(num)) return [num];
    // Otherwise map slug to id
    const mappedId = CATEGORY_SLUG_MAP[categoryParam.toLowerCase()];
    return mappedId ? [mappedId] : [];
  });
  const [priceMin, setPriceMin] = useState('');
  const [priceMax, setPriceMax] = useState('');
  const [sortBy, setSortBy] = useState('newest');
  const [searchQuery, setSearchQuery] = useState(searchParam || '');
  const [currentPage, setCurrentPage] = useState(1);
  const [showInStock, setShowInStock] = useState(false);
  const [showSidebar, setShowSidebar] = useState(false);
  const [viewMode, setViewMode] = useState('grid');
  const [sortDropdownOpen, setSortDropdownOpen] = useState(false);
  const [expandedSections, setExpandedSections] = useState({
    category: true,
    brand: true,
    price: true,
  });

  const ITEMS_PER_PAGE = viewMode === 'compact' ? 16 : 12;

  const getBrandName = (brandId) => {
    const b = brands.find(b => b.id === brandId);
    return b ? b.name : '';
  };

  const getCategoryName = (catId) => {
    const c = categories.find(c => c.id === catId);
    return c ? c.name : '';
  };

  const getCategoryCount = (catId) => products.filter(p => p.categoryId === catId).length;
  const getBrandCount = (brandId) => products.filter(p => p.brandId === brandId).length;

  // Price range from all products
  const priceRange = useMemo(() => {
    let min = Infinity, max = 0;
    products.forEach(p => {
      const variants = productVariants.filter(v => v.productId === p.id);
      const v = variants.find(vv => vv.isDefault) || variants[0];
      if (v?.price) {
        min = Math.min(min, v.price);
        max = Math.max(max, v.price);
      }
    });
    return { min: min === Infinity ? 0 : min, max };
  }, [products, productVariants]);

  // Auto-fill price inputs from range
  useEffect(() => {
    if (!priceMin && priceRange.min > 0) setPriceMin(priceRange.min);
    if (!priceMax && priceRange.max > 0) setPriceMax(priceRange.max);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const filteredProducts = useMemo(() => {
    let result = [...products];
    result = result.filter(p => p.status === 'published' || p.status === 'active');

    if (searchQuery) {
      const lowerQuery = searchQuery.toLowerCase();
      result = result.filter(p => {
        const brand = brands.find(b => b.id === p.brandId);
        const brandName = brand ? brand.name : '';
        return p.name.toLowerCase().includes(lowerQuery) ||
          brandName.toLowerCase().includes(lowerQuery) ||
          (p.description || '').toLowerCase().includes(lowerQuery);
      });
    }

    if (selectedBrands.length > 0) {
      result = result.filter(p => selectedBrands.includes(p.brandId));
    }

    if (selectedCategories.length > 0) {
      result = result.filter(p => selectedCategories.includes(p.categoryId));
    }

    if (priceMin || priceMax) {
      result = result.filter(p => {
        const variants = productVariants.filter(v => v.productId === p.id);
        const variant = variants.find(vv => vv.isDefault) || variants[0];
        const price = variant ? variant.price : 0;
        if (priceMin && price < Number(priceMin)) return false;
        if (priceMax && price > Number(priceMax)) return false;
        return true;
      });
    }

    if (showInStock) {
      result = result.filter(p => {
        const variants = productVariants.filter(v => v.productId === p.id);
        return variants.reduce((sum, v) => sum + (v.availableQuantity || 0), 0) > 0;
      });
    }

    switch (sortBy) {
      case 'price-asc':
        result.sort((a, b) => {
          const va = productVariants.filter(v => v.productId === a.id).find(vv => vv.isDefault) || productVariants.filter(v => v.productId === a.id)[0];
          const vb = productVariants.filter(v => v.productId === b.id).find(vv => vv.isDefault) || productVariants.filter(v => v.productId === b.id)[0];
          return (va?.price || 0) - (vb?.price || 0);
        });
        break;
      case 'price-desc':
        result.sort((a, b) => {
          const va = productVariants.filter(v => v.productId === a.id).find(vv => vv.isDefault) || productVariants.filter(v => v.productId === a.id)[0];
          const vb = productVariants.filter(v => v.productId === b.id).find(vv => vv.isDefault) || productVariants.filter(v => v.productId === b.id)[0];
          return (vb?.price || 0) - (va?.price || 0);
        });
        break;
      case 'name-asc':
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'bestseller':
        result.sort((a, b) => (b.soldCount || 0) - (a.soldCount || 0));
        break;
      case 'rating':
        result.sort((a, b) => (b.averageRating || 0) - (a.averageRating || 0));
        break;
      case 'newest':
      default:
        result.sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));
        break;
    }

    return result;
  }, [products, brands, productVariants, selectedBrands, selectedCategories, priceMin, priceMax, sortBy, searchQuery, showInStock]);

  const totalPages = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE);
  const paginatedProducts = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredProducts.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredProducts, currentPage, ITEMS_PER_PAGE]);

  // Reset page when filters change
  useEffect(() => { setCurrentPage(1); }, [selectedBrands, selectedCategories, priceMin, priceMax, sortBy, searchQuery, showInStock]);

  const resetFilters = () => {
    setSelectedBrands([]);
    const num = parseInt(categoryParam);
    setSelectedCategories(!categoryParam ? [] : (!isNaN(num) ? [num] : (CATEGORY_SLUG_MAP[categoryParam.toLowerCase()] ? [CATEGORY_SLUG_MAP[categoryParam.toLowerCase()]] : [])));
    setPriceMin(priceRange.min);
    setPriceMax(priceRange.max);
    setSearchQuery('');
    setShowInStock(false);
  };

  const handleBrandToggle = (brandId) => {
    setSelectedBrands(prev =>
      prev.includes(brandId) ? prev.filter(b => b !== brandId) : [...prev, brandId]
    );
  };

  const handleCategoryToggle = (catId) => {
    setSelectedCategories(prev =>
      prev.includes(catId) ? prev.filter(c => c !== catId) : [...prev, catId]
    );
  };

  const removeFilter = (type, value) => {
    if (type === 'brand') setSelectedBrands(prev => prev.filter(b => b !== value));
    else if (type === 'category') setSelectedCategories(prev => prev.filter(c => c !== value));
    else if (type === 'search') setSearchQuery('');
    else if (type === 'priceMin') setPriceMin('');
    else if (type === 'priceMax') setPriceMax('');
    else if (type === 'inStock') setShowInStock(false);
  };

  const formatPriceShort = (price) => {
    if (price >= 1e6) return `${(price / 1e6).toFixed(1)}Tr`;
    if (price >= 1e3) return `${(price / 1e3).toFixed(0)}K`;
    return price.toString();
  };

  const activeFilters = [];
  if (searchQuery) activeFilters.push({ type: 'search', label: `"${searchQuery}"` });
  selectedCategories.forEach(c => activeFilters.push({ type: 'category', value: c, label: getCategoryName(c) }));
  selectedBrands.forEach(b => activeFilters.push({ type: 'brand', value: b, label: getBrandName(b) }));
  if (priceMin || priceMax) {
    const label = `${priceMin ? formatPriceShort(Number(priceMin)) : '0'} - ${priceMax ? formatPriceShort(Number(priceMax)) : formatPriceShort(priceRange.max)}`;
    activeFilters.push({ type: 'priceRange', label });
  }
  if (showInStock) activeFilters.push({ type: 'inStock', label: 'Còn hàng' });

  const getPageNumbers = () => {
    const pages = [];
    const maxVisible = 5;
    if (totalPages <= maxVisible) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      if (currentPage <= 3) {
        for (let i = 1; i <= 4; i++) pages.push(i);
        pages.push('...');
        pages.push(totalPages);
      } else if (currentPage >= totalPages - 2) {
        pages.push(1);
        pages.push('...');
        for (let i = totalPages - 3; i <= totalPages; i++) pages.push(i);
      } else {
        pages.push(1);
        pages.push('...');
        for (let i = currentPage - 1; i <= currentPage + 1; i++) pages.push(i);
        pages.push('...');
        pages.push(totalPages);
      }
    }
    return pages;
  };

  const toggleSection = (section) => {
    setExpandedSections(prev => ({ ...prev, [section]: !prev[section] }));
  };

  // Close sidebar on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (showSidebar && sidebarRef.current && !sidebarRef.current.contains(e.target)) {
        const toggleBtn = document.querySelector('.mobile-filter-toggle');
        if (toggleBtn && !toggleBtn.contains(e.target)) {
          setShowSidebar(false);
        }
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [showSidebar]);

  const currentSortLabel = SORT_OPTIONS.find(o => o.value === sortBy)?.label || 'Mới nhất';
  const currentView = VIEW_MODES.find(v => v.key === viewMode) || VIEW_MODES[0];
  const gridCols = currentView.cols;

  return (
    <div className="products-page">
      {/* Hero Header */}
      <div className="products-hero">
        <div className="hero-bg">
          <div className="hero-orb hero-orb-1"></div>
          <div className="hero-orb hero-orb-2"></div>
          <div className="hero-grid-pattern"></div>
        </div>
        <div className="hero-content">
          <div className="hero-breadcrumb">
            <Link to="/">Trang chủ</Link>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="9 18 15 12 9 6"/></svg>
            <span>Sản phẩm</span>
          </div>
          <h1 className="hero-title">
            {selectedCategories.length === 1
              ? getCategoryName(selectedCategories[0])
              : 'Khám phá sản phẩm'}
          </h1>
          <p className="hero-subtitle">
            {filteredProducts.length.toLocaleString('vi-VN')} sản phẩm
            {activeFilters.length > 0 ? ' · Đã lọc' : ''}
          </p>
        </div>
      </div>

      {/* Category Quick Filters */}
      {categories.length > 0 && (
        <div className="category-strip">
          <div className="category-strip-inner">
            <button
              className={`category-pill ${selectedCategories.length === 0 ? 'active' : ''}`}
              onClick={() => { setSelectedCategories([]); setCurrentPage(1); }}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16">
                <rect x="3" y="3" width="7" height="7" rx="1"/>
                <rect x="14" y="3" width="7" height="7" rx="1"/>
                <rect x="3" y="14" width="7" height="7" rx="1"/>
                <rect x="14" y="14" width="7" height="7" rx="1"/>
              </svg>
              Tất cả
            </button>
            {categories.map(cat => (
              <button
                key={cat.id}
                className={`category-pill ${selectedCategories.includes(cat.id) ? 'active' : ''}`}
                onClick={() => handleCategoryToggle(cat.id)}
              >
                {cat.name}
                <span className="pill-count">{getCategoryCount(cat.id)}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Active Filter Chips */}
      {activeFilters.length > 0 && (
        <div className="active-filters-bar">
          <div className="afb-inner">
            <div className="afb-left">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16">
                <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/>
              </svg>
              <span className="afb-label">Bộ lọc:</span>
              <div className="afb-chips">
                {activeFilters.map((filter, idx) => (
                  <button
                    key={idx}
                    className="afb-chip"
                    onClick={() => removeFilter(filter.type, filter.value)}
                  >
                    {filter.label}
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" width="12" height="12">
                      <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
                    </svg>
                  </button>
                ))}
              </div>
            </div>
            <button className="afb-clear-all" onClick={resetFilters}>
              Xóa tất cả
            </button>
          </div>
        </div>
      )}

      {/* Main Layout */}
      <div className="products-layout">
        {/* Sidebar */}
        <aside ref={sidebarRef} className={`filter-sidebar ${showSidebar ? 'sidebar-open' : ''}`}>
          <div className="sidebar-inner">
            <div className="sidebar-top">
              <h2 className="sidebar-title">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="18" height="18">
                  <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/>
                </svg>
                Bộ lọc
              </h2>
              <button className="sidebar-close-btn" onClick={() => setShowSidebar(false)}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="20" height="20">
                  <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
                </svg>
              </button>
            </div>

            {/* Search */}
            <div className="fs-section">
              <div className="fs-search-wrap">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16">
                  <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
                </svg>
                <input
                  type="text"
                  placeholder="Tìm sản phẩm..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="fs-search-input"
                />
                {searchQuery && (
                  <button className="fs-search-clear" onClick={() => setSearchQuery('')}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="14" height="14">
                      <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
                    </svg>
                  </button>
                )}
              </div>
            </div>

            {/* Categories */}
            <div className="fs-section">
              <button className="fs-section-header" onClick={() => toggleSection('category')}>
                <span className="fs-section-title">Danh mục</span>
                <svg className={`fs-chevron ${expandedSections.category ? 'open' : ''}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16">
                  <polyline points="6 9 12 15 18 9"/>
                </svg>
              </button>
              {expandedSections.category && (
                <div className="fs-options">
                  {categories.map(cat => (
                    <label key={cat.id} className={`fs-option ${selectedCategories.includes(cat.id) ? 'selected' : ''}`}>
                      <span className="fs-option-check">
                        {selectedCategories.includes(cat.id) && (
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" width="10" height="10">
                            <polyline points="20 6 9 17 4 12"/>
                          </svg>
                        )}
                      </span>
                      <input
                        type="checkbox"
                        checked={selectedCategories.includes(cat.id)}
                        onChange={() => handleCategoryToggle(cat.id)}
                      />
                      <span className="fs-option-label">{cat.name}</span>
                      <span className="fs-option-count">{getCategoryCount(cat.id)}</span>
                    </label>
                  ))}
                </div>
              )}
            </div>

            {/* Brands */}
            <div className="fs-section">
              <button className="fs-section-header" onClick={() => toggleSection('brand')}>
                <span className="fs-section-title">Thương hiệu</span>
                <svg className={`fs-chevron ${expandedSections.brand ? 'open' : ''}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16">
                  <polyline points="6 9 12 15 18 9"/>
                </svg>
              </button>
              {expandedSections.brand && (
                <div className="fs-options">
                  {brands.map(brand => (
                    <label key={brand.id} className={`fs-option ${selectedBrands.includes(brand.id) ? 'selected' : ''}`}>
                      <span className="fs-option-check">
                        {selectedBrands.includes(brand.id) && (
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" width="10" height="10">
                            <polyline points="20 6 9 17 4 12"/>
                          </svg>
                        )}
                      </span>
                      <input
                        type="checkbox"
                        checked={selectedBrands.includes(brand.id)}
                        onChange={() => handleBrandToggle(brand.id)}
                      />
                      <span className="fs-option-label">{brand.name}</span>
                      <span className="fs-option-count">{getBrandCount(brand.id)}</span>
                    </label>
                  ))}
                </div>
              )}
            </div>

            {/* Price Range */}
            <div className="fs-section">
              <button className="fs-section-header" onClick={() => toggleSection('price')}>
                <span className="fs-section-title">Khoảng giá</span>
                <svg className={`fs-chevron ${expandedSections.price ? 'open' : ''}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16">
                  <polyline points="6 9 12 15 18 9"/>
                </svg>
              </button>
              {expandedSections.price && (
                <div className="fs-price-body">
                  <div className="fs-price-display">
                    <span>{priceMin ? formatPriceShort(Number(priceMin)) : '0'}</span>
                    <div className="fs-price-line"></div>
                    <span>{priceMax ? formatPriceShort(Number(priceMax)) : formatPriceShort(priceRange.max)}</span>
                  </div>
                  <div className="fs-price-inputs">
                    <div className="fs-price-input-wrap">
                      <span className="fs-price-prefix">Từ</span>
                      <input
                        type="number"
                        value={priceMin}
                        onChange={(e) => { setPriceMin(e.target.value); }}
                        className="fs-price-input"
                        placeholder={priceRange.min.toString()}
                      />
                    </div>
                    <span className="fs-price-sep">—</span>
                    <div className="fs-price-input-wrap">
                      <span className="fs-price-prefix">Đến</span>
                      <input
                        type="number"
                        value={priceMax}
                        onChange={(e) => { setPriceMax(e.target.value); }}
                        className="fs-price-input"
                        placeholder={priceRange.max.toString()}
                      />
                    </div>
                  </div>
                  <div className="fs-price-presets">
                    {[
                      { min: 0, max: 15000000, label: 'Dưới 15Tr' },
                      { min: 15000000, max: 25000000, label: '15-25Tr' },
                      { min: 25000000, max: 50000000, label: '25-50Tr' },
                      { min: 50000000, max: '', label: 'Trên 50Tr' },
                    ].map((preset, i) => (
                      <button
                        key={i}
                        className={`fs-price-preset ${
                          priceMin === preset.min && priceMax === preset.max ? 'active' : ''
                        }`}
                        onClick={() => {
                          setPriceMin(preset.min || '');
                          setPriceMax(preset.max || '');
                        }}
                      >
                        {preset.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Availability */}
            <div className="fs-section">
              <label className={`fs-option single ${showInStock ? 'selected' : ''}`}>
                <span className="fs-option-check">
                  {showInStock && (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" width="10" height="10">
                      <polyline points="20 6 9 17 4 12"/>
                    </svg>
                  )}
                </span>
                <input
                  type="checkbox"
                  checked={showInStock}
                  onChange={(e) => setShowInStock(e.target.checked)}
                />
                <span className="fs-option-label">Chỉ hiển thị còn hàng</span>
              </label>
            </div>

            {/* Reset */}
            <button className="fs-reset-btn" onClick={resetFilters}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="15" height="15">
                <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/>
                <path d="M3 3v5h5"/>
              </svg>
              Đặt lại bộ lọc
            </button>
          </div>
        </aside>

        {/* Mobile overlay */}
        {showSidebar && <div className="sidebar-mobile-overlay" onClick={() => setShowSidebar(false)} />}

        {/* Main Content */}
        <main className="products-main">
          {/* Toolbar */}
          <div className="products-toolbar">
            <div className="toolbar-left">
              <button className="mobile-filter-btn" onClick={() => setShowSidebar(true)}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="18" height="18">
                  <line x1="4" y1="6" x2="20" y2="6"/>
                  <line x1="4" y1="12" x2="14" y2="12"/>
                  <line x1="4" y1="18" x2="10" y2="18"/>
                </svg>
                Bộ lọc
                {activeFilters.length > 0 && <span className="filter-badge">{activeFilters.length}</span>}
              </button>

              <div className="toolbar-stats">
                <span className="stats-count">
                  <strong>{filteredProducts.length.toLocaleString('vi-VN')}</strong> sản phẩm
                </span>
              </div>
            </div>

            <div className="toolbar-right">
              {/* Sort */}
              <div className="sort-dropdown-wrap">
                <button
                  className="sort-dropdown-btn"
                  onClick={() => setSortDropdownOpen(!sortDropdownOpen)}
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16">
                    <line x1="4" y1="6" x2="20" y2="6"/>
                    <line x1="4" y1="12" x2="14" y2="12"/>
                    <line x1="4" y1="18" x2="10" y2="18"/>
                  </svg>
                  <span>{currentSortLabel}</span>
                  <svg className={`dropdown-arrow ${sortDropdownOpen ? 'open' : ''}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="14" height="14">
                    <polyline points="6 9 12 15 18 9"/>
                  </svg>
                </button>
                {sortDropdownOpen && (
                  <div className="sort-dropdown-menu">
                    {SORT_OPTIONS.map(opt => (
                      <button
                        key={opt.value}
                        className={`sort-menu-item ${sortBy === opt.value ? 'active' : ''}`}
                        onClick={() => { setSortBy(opt.value); setSortDropdownOpen(false); }}
                      >
                        <span className="sort-icon">{opt.icon}</span>
                        {opt.label}
                        {sortBy === opt.value && (
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" width="14" height="14" className="sort-check">
                            <polyline points="20 6 9 17 4 12"/>
                          </svg>
                        )}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* View Toggle */}
              <div className="view-toggle">
                {VIEW_MODES.map(mode => (
                  <button
                    key={mode.key}
                    className={`view-btn ${viewMode === mode.key ? 'active' : ''}`}
                    onClick={() => setViewMode(mode.key)}
                    title={mode.key === 'grid' ? 'Lưới' : 'Nhỏ gọn'}
                  >
                    {mode.icon}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Product Grid */}
          {paginatedProducts.length > 0 ? (
            <>
              <div className={`products-grid view-${viewMode}`} style={{ '--grid-cols': gridCols }}>
                {paginatedProducts.map(product => (
                  <ProductCardWithVariants key={product.id} product={product} />
                ))}
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="pagination-wrap">
                  <div className="pagination">
                    <button
                      className="page-btn page-nav"
                      disabled={currentPage === 1}
                      onClick={() => setCurrentPage(p => p - 1)}
                    >
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="18" height="18">
                        <path d="M15 18l-6-6 6-6"/>
                      </svg>
                    </button>

                    <div className="page-numbers">
                      {getPageNumbers().map((page, idx) => (
                        page === '...' ? (
                          <span key={`ellipsis-${idx}`} className="page-ellipsis">···</span>
                        ) : (
                          <button
                            key={page}
                            className={`page-num ${currentPage === page ? 'active' : ''}`}
                            onClick={() => setCurrentPage(page)}
                          >
                            {page}
                          </button>
                        )
                      ))}
                    </div>

                    <button
                      className="page-btn page-nav"
                      disabled={currentPage === totalPages}
                      onClick={() => setCurrentPage(p => p + 1)}
                    >
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="18" height="18">
                        <path d="M9 18l6-6-6-6"/>
                      </svg>
                    </button>
                  </div>

                  <div className="pagination-info">
                    Trang {currentPage} / {totalPages}
                    · {(currentPage - 1) * ITEMS_PER_PAGE + 1}–{Math.min(currentPage * ITEMS_PER_PAGE, filteredProducts.length)} trong {filteredProducts.length.toLocaleString('vi-VN')} sản phẩm
                  </div>
                </div>
              )}
            </>
          ) : (
            <div className="empty-state">
              <div className="empty-illustration">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" width="80" height="80">
                  <circle cx="11" cy="11" r="8"/>
                  <path d="m21 21-4.35-4.35"/>
                  <path d="M8 11h6M11 8v6" strokeWidth="1.5"/>
                </svg>
              </div>
              <h3 className="empty-title">Không tìm thấy sản phẩm nào</h3>
              <p className="empty-desc">Thử điều chỉnh bộ lọc hoặc từ khóa tìm kiếm để có kết quả tốt hơn</p>
              <button className="empty-reset-btn" onClick={resetFilters}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16">
                  <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/>
                  <path d="M3 3v5h5"/>
                </svg>
                Xóa tất cả bộ lọc
              </button>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default Products;
