import React, { useState, useMemo, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useProducts } from '../../../context/ProductContext';
import { useCart } from '../../../context/CartContext';
import { useWishlist } from '../../../context/WishlistContext';
import { useReview } from '../../../context/ReviewContext';
import { useAuth } from '../../../context/AuthContext';
import { useToast } from '../../../context/ToastContext';
import ProductCard from '../../../components/ProductCard/ProductCard';
import database from '../../../data/database.json';
import './ProductDetail.css';

const ProductDetail = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { products, getRelatedProducts, getBrandById, getCategoryById } = useProducts();
  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const { getReviewsByProductId, getAverageRating } = useReview();
  const { isAuthenticated } = useAuth();
  const toast = useToast();

  const [selectedVariant, setSelectedVariant] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('description');
  const [mainImage, setMainImage] = useState(null);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewTitle, setReviewTitle] = useState('');
  const [reviewComment, setReviewComment] = useState('');
  const [showReviewForm, setShowReviewForm] = useState(false);

  // Find product by slug (slug is the product name converted to slug, or id)
  const product = useMemo(() => {
    // Try to find by slug
    let found = products.find(p => p.slug === slug || p.name.toLowerCase().replace(/\s+/g, '-') === slug);
    // If not found, try by id
    if (!found) {
      const numId = Number(slug);
      if (!isNaN(numId)) {
        found = products.find(p => p.id === numId);
      }
    }
    return found || null;
  }, [products, slug]);

  // Get variants for this product
  const variants = useMemo(() => {
    if (!product) return [];
    return database.productVariants.filter(v => v.productId === product.id);
  }, [product]);

  // Get specifications for selected variant
  const specifications = useMemo(() => {
    if (!product) return null;
    if (selectedVariant) {
      return database.productSpecifications.find(s => s.variantId === selectedVariant.id);
    }
    const firstVariant = variants[0];
    if (firstVariant) {
      return database.productSpecifications.find(s => s.variantId === firstVariant.id);
    }
    return database.productSpecifications.find(s => s.productId === product.id);
  }, [selectedVariant, variants, product]);

  // Get images for this product
  const images = useMemo(() => {
    if (!product) return [];
    return database.productImages.filter(img => img.productId === product.id);
  }, [product]);

  // Get reviews
  const reviews = useMemo(() => {
    if (!product) return [];
    return getReviewsByProductId(product.id);
  }, [product, getReviewsByProductId]);

  // Get questions
  const questions = useMemo(() => {
    if (!product) return [];
    return database.productQuestions.filter(
      q => q.productId === product.id && q.status === 'answered'
    );
  }, [product]);

  // Related products
  const relatedProducts = useMemo(() => {
    if (!product) return [];
    return getRelatedProducts(product.id, 4);
  }, [product, getRelatedProducts]);

  // Set default variant
  useEffect(() => {
    if (variants.length > 0 && !selectedVariant) {
      const defaultVariant = variants.find(v => v.isDefault) || variants[0];
      setSelectedVariant(defaultVariant);
    }
  }, [variants, selectedVariant]);

  // Set main image
  useEffect(() => {
    if (images.length > 0) {
      setMainImage(images[0].imageUrl);
    } else if (product?.image) {
      setMainImage(product.image);
    }
  }, [images, product]);

  if (!product) {
    return (
      <div className="product-not-found">
        <div className="not-found-content">
          <div className="not-found-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <circle cx="12" cy="12" r="10"/>
              <path d="M12 8v4M12 16h.01"/>
            </svg>
          </div>
          <h2>Không tìm thấy sản phẩm</h2>
          <p>Sản phẩm bạn đang tìm kiếm không tồn tại hoặc đã bị xóa.</p>
          <button onClick={() => navigate('/products')} className="back-btn">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="18" height="18">
              <path d="M19 12H5M12 19l-7-7 7-7"/>
            </svg>
            Quay lại cửa hàng
          </button>
        </div>
      </div>
    );
  }

  const formatPrice = (price) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND',
      maximumFractionDigits: 0
    }).format(price);
  };

  const currentPrice = selectedVariant?.price || product.price;
  const currentOldPrice = selectedVariant?.oldPrice || product.oldPrice;
  const currentStock = selectedVariant?.availableQuantity ?? product.stock ?? 0;
  const isInStock = currentStock > 0;
  const inWishlist = isInWishlist(product.id);
  const discount = currentOldPrice ? Math.round(((currentOldPrice - currentPrice) / currentOldPrice) * 100) : 0;
  const averageRating = getAverageRating(product.id) || product.averageRating || 0;

  const handleAddToCart = () => {
    if (!isInStock) return;
    addToCart({
      productId: product.id,
      variantId: selectedVariant?.id,
      productName: selectedVariant?.name || product.name,
      variantName: selectedVariant?.name || 'Default',
      price: currentPrice,
      oldPrice: currentOldPrice || null,
      thumbnail: product.thumbnail || product.image,
      quantity,
      maxQuantity: currentStock,
      sku: selectedVariant?.sku || product.sku || ''
    });
    toast.success(`Đã thêm "${selectedVariant?.name || product.name}" vào giỏ hàng`);
  };

  const handleBuyNow = () => {
    if (!isInStock) return;
    addToCart({
      productId: product.id,
      variantId: selectedVariant?.id,
      productName: selectedVariant?.name || product.name,
      variantName: selectedVariant?.name || 'Default',
      price: currentPrice,
      oldPrice: currentOldPrice || null,
      thumbnail: product.thumbnail || product.image,
      quantity,
      maxQuantity: currentStock,
      sku: selectedVariant?.sku || product.sku || ''
    });
    navigate('/checkout');
  };

  const handleToggleWishlist = () => {
    toggleWishlist(product);
    if (!inWishlist) {
      toast.success(`Đã thêm "${product.name}" vào danh sách yêu thích`);
    }
  };

  const renderStars = (rating, interactive = false, size = 16) => {
    return [1, 2, 3, 4, 5].map(star => (
      <button
        key={star}
        className={`star ${star <= Math.round(rating) ? 'filled' : ''} ${interactive ? 'interactive' : ''}`}
        onClick={interactive ? () => setReviewRating(star) : undefined}
        style={{ fontSize: size }}
        type="button"
      >
        <svg viewBox="0 0 24 24" fill={star <= Math.round(rating) ? '#fbbf24' : 'none'} stroke="#fbbf24" strokeWidth="1.5" width={size} height={size}>
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
        </svg>
      </button>
    ));
  };

  const formatSpecKey = (key) => {
    const map = {
      'processor': 'CPU',
      'ram': 'RAM',
      'storage': 'Ổ cứng',
      'screen': 'Màn hình',
      'graphicsCard': 'Card đồ họa',
      'battery': 'Pin',
      'weight': 'Trọng lượng',
      'os': 'Hệ điều hành',
      'color': 'Màu sắc',
      'ports': 'Cổng kết nối',
      'warranty': 'Bảo hành',
      'dimensions': 'Kích thước',
    };
    return map[key] || key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase());
  };


  return (
    <div className="product-detail">
      {/* Breadcrumb */}
      <nav className="product-breadcrumb">
        <Link to="/">Trang chủ</Link>
        <span className="breadcrumb-sep">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="14" height="14">
            <polyline points="9 18 15 12 9 6"/>
          </svg>
        </span>
        <Link to="/products">Sản phẩm</Link>
        <span className="breadcrumb-sep">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="14" height="14">
            <polyline points="9 18 15 12 9 6"/>
          </svg>
        </span>
        <Link to={`/products?category=${product.categoryId}`}>{getCategoryById(product.categoryId)?.name}</Link>
        <span className="breadcrumb-sep">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="14" height="14">
            <polyline points="9 18 15 12 9 6"/>
          </svg>
        </span>
        <span className="breadcrumb-current">{product.name}</span>
      </nav>

      {/* Main Product Section */}
      <div className="product-main">
        {/* Image Gallery */}
        <div className="product-gallery">
          <div className="main-image-wrapper" onClick={() => setLightboxOpen(true)}>
            <img
              src={mainImage || product.image}
              alt={product.name}
              className="main-image"
            />
            {discount > 0 && (
              <span className="discount-badge">-{discount}%</span>
            )}
            {!isInStock && (
              <div className="out-of-stock-overlay">
                <span>Hết hàng</span>
              </div>
            )}
            <div className="image-zoom-hint">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="18" height="18">
                <circle cx="11" cy="11" r="8"/>
                <path d="m21 21-4.35-4.35"/>
                <line x1="11" y1="8" x2="11" y2="14"/>
                <line x1="8" y1="11" x2="14" y2="11"/>
              </svg>
              Phóng to
            </div>
          </div>

          {images.length > 1 && (
            <div className="thumbnail-strip">
              {images.map((img, idx) => (
                <button
                  key={img.id}
                  className={`thumbnail-btn ${mainImage === img.imageUrl ? 'active' : ''}`}
                  onClick={() => setMainImage(img.imageUrl)}
                >
                  <img src={img.imageUrl} alt={`Hình ${idx + 1}`} />
                </button>
              ))}
            </div>
          )}

          {images.length === 0 && product.image && (
            <div className="thumbnail-strip">
              <button className="thumbnail-btn active">
                <img src={product.image} alt={product.name} />
              </button>
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="product-info">
          <div className="product-badges">
            <span className="brand-badge">{getBrandById(product.brandId)?.name}</span>
            <span className="category-badge">{getCategoryById(product.categoryId)?.name}</span>
          </div>

          <h1 className="product-name">{product.name}</h1>

          <div className="product-rating-row">
            <div className="rating-stars">
              {renderStars(averageRating)}
            </div>
            <span className="rating-value">{Number(averageRating).toFixed(1)}</span>
            <span className="rating-divider">|</span>
            <a href="#reviews" className="review-link" onClick={(e) => { e.preventDefault(); setActiveTab('reviews'); }}>
              {reviews.length} đánh giá
            </a>
          </div>

          {/* Variant Selection */}
          {variants.length > 0 && (
            <div className="variant-section">
              <h3 className="variant-title">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16">
                  <rect x="2" y="3" width="20" height="14" rx="2"/>
                  <line x1="8" y1="21" x2="16" y2="21"/>
                  <line x1="12" y1="17" x2="12" y2="21"/>
                </svg>
                Cấu hình:
              </h3>
              <div className="variant-options">
                {variants.map(variant => (
                  <button
                    key={variant.id}
                    className={`variant-btn ${selectedVariant?.id === variant.id ? 'selected' : ''} ${variant.availableQuantity === 0 ? 'disabled' : ''}`}
                    onClick={() => setSelectedVariant(variant)}
                    disabled={variant.availableQuantity === 0}
                  >
                    <span className="variant-name">{variant.name}</span>
                    <span className="variant-price">
                      {variant.availableQuantity === 0 ? 'Hết hàng' : formatPrice(variant.price)}
                    </span>
                    {variant.availableQuantity > 0 && variant.availableQuantity <= 5 && (
                      <span className="variant-low-stock">Chỉ còn {variant.availableQuantity}</span>
                    )}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Price Section */}
          <div className="price-section">
            <div className="price-main">
              <span className="price-current">{formatPrice(currentPrice)}</span>
              {currentOldPrice && (
                <>
                  <span className="price-old">{formatPrice(currentOldPrice)}</span>
                  <span className="price-discount">-{discount}%</span>
                </>
              )}
            </div>
            {currentOldPrice && (
              <div className="price-save">
                Tiết kiệm {formatPrice(currentOldPrice - currentPrice)}
              </div>
            )}
          </div>

          {/* Stock Status */}
          <div className="stock-status">
            {isInStock ? (
              currentStock <= 5 ? (
                <span className="stock-low">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16">
                    <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>
                    <line x1="12" y1="9" x2="12" y2="13"/>
                    <line x1="12" y1="17" x2="12.01" y2="17"/>
                  </svg>
                  Chỉ còn {currentStock} sản phẩm - Đặt hàng ngay!
                </span>
              ) : (
                <span className="stock-in">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16">
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                    <polyline points="22 4 12 14.01 9 11.01"/>
                  </svg>
                  Còn hàng ({currentStock} sản phẩm)
                </span>
              )
            ) : (
              <span className="stock-out">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16">
                  <circle cx="12" cy="12" r="10"/>
                  <line x1="15" y1="9" x2="9" y2="15"/>
                  <line x1="9" y1="9" x2="15" y2="15"/>
                </svg>
                Hết hàng - Liên hệ để được báo khi có hàng
              </span>
            )}
          </div>

          {/* Short Description */}
          {product.shortDescription && (
            <p className="product-short-desc">{product.shortDescription}</p>
          )}

          {/* Quantity & Actions */}
          <div className="product-actions">
            <div className="quantity-group">
              <label className="quantity-label">Số lượng:</label>
              <div className="quantity-selector">
                <button
                  className="qty-btn"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  disabled={quantity <= 1}
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="18" height="18">
                    <line x1="5" y1="12" x2="19" y2="12"/>
                  </svg>
                </button>
                <input
                  type="number"
                  className="qty-input"
                  value={quantity}
                  min={1}
                  max={currentStock}
                  onChange={(e) => {
                    const val = Number(e.target.value);
                    if (val >= 1 && val <= currentStock) setQuantity(val);
                  }}
                />
                <button
                  className="qty-btn"
                  onClick={() => setQuantity(Math.min(currentStock, quantity + 1))}
                  disabled={quantity >= currentStock}
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="18" height="18">
                    <line x1="12" y1="5" x2="12" y2="19"/>
                    <line x1="5" y1="12" x2="19" y2="12"/>
                  </svg>
                </button>
              </div>
            </div>

            <div className="action-buttons">
              <button
                className="btn-add-cart"
                onClick={handleAddToCart}
                disabled={!isInStock}
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="20" height="20">
                  <circle cx="9" cy="21" r="1"/>
                  <circle cx="20" cy="21" r="1"/>
                  <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
                </svg>
                Thêm vào giỏ - {formatPrice(currentPrice * quantity)}
              </button>
              <button
                className="btn-buy-now"
                onClick={handleBuyNow}
                disabled={!isInStock}
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="20" height="20">
                  <rect x="1" y="3" width="15" height="13"/>
                  <polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/>
                  <circle cx="5.5" cy="18.5" r="2.5"/>
                  <circle cx="18.5" cy="18.5" r="2.5"/>
                </svg>
                Mua ngay
              </button>
              <button
                className={`btn-wishlist ${inWishlist ? 'active' : ''}`}
                onClick={handleToggleWishlist}
                title={inWishlist ? 'Xóa khỏi yêu thích' : 'Thêm vào yêu thích'}
              >
                <svg viewBox="0 0 24 24" fill={inWishlist ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" width="22" height="22">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                </svg>
              </button>
            </div>
          </div>

          {/* Features */}
          <div className="product-features">
            <div className="feature-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="18" height="18">
                <rect x="1" y="3" width="15" height="13"/>
                <polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/>
                <circle cx="5.5" cy="18.5" r="2.5"/>
                <circle cx="18.5" cy="18.5" r="2.5"/>
              </svg>
              Miễn phí vận chuyển
            </div>
            <div className="feature-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="18" height="18">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
              </svg>
              Bảo hành 12-36 tháng
            </div>
            <div className="feature-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="18" height="18">
                <polyline points="23 4 23 10 17 10"/>
                <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/>
              </svg>
              Đổi trả 7 ngày
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="product-tabs">
        <button
          className={`tab-btn ${activeTab === 'description' ? 'active' : ''}`}
          onClick={() => setActiveTab('description')}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
            <polyline points="14 2 14 8 20 8"/>
            <line x1="16" y1="13" x2="8" y2="13"/>
            <line x1="16" y1="17" x2="8" y2="17"/>
          </svg>
          Mô tả
        </button>
        <button
          className={`tab-btn ${activeTab === 'specs' ? 'active' : ''}`}
          onClick={() => setActiveTab('specs')}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16">
            <rect x="2" y="3" width="20" height="14" rx="2" ry="2"/>
            <line x1="8" y1="21" x2="16" y2="21"/>
            <line x1="12" y1="17" x2="12" y2="21"/>
          </svg>
          Thông số kỹ thuật
        </button>
        <button
          className={`tab-btn ${activeTab === 'reviews' ? 'active' : ''}`}
          onClick={() => setActiveTab('reviews')}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16">
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
          </svg>
          Đánh giá ({reviews.length})
        </button>
        <button
          className={`tab-btn ${activeTab === 'questions' ? 'active' : ''}`}
          onClick={() => setActiveTab('questions')}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16">
            <circle cx="12" cy="12" r="10"/>
            <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/>
            <line x1="12" y1="17" x2="12.01" y2="17"/>
          </svg>
          Hỏi đáp ({questions.length})
        </button>
      </div>

      {/* Tab Content */}
      <div className="product-tab-content" id="reviews">
        {activeTab === 'description' && (
          <div className="tab-panel">
            <h2 className="panel-title">Mô tả sản phẩm</h2>
            <div className="product-description">
              {product.description || product.shortDescription ? (
                <p>{product.description || product.shortDescription}</p>
              ) : (
                <p>Chưa có mô tả cho sản phẩm này.</p>
              )}
            </div>
          </div>
        )}

        {activeTab === 'specs' && (
          <div className="tab-panel">
            <h2 className="panel-title">Thông số kỹ thuật</h2>
            {specifications ? (
              <div className="specs-table">
                {Object.entries(specifications)
                  .filter(([key]) => !['id', 'variantId', 'productId'].includes(key))
                  .map(([key, value]) => (
                    <div key={key} className="spec-row">
                      <span className="spec-key">{formatSpecKey(key)}</span>
                      <span className="spec-val">{String(value)}</span>
                    </div>
                  ))}
              </div>
            ) : (
              <div className="no-data-message">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="48" height="48">
                  <rect x="2" y="3" width="20" height="14" rx="2"/>
                  <line x1="8" y1="21" x2="16" y2="21"/>
                  <line x1="12" y1="17" x2="12" y2="21"/>
                </svg>
                <p>Chưa có thông số kỹ thuật cho sản phẩm này</p>
              </div>
            )}
          </div>
        )}

        {activeTab === 'reviews' && (
          <div className="tab-panel">
            <h2 className="panel-title">Đánh giá sản phẩm</h2>

            {/* Rating Summary */}
            <div className="rating-summary">
              <div className="rating-summary-left">
                <div className="rating-big">
                  <span className="rating-big-num">{Number(averageRating).toFixed(1)}</span>
                  <span className="rating-big-of">/ 5</span>
                </div>
                <div className="rating-big-stars">
                  {renderStars(averageRating, false, 24)}
                </div>
                <p className="rating-big-count">{reviews.length} đánh giá</p>
              </div>
            </div>

            {/* Write Review */}
            {isAuthenticated && !showReviewForm && (
              <button className="write-review-btn" onClick={() => setShowReviewForm(true)}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="18" height="18">
                  <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
                  <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
                </svg>
                Viết đánh giá
              </button>
            )}

            {showReviewForm && (
              <div className="review-form">
                <h3>Đánh giá của bạn</h3>
                <div className="review-form-rating">
                  <span>Chọn đánh giá:</span>
                  <div className="rating-interactive">{renderStars(reviewRating, true, 28)}</div>
                </div>
                <input
                  type="text"
                  placeholder="Tiêu đề đánh giá"
                  className="review-input"
                  value={reviewTitle}
                  onChange={(e) => setReviewTitle(e.target.value)}
                />
                <textarea
                  placeholder="Chia sẻ trải nghiệm của bạn về sản phẩm này..."
                  className="review-textarea"
                  rows={4}
                  value={reviewComment}
                  onChange={(e) => setReviewComment(e.target.value)}
                />
                <div className="review-form-actions">
                  <button className="review-submit-btn">Gửi đánh giá</button>
                  <button className="review-cancel-btn" onClick={() => setShowReviewForm(false)}>Hủy</button>
                </div>
              </div>
            )}

            {/* Reviews List */}
            {reviews.length > 0 ? (
              <div className="reviews-list">
                {reviews.map(review => {
                  const user = database.users.find(u => u.id === review.userId);
                  return (
                    <div key={review.id} className="review-card">
                      <div className="review-header">
                        <div className="reviewer-info">
                          <img
                            src={user?.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${user?.fullName}`}
                            alt={user?.fullName}
                            className="reviewer-avatar"
                          />
                          <div>
                            <strong className="reviewer-name">{user?.fullName || 'Khách hàng'}</strong>
                            <div className="reviewer-rating">
                              {renderStars(review.rating, false, 14)}
                              <span>{review.rating}/5</span>
                            </div>
                          </div>
                        </div>
                        <span className="review-date">
                          {new Date(review.createdAt).toLocaleDateString('vi-VN')}
                        </span>
                      </div>
                      {review.title && <h4 className="review-title">{review.title}</h4>}
                      <p className="review-body">{review.comment}</p>
                      {review.isVerifiedPurchase && (
                        <span className="verified-badge">
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="12" height="12">
                            <polyline points="20 6 9 17 4 12"/>
                          </svg>
                          Đã mua hàng
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="no-data-message">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="48" height="48">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
                </svg>
                <p>Chưa có đánh giá nào cho sản phẩm này</p>
                {isAuthenticated && (
                  <button className="write-first-review" onClick={() => setShowReviewForm(true)}>
                    Hãy là người đầu tiên đánh giá
                  </button>
                )}
              </div>
            )}
          </div>
        )}

        {activeTab === 'questions' && (
          <div className="tab-panel">
            <h2 className="panel-title">Hỏi đáp về sản phẩm</h2>
            {questions.length > 0 ? (
              <div className="questions-list">
                {questions.map(q => {
                  const user = database.users.find(u => u.id === q.userId);
                  return (
                    <div key={q.id} className="question-card">
                      <div className="question-header">
                        <img
                          src={user?.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${user?.fullName}`}
                          alt={user?.fullName}
                          className="questioner-avatar"
                        />
                        <div>
                          <strong>{user?.fullName || 'Khách hàng'}</strong>
                          <span className="question-date">
                            {new Date(q.createdAt).toLocaleDateString('vi-VN')}
                          </span>
                        </div>
                      </div>
                      <div className="question-content">
                        <p className="question-text">
                          <strong>Hỏi:</strong> {q.question}
                        </p>
                        {q.answer && (
                          <div className="answer-content">
                            <strong>Trả lời:</strong>
                            <p>{q.answer}</p>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="no-data-message">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="48" height="48">
                  <circle cx="12" cy="12" r="10"/>
                  <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/>
                  <line x1="12" y1="17" x2="12.01" y2="17"/>
                </svg>
                <p>Chưa có câu hỏi nào cho sản phẩm này</p>
              </div>
            )}
            {isAuthenticated && (
              <button className="ask-question-btn">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="18" height="18">
                  <circle cx="12" cy="12" r="10"/>
                  <line x1="12" y1="8" x2="12" y2="12"/>
                  <line x1="12" y1="16" x2="12.01" y2="16"/>
                </svg>
                Đặt câu hỏi
              </button>
            )}
          </div>
        )}
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="related-products">
          <h2 className="panel-title">Sản phẩm liên quan</h2>
          <div className="related-grid">
            {relatedProducts.map(p => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}

      {/* Lightbox */}
      {lightboxOpen && (
        <div className="lightbox" onClick={() => setLightboxOpen(false)}>
          <button className="lightbox-close">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="28" height="28">
              <line x1="18" y1="6" x2="6" y2="18"/>
              <line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
          <img
            src={mainImage || product.image}
            alt={product.name}
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </div>
  );
};

export default ProductDetail;
