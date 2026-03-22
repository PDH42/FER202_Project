import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { useProducts } from '../../context/ProductContext';
import './ProductCard.css';

const formatPrice = (price) => {
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND',
    maximumFractionDigits: 0
  }).format(price);
};

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const { getBrandById, productVariants } = useProducts();

  // Get default variant for price display - from product or from context
  const allVariants = product.variants || productVariants.filter(v => v.productId === product.id);
  const defaultVariant = allVariants.find(v => v.isDefault) || allVariants[0];
  const price = defaultVariant?.price || product.price || 0;
  const oldPrice = defaultVariant?.oldPrice || product.oldPrice || 0;
  const availableStock = defaultVariant?.availableQuantity ?? defaultVariant?.stockQuantity ?? product.stock ?? 0;
  const discount = oldPrice > price
    ? Math.round(((oldPrice - price) / oldPrice) * 100)
    : 0;
  const isOutOfStock = availableStock <= 0;

  // Get brand name
  const brand = product.brand || (product.brandId ? getBrandById(product.brandId)?.name : '');

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (isOutOfStock || !defaultVariant) return;
    addToCart({
      variantId: defaultVariant.id,
      productId: product.id,
      productName: product.name,
      variantName: defaultVariant.name,
      thumbnail: product.thumbnail,
      price: defaultVariant.price,
      oldPrice: defaultVariant.oldPrice,
      quantity: 1,
      maxQuantity: defaultVariant.availableQuantity ?? defaultVariant.stockQuantity ?? 0
    });
  };

  const handleToggleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist({ productId: product.id, variantId: defaultVariant?.id || allVariants[0]?.id });
  };

  const inWishlist = isInWishlist(product.id);

  return (
    <Link to={'/product/' + (product.slug || product.id)} className="product-card">
      {discount > 0 && <span className="discount-badge">-{discount}%</span>}

      <button
        className={`wishlist-btn ${inWishlist ? 'active' : ''}`}
        onClick={handleToggleWishlist}
        title={inWishlist ? 'Xóa khỏi yêu thích' : 'Thêm vào yêu thích'}
      >
        <svg viewBox="0 0 24 24" fill={inWishlist ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2">
          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
        </svg>
      </button>

      <div className="product-image">
        <img
          src={product.thumbnail || product.image}
          alt={product.name}
          onError={(e) => {
            e.target.src = 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&q=80';
          }}
        />
        {isOutOfStock && <div className="out-of-stock">Hết hàng</div>}
        {!isOutOfStock && availableStock <= 5 && (
          <div className="low-stock">Chỉ còn {availableStock}</div>
        )}
      </div>

      <div className="product-info">
        {brand && <span className="product-brand">{brand}</span>}
        <h3 className="product-name">{product.name}</h3>

        {product.averageRating > 0 && (
          <div className="product-rating">
            {[1, 2, 3, 4, 5].map((star) => (
              <span key={star} className={star <= Math.round(product.averageRating) ? 'star filled' : 'star'}>
                ★
              </span>
            ))}
            <span className="review-count">({product.reviewCount || 0})</span>
          </div>
        )}

        <div className="product-price">
          <span className="current-price">{formatPrice(price)}</span>
          {oldPrice > price && (
            <span className="old-price">{formatPrice(oldPrice)}</span>
          )}
        </div>

        <button
          className="add-to-cart-btn"
          onClick={handleAddToCart}
          disabled={isOutOfStock}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="9" cy="21" r="1"/>
            <circle cx="20" cy="21" r="1"/>
            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
          </svg>
          {isOutOfStock ? 'Hết hàng' : 'Thêm vào giỏ'}
        </button>
      </div>
    </Link>
  );
};

export default ProductCard;
