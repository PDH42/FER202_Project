import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useProducts } from '../../../context/ProductContext';
import { useNotification } from '../../../context/NotificationContext';
import { useToast } from '../../../context/ToastContext';
import ProductCard from '../../../components/ProductCard/ProductCard';
import './Home.css';

const Home = () => {
  const { products, getFeaturedProducts, getNewProducts, getBestSellingProducts } = useProducts();
  const { addNotification } = useNotification();
  const toast = useToast();
  const [newsletterEmail, setNewsletterEmail] = useState('');

  const featuredProducts = useMemo(() => getFeaturedProducts(), [getFeaturedProducts]);
  const newProducts = useMemo(() => getNewProducts(), [getNewProducts]);
  const bestSellers = useMemo(() => getBestSellingProducts(), [getBestSellingProducts]);

  const categoryData = [
    { id: 1, name: 'Laptop Gaming', desc: 'Cấu hình mạnh, chơi game mượt', icon: 'gamepad', gradient: 'gaming' },
    { id: 2, name: 'Ultrabook', desc: 'Mỏng nhẹ, di động cao', icon: 'laptop', gradient: 'ultrabook' },
    { id: 3, name: 'Business Laptop', desc: 'Chuyên nghiệp, bảo mật', icon: 'briefcase', gradient: 'business' },
    { id: 4, name: 'MacBook', desc: 'Apple M-Series, sang trọng', icon: 'apple', gradient: 'macbook' },
    { id: 5, name: 'Creator Laptop', desc: 'Đồ họa, sáng tạo nội dung', icon: 'palette', gradient: 'creator' },
  ];

  const getCategoryCount = (catId) => {
    return products.filter(p => String(p.categoryId) === String(catId)).length;
  };

  const getCategoryIcon = (icon) => {
    switch (icon) {
      case 'gamepad':
        return (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="36" height="36">
            <rect x="2" y="6" width="20" height="12" rx="3"/>
            <circle cx="8" cy="12" r="2"/>
            <circle cx="17" cy="9" r="1" fill="currentColor"/>
            <circle cx="19" cy="12" r="1" fill="currentColor"/>
            <circle cx="17" cy="15" r="1" fill="currentColor"/>
          </svg>
        );
      case 'laptop':
        return (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="36" height="36">
            <rect x="3" y="4" width="18" height="12" rx="2"/>
            <path d="M2 20h20"/>
          </svg>
        );
      case 'apple':
        return (
          <svg viewBox="0 0 24 24" fill="currentColor" width="36" height="36">
            <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
          </svg>
        );
      case 'briefcase':
        return (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="36" height="36">
            <rect x="2" y="7" width="20" height="14" rx="2"/>
            <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/>
            <line x1="12" y1="12" x2="12" y2="12"/>
          </svg>
        );
      case 'palette':
        return (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="36" height="36">
            <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.93 0 1.87-.13 2.76-.37a1 1 0 0 0 0-1.91C14.18 19.41 13 18.46 12 18c-1.89-.86-3-2.72-3-4.94 0-2.05 1.17-3.78 2.83-4.6A9.98 9.98 0 0 1 22 12c0-5.5-4.5-10-10-10z"/>
            <circle cx="6.5" cy="11.5" r="1.5" fill="currentColor"/>
            <circle cx="9.5" cy="7.5" r="1.5" fill="currentColor"/>
            <circle cx="14.5" cy="7.5" r="1.5" fill="currentColor"/>
            <circle cx="17.5" cy="11.5" r="1.5" fill="currentColor"/>
          </svg>
        );
      case 'student':
        return (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="36" height="36">
            <path d="M22 10v6M2 10l10-5 10 5-10 5z"/>
            <path d="M6 12v5c3 3 9 3 12 0v-5"/>
          </svg>
        );
      default:
        return (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="36" height="36">
            <rect x="2" y="4" width="20" height="16" rx="2"/>
            <path d="M2 10h20"/>
          </svg>
        );
    }
  };

  const whyChooseData = [
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="#3b82f6" strokeWidth="2" width="32" height="32">
          <rect x="1" y="3" width="15" height="13"/>
          <polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/>
          <circle cx="5.5" cy="18.5" r="2.5"/>
          <circle cx="18.5" cy="18.5" r="2.5"/>
        </svg>
      ),
      title: 'Miễn phí vận chuyển',
      desc: 'Giao hàng miễn phí toàn quốc với đơn từ 500.000đ'
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="2" width="32" height="32">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
        </svg>
      ),
      title: 'Bảo hành chính hãng',
      desc: 'Bảo hành 12-36 tháng từ nhà sản xuất'
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="#f59e0b" strokeWidth="2" width="32" height="32">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
        </svg>
      ),
      title: 'Hỗ trợ 24/7',
      desc: 'Đội ngũ tư vấn nhiệt tình, hỗ trợ mọi lúc'
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="#8b5cf6" strokeWidth="2" width="32" height="32">
          <polyline points="23 4 23 10 17 10"/>
          <polyline points="1 20 1 14 7 14"/>
          <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/>
        </svg>
      ),
      title: 'Đổi trả dễ dàng',
      desc: 'Đổi trả trong 7 ngày nếu sản phẩm có lỗi'
    },
  ];

  const handleNewsletter = (e) => {
    e.preventDefault();
    const emailInput = e.target.querySelector('input[type="email"]');
    const email = emailInput?.value || newsletterEmail;
    if (!email || !email.includes('@')) {
      toast.error('Vui lòng nhập email hợp lệ.');
      return;
    }
    addNotification(null, {
      type: 'promotion',
      title: 'Đăng ký nhận tin thành công',
      message: `Email ${email} đã được đăng ký nhận tin khuyến mãi từ LaptopShop.`
    });
    toast.success('Cảm ơn bạn đã đăng ký nhận tin! Chúng tôi sẽ gửi các ưu đãi độc quyền đến email của bạn.');
    setNewsletterEmail('');
    if (emailInput) emailInput.value = '';
  };

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-bg">
          <div className="hero-bg-shape shape-1"></div>
          <div className="hero-bg-shape shape-2"></div>
          <div className="hero-bg-shape shape-3"></div>
        </div>
        <div className="hero-container">
          <div className="hero-content">
            <div className="hero-badge">
              <span className="badge-dot"></span>
              Khuyến mãi tháng 3 - Giảm đến 20%
            </div>
            <h1 className="hero-title">
              Laptop Chính Hãng<br />
              <span className="hero-title-accent">Giá Tốt Nhất</span>
            </h1>
            <p className="hero-subtitle">
              Khám phá thế giới laptop công nghệ hiện đại. Hàng chính hãng, giá tốt nhất, bảo hành uy tín.
            </p>
            <div className="hero-actions">
              <Link to="/products" className="hero-btn-primary">
                Mua Ngay
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="18" height="18">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </Link>
              <Link to="/products" className="hero-btn-secondary">
                Khám Phá
              </Link>
            </div>
            <div className="hero-stats">
              <div className="hero-stat">
                <span className="hero-stat-number">{products.length}+</span>
                <span className="hero-stat-label">Sản phẩm</span>
              </div>
              <div className="hero-stat-divider"></div>
              <div className="hero-stat">
                <span className="hero-stat-number">10+</span>
                <span className="hero-stat-label">Thương hiệu</span>
              </div>
              <div className="hero-stat-divider"></div>
              <div className="hero-stat">
                <span className="hero-stat-number">24/7</span>
                <span className="hero-stat-label">Hỗ trợ</span>
              </div>
            </div>
          </div>
          <div className="hero-visual">
            <div className="hero-laptop-img">
              <img
                src="https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600&q=80"
                alt="Laptop"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Category Grid */}
      <section className="section categories-section">
        <div className="section-container">
          <div className="section-header">
            <div>
              <h2 className="section-title">Danh mục sản phẩm</h2>
              <p className="section-subtitle">Lựa chọn laptop phù hợp với nhu cầu của bạn</p>
            </div>
          </div>
          <div className="category-grid">
            {categoryData.map((cat) => (
              <Link
                key={cat.id}
                to={`/products?category=${cat.id}`}
                className={`category-card category-card-${cat.gradient}`}
              >
                <div className="category-icon">
                  {getCategoryIcon(cat.icon)}
                </div>
                <span className="category-name">{cat.name}</span>
                <span className="category-count">{getCategoryCount(cat.id)} sản phẩm</span>
                <div className="category-arrow">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="section featured-section">
        <div className="section-container">
          <div className="section-header">
            <div>
              <h2 className="section-title">Sản phẩm nổi bật</h2>
              <p className="section-subtitle">Những sản phẩm được khách hàng lựa chọn nhiều nhất</p>
            </div>
            <Link to="/products" className="view-all-link">
              Xem tất cả
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </Link>
          </div>
          <div className="products-scroll">
            <div className="products-grid">
              {featuredProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Promotional Banners */}
      <section className="section banners-section">
        <div className="section-container">
          <div className="banners-grid">
            <div className="promo-banner promo-banner-gaming">
              <div className="promo-banner-content">
                <span className="promo-tag">GIẢM 15%</span>
                <h3>Laptop Gaming</h3>
                <p>Trải nghiệm game mượt mà với hiệu năng cao, card đồ họa RTX</p>
                <Link to="/products?category=gaming" className="promo-btn">
                  Xem ngay
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                </Link>
              </div>
              <div className="promo-banner-visual">
                <img
                  src="https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=400&q=80"
                  alt="Gaming Laptop"
                />
              </div>
            </div>
            <div className="promo-banner promo-banner-mac">
              <div className="promo-banner-content">
                <span className="promo-tag">MỚI NHẤT</span>
                <h3>MacBook Pro M4</h3>
                <p>Apple M4 chip, hiệu năng vượt trội, pin 20h</p>
                <Link to="/products?category=pro" className="promo-btn promo-btn-dark">
                  Xem ngay
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                </Link>
              </div>
              <div className="promo-banner-visual">
                <img
                  src="https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&q=80"
                  alt="MacBook"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Best Sellers */}
      {bestSellers.length > 0 && (
        <section className="section bestsellers-section">
          <div className="section-container">
            <div className="section-header">
              <div>
                <h2 className="section-title">Bán chạy nhất</h2>
                <p className="section-subtitle">Top sản phẩm bán chạy của tháng</p>
              </div>
              <Link to="/products" className="view-all-link">
                Xem tất cả
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </Link>
            </div>
            <div className="products-grid products-grid-4">
              {bestSellers.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* New Arrivals */}
      {newProducts.length > 0 && (
        <section className="section newarrivals-section">
          <div className="section-container">
            <div className="section-header">
              <div>
                <h2 className="section-title">
                  <span className="new-badge">Mới</span>
                  Sản phẩm mới
                </h2>
                <p className="section-subtitle">Cập nhật những sản phẩm laptop mới nhất</p>
              </div>
              <Link to="/products" className="view-all-link">
                Xem tất cả
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </Link>
            </div>
            <div className="products-grid products-grid-4">
              {newProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Why Choose Us */}
      <section className="section why-section">
        <div className="section-container">
          <div className="section-header">
            <div>
              <h2 className="section-title">Tại sao chọn LaptopShop?</h2>
              <p className="section-subtitle">Chúng tôi cam kết mang đến cho bạn trải nghiệm mua sắm tốt nhất</p>
            </div>
          </div>
          <div className="why-grid">
            {whyChooseData.map((item, idx) => (
              <div key={idx} className="why-card">
                <div className="why-icon">{item.icon}</div>
                <h4 className="why-title">{item.title}</h4>
                <p className="why-desc">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="section newsletter-section">
        <div className="section-container">
          <div className="newsletter-card">
            <div className="newsletter-content">
              <h2>Nhận ưu đãi độc quyền</h2>
              <p>Đăng ký nhận tin để cập nhật sản phẩm mới và khuyến mãi hấp dẫn</p>
              <form className="newsletter-form" onSubmit={handleNewsletter}>
                <input
                  type="email"
                  placeholder="Nhập email của bạn"
                  className="newsletter-input"
                  required
                />
                <button type="submit" className="newsletter-btn">
                  Đăng ký
                </button>
              </form>
              <p className="newsletter-note">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="14" height="14">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                  <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                </svg>
                Chúng tôi cam kết không spam email của bạn
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
