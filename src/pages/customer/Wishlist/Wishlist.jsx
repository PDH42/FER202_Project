import React from 'react';
import { Link } from 'react-router-dom';
import { useWishlist } from '../../../context/WishlistContext';
import { useProducts } from '../../../context/ProductContext';
import { useCart } from '../../../context/CartContext';
import { useToast } from '../../../context/ToastContext';
import './Wishlist.css';

const Wishlist = () => {
  const { wishlist, removeFromWishlist, clearWishlist } = useWishlist();
  const { products } = useProducts();
  const { addToCart } = useCart();
  const { success } = useToast();

  const formatPrice = (price) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND',
      maximumFractionDigits: 0
    }).format(price);
  };

  const handleAddToCart = (product) => {
    addToCart({
      variantId: product.variantId || product.id,
      productId: product.productId || product.id,
      productName: product.name,
      variantName: product.variant || 'Default',
      thumbnail: product.image,
      price: product.price,
      quantity: 1
    });
    removeFromWishlist(product.id);
    success(`Da them "${product.name}" vao gio hang!`);
  };

  const handleRemove = (productId, productName) => {
    removeFromWishlist(productId);
    success(`Da xoa "${productName}" khoi danh sach yeu thich`);
  };

  const handleClearAll = () => {
    if (window.confirm(`Ban co chan chan muon xoa tat ca ${wishlist.length} san pham khoi danh sach yeu thich?`)) {
      clearWishlist();
      success('Da xoa tat ca san pham khoi danh sach yeu thich');
    }
  };

  // Get product details for wishlist items
  const getProductDetails = (item) => {
    const fullProduct = products.find(p => p.id === item.id);
    return fullProduct || item;
  };

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalf = rating % 1 >= 0.5;

    for (let i = 0; i < 5; i++) {
      if (i < fullStars) {
        stars.push(<svg key={i} viewBox="0 0 24 24" fill="currentColor"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>);
      } else if (i === fullStars && hasHalf) {
        stars.push(<svg key={i} viewBox="0 0 24 24" fill="currentColor" className="star-half"><defs><linearGradient id="half"><stop offset="50%" stopColor="currentColor"/><stop offset="50%" stopColor="#e2e8f0"/></linearGradient></defs><polygon fill="url(#half)" points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>);
      } else {
        stars.push(<svg key={i} viewBox="0 0 24 24" fill="#e2e8f0"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>);
      }
    }
    return stars;
  };

  return (
    <div className="wishlist-page">
      <div className="wishlist-header">
        <div className="header-left">
          <h1>Danh sach yeu thich</h1>
          <p>
            {wishlist.length === 0
              ? 'Chua co san pham nao'
              : `${wishlist.length} san pham duoc luu`}
          </p>
        </div>
        {wishlist.length > 0 && (
          <button className="clear-all-btn" onClick={handleClearAll}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="3 6 5 6 21 6"/>
              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
            </svg>
            Xoa tat ca
          </button>
        )}
      </div>

      {wishlist.length === 0 ? (
        <div className="wishlist-empty">
          <div className="empty-icon-wrapper">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
            </svg>
          </div>
          <h2>Danh sach yeu thich trong</h2>
          <p>
            Ban chua luu san pham nao. Khi ban gap mot san pham ban thich, nhan vao
            icon trai tim de luu vao danh sach yeu thich.
          </p>
          <div className="empty-actions">
            <Link to="/products" className="browse-btn">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8"/>
                <line x1="21" y1="21" x2="16.65" y2="16.65"/>
              </svg>
              Kham pha san pham
            </Link>
            <Link to="/" className="continue-link">
              Ve trang chu
            </Link>
          </div>
        </div>
      ) : (
        <div className="wishlist-grid-container">
          <div className="wishlist-grid">
            {wishlist.map((item) => {
              const product = getProductDetails(item);
              const rating = product.rating || 4.5;
              const originalPrice = product.originalPrice || product.price * 1.2;
              const discount = Math.round((1 - product.price / originalPrice) * 100);

              return (
                <div key={item.id} className="wishlist-card" data-variant-id={item.variantId || item.id}>
                  {/* Product Image */}
                  <Link to={`/product/${item.id}`} className="product-image-wrapper">
                    {discount > 0 && (
                      <span className="discount-badge">-{discount}%</span>
                    )}
                    <img src={item.image} alt={item.name} />
                    <div className="product-overlay">
                      <span>Xem chi tiet</span>
                    </div>
                  </Link>

                  {/* Product Info */}
                  <div className="product-info">
                    <div className="product-meta">
                      <span className="product-brand">{item.brand || 'Laptop'}</span>
                      <span className="meta-separator">|</span>
                      <span className="product-category">{item.category || 'Laptop'}</span>
                    </div>

                    <Link to={`/product/${item.id}`} className="product-name">
                      {item.name}
                    </Link>

                    <div className="product-rating">
                      <div className="stars">{renderStars(rating)}</div>
                      <span className="rating-text">{rating.toFixed(1)}</span>
                    </div>

                    <div className="product-pricing">
                      <span className="current-price">{formatPrice(item.price)}</span>
                      {originalPrice > item.price && (
                        <span className="original-price">{formatPrice(originalPrice)}</span>
                      )}
                    </div>

                    {item.stock > 0 ? (
                      <span className="stock-badge in-stock">Con hang</span>
                    ) : (
                      <span className="stock-badge out-of-stock">Het hang</span>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="card-actions">
                    <button
                      className="add-to-cart-btn"
                      onClick={() => handleAddToCart(item)}
                      disabled={item.stock === 0}
                    >
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <circle cx="9" cy="21" r="1"/>
                        <circle cx="20" cy="21" r="1"/>
                        <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
                      </svg>
                      Them vao gio
                    </button>
                    <button
                      className="remove-btn"
                      onClick={() => handleRemove(item.id, item.name)}
                      title="Xoa khoi danh sach yeu thich"
                    >
                      <svg viewBox="0 0 24 24" fill="currentColor">
                        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                      </svg>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Continue Shopping */}
          <div className="wishlist-footer">
            <Link to="/products" className="continue-shopping-btn">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="19" y1="12" x2="5" y2="12"/>
                <polyline points="12 19 5 12 12 5"/>
              </svg>
              Tiep tuc mua sam
            </Link>
          </div>
        </div>
      )}
    </div>
  );
};

export default Wishlist;
