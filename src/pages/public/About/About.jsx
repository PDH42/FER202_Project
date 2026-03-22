import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import './About.css';

const About = () => {
  const [countersAnimated, setCountersAnimated] = useState(false);
  const statsRef = useRef(null);

  const stats = [
    { value: 10000, suffix: '+', label: 'San pham', icon: 'laptop' },
    { value: 50000, suffix: '+', label: 'Khach hang', icon: 'users' },
    { value: 4.9, suffix: '/5', label: 'Danh gia', icon: 'star', isDecimal: true },
    { value: 50, suffix: '+', label: 'Thuong hieu', icon: 'award' }
  ];

  const teamMembers = [
    { name: 'Nguyen Van A', role: 'Toi chu', avatar: 'ceo' },
    { name: 'Tran Thi B', role: 'Giam doc marketing', avatar: 'marketing' },
    { name: 'Le Van C', role: 'Giam doc ky thuat', avatar: 'tech' },
    { name: 'Pham Thi D', role: 'Truong phong cham soc khach hang', avatar: 'support' }
  ];

  const brands = [
    'Apple', 'Dell', 'HP', 'Lenovo', 'ASUS', 'Acer',
    'MSI', 'Microsoft', 'Samsung', 'LG', 'Toshiba', 'Razer'
  ];

  const whyChooseUs = [
    {
      icon: 'shield',
      title: 'San pham chinh hang',
      description: 'Tat ca san pham deu duoc bao hanh chinh hang va co nguon goc xuat xu ro rang.'
    },
    {
      icon: 'truck',
      title: 'Giao hang nhanh chong',
      description: 'Giao hang trong ngay tai TP.HCM, 2-3 ngay cac tinh lan can.'
    },
    {
      icon: 'refresh',
      title: 'Doi tra de dang',
      description: 'Chinh sach doi tra trong 7 ngay voi tat ca san pham.'
    },
    {
      icon: 'headphones',
      title: 'Ho tro 24/7',
      description: 'Doi ngu ho tro luon san sang giai dap moi thac mac cua ban.'
    },
    {
      icon: 'credit-card',
      title: 'Thanh toan an toan',
      description: 'Hỗ tro nhieu phuong thuc thanh toan va ma hoa SSL.'
    },
    {
      icon: 'tag',
      title: 'Gia tot nhat',
      description: 'Cam ket gia tot nhat thi truong voi nhieu chuong trinh khuyen mai.'
    }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !countersAnimated) {
          setCountersAnimated(true);
        }
      },
      { threshold: 0.3 }
    );

    if (statsRef.current) {
      observer.observe(statsRef.current);
    }

    return () => observer.disconnect();
  }, [countersAnimated]);

  const formatCounter = (value, isDecimal) => {
    if (isDecimal) return value.toFixed(1);
    if (value >= 1000) return (value / 1000).toFixed(0) + 'K';
    return value.toString();
  };

  return (
    <div className="about-page">
      {/* Hero Section */}
      <div className="about-hero">
        <div className="hero-bg-pattern"></div>
        <div className="hero-content">
          <div className="hero-badge">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10"/>
              <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>
            </svg>
            Ve chung toi
          </div>
          <h1>Ve LaptopShop</h1>
          <p>Den voi LaptopShop - Noi ban tim thay chiec laptop hoan hao nhat cho cuoc song</p>
        </div>
      </div>

      <div className="about-content">
        {/* Our Story */}
        <div className="story-section">
          <div className="story-content">
            <div className="story-text">
              <span className="section-label"> cau chuyen cua chung toi</span>
              <h2>Tu niem dam me den he thong ban le hang dau</h2>
              <p>
                Duoc thanh lap vao nam 2015, LaptopShop bat dau tu mot cua hang nho tai TP.HCM voi mong muon mang den cho khach hang nhung san pham laptop chinh hang voi gia ca hop ly nhat.
              </p>
              <p>
                Qua 10 nam phat trien, LaptopShop da tro thanh mot trong nhung he thong ban le laptop lon nhat tai Viet Nam voi hon 10 chi nhanh tren toan quoc va hon 50,000 khach hang tin tuong.
              </p>
              <p>
                Chung toi tin rang laptop khong chi la mot cong cu lam viec ma con la nguoi ban dong hanh trong moi hanh trinh cua ban. Voi su tam huyet va chuyen nghiep, LaptopShop luon san sang giup ban tim ra san pham phu hop nhat.
              </p>
            </div>
            <div className="story-image">
              <div className="story-image-main">
                <img src="https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600&h=400&fit=crop" alt="LaptopShop Store" />
              </div>
              <div className="story-image-accent">
                <img src="https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=300&h=200&fit=crop" alt="Laptop Collection" />
              </div>
              <div className="story-badge">
                <span className="badge-number">10+</span>
                <span className="badge-text">Nam kinh nghiem</span>
              </div>
            </div>
          </div>
        </div>

        {/* Mission & Vision */}
        <div className="mission-vision-section">
          <h2>Su menh va Tam nhin</h2>
          <div className="mv-grid">
            <div className="mv-card">
              <div className="mv-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10"/>
                  <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/>
                  <path d="M2 12h20"/>
                </svg>
              </div>
              <h3>Su menh</h3>
              <p>
                Mang den cho moi nguoi co hoc laptop tot nhat voi gia ca hop ly nhat, cung cap dich vu cham soc khach hang xuat sac va gop phan thuc day cong nghe so den moi nha.
              </p>
            </div>
            <div className="mv-card">
              <div className="mv-icon vision">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                  <circle cx="12" cy="12" r="3"/>
                </svg>
              </div>
              <h3>Tam nhin</h3>
              <p>
                Tro thanh nha ban le laptop duoc yeu thich nhat tai Viet Nam, noi ma khach hang co the tim thay moi thu ve cong nghe voi su tu van tien nghi va gia ca tuyet voi.
              </p>
            </div>
          </div>
        </div>

        {/* Why Choose Us */}
        <div className="why-section">
          <h2>Tai sao chon LaptopShop?</h2>
          <div className="why-grid">
            {whyChooseUs.map((item, index) => (
              <div key={index} className="why-card">
                <div className="why-icon">
                  {item.icon === 'shield' && (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                    </svg>
                  )}
                  {item.icon === 'truck' && (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="1" y="3" width="15" height="13"/>
                      <polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/>
                      <circle cx="5.5" cy="18.5" r="2.5"/>
                      <circle cx="18.5" cy="18.5" r="2.5"/>
                    </svg>
                  )}
                  {item.icon === 'refresh' && (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polyline points="23 4 23 10 17 10"/>
                      <polyline points="1 20 1 14 7 14"/>
                      <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/>
                    </svg>
                  )}
                  {item.icon === 'headphones' && (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M3 18v-6a9 9 0 0 1 18 0v6"/>
                      <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/>
                    </svg>
                  )}
                  {item.icon === 'credit-card' && (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="1" y="4" width="22" height="16" rx="2" ry="2"/>
                      <line x1="1" y1="10" x2="23" y2="10"/>
                    </svg>
                  )}
                  {item.icon === 'tag' && (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/>
                      <line x1="7" y1="7" x2="7.01" y2="7"/>
                    </svg>
                  )}
                </div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Statistics */}
        <div className="stats-section" ref={statsRef}>
          <h2>Nhung con so an tuong</h2>
          <div className="stats-grid">
            {stats.map((stat, index) => (
              <div key={index} className="stat-item">
                <div className="stat-icon">
                  {stat.icon === 'laptop' && (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="2" y="3" width="20" height="14" rx="2" ry="2"/>
                      <line x1="2" y1="20" x2="22" y2="20"/>
                    </svg>
                  )}
                  {stat.icon === 'users' && (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                      <circle cx="9" cy="7" r="4"/>
                      <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
                      <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
                    </svg>
                  )}
                  {stat.icon === 'star' && (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
                    </svg>
                  )}
                  {stat.icon === 'award' && (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="8" r="7"/>
                      <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/>
                    </svg>
                  )}
                </div>
                <span className="stat-number">
                  {countersAnimated ? (
                    <>
                      <span className="counter" data-target={stat.value}>{formatCounter(stat.value, stat.isDecimal)}</span>
                      <span className="suffix">{stat.suffix}</span>
                    </>
                  ) : '0'}
                </span>
                <span className="stat-label">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Our Team */}
        <div className="team-section">
          <h2>Doi ngu cua chung toi</h2>
          <p>Nhung guong mat dau tiên tao nen LaptopShop</p>
          <div className="team-grid">
            {teamMembers.map((member, index) => (
              <div key={index} className="team-card">
                <div className="team-avatar">
                  <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${member.avatar}`} alt={member.name} />
                </div>
                <h3>{member.name}</h3>
                <span className="team-role">{member.role}</span>
                <div className="team-social">
                  <button>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
                      <rect x="2" y="9" width="4" height="12"/>
                      <circle cx="4" cy="4" r="2"/>
                    </svg>
                  </button>
                  <button>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"/>
                    </svg>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Brand Partners */}
        <div className="brands-section">
          <h2>Cac thuong hieu dong hanh</h2>
          <p>Chung toi tu hao khi duoc lam viec voi nhieu thuong hieu laptop hang dau the gioi</p>
          <div className="brands-grid">
            {brands.map((brand, index) => (
              <div key={index} className="brand-item">
                <span>{brand}</span>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="cta-section">
          <div className="cta-content">
            <h2>San sang bat dau mua sam?</h2>
            <p>Kham pha ngay bo suu tap laptop moi nhat cua chung toi voi gia ca cua hap dan</p>
            <div className="cta-buttons">
              <Link to="/products" className="cta-primary">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="9" cy="21" r="1"/>
                  <circle cx="20" cy="21" r="1"/>
                  <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
                </svg>
                Khao sat san pham
              </Link>
              <Link to="/contact" className="cta-secondary">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
                </svg>
                Lien he ho tro
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
