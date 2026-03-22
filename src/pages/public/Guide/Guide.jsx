import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Guide.css';

const Guide = () => {
  const [openFaq, setOpenFaq] = useState(null);

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const orderSteps = [
    {
      icon: 'search',
      title: 'Tim kiem san pham',
      description: 'Tra cuu san pham theo danh muc, thuong hieu, muc gia hoac su dung thanh tim kiem de tim san pham mong muon.'
    },
    {
      icon: 'cart',
      title: 'Cho vao gio hang',
      description: 'Chon san pham, cau hinh phu hop va nhan nut "Them vao gio hang". Ban co the tiep tuc mua sam hoac tien hanh thanh toan.'
    },
    {
      icon: 'checkout',
      title: 'Tien hanh dat hang',
      description: 'Vao gio hang, kiem tra san pham, dien thong tin giao hang va chon phuong thuc thanh toan phu hop.'
    },
    {
      icon: 'confirm',
      title: 'Xac nhan don hang',
      description: 'Sau khi dat hang thanh cong, ban se nhan duoc email xac nhan va thong tin theo doi don hang.'
    },
    {
      icon: 'delivery',
      title: 'Nhan hang va xac nhan',
      description: 'Khi nhan duoc hang, vui long kiem tra ky san pham va xac nhan trang thai don hang tren he thong.'
    }
  ];

  const paymentMethods = [
    {
      icon: 'credit-card',
      title: 'The ngan hang (Internet Banking)',
      description: 'Thanh toan truc tiep qua cong thanh toan ngan hang, ho tro 30+ ngan hang tai Viet Nam.',
      note: 'Mat khau OTP se duoc gui ve so dien thoai dang ky'
    },
    {
      icon: 'wallet',
      title: 'Vi dien tu (VNPay, MoMo, ZaloPay)',
      description: 'Thanh toan nhanh chong qua cac vi dien tu pho bien, tich hop quy mo lon.',
      note: 'Một số ví có thể được hoàn tiền ngay lập tức'
    },
    {
      icon: 'cash',
      title: 'Tra sau (COD)',
      description: 'Nhan hang roi moi thanh toan. Thu phi COD 20.000đ cho don hang duoi 10 triệu.',
      note: 'Áp dụng cho tất cả các tỉnh/thành phố'
    },
    {
      icon: 'installment',
      title: 'Tra gop 0%',
      description: 'Hỗ trợ trả góp 0% lãi suất qua Vietcombank, Techcombank, VPBank, ACB.',
      note: 'Thời hạn từ 6 đến 24 tháng, chỉ cần CMND'
    }
  ];

  const shippingInfo = [
    {
      title: 'Giao hang trong ngay',
      description: 'Ap dung cho cac don hang tai TP.HCM va vuot 10 triệu đồng.',
      badge: 'Mien phi'
    },
    {
      title: 'Giao nhanh 1-2 ngay',
      description: 'Cac tinh/lanh thanh lan can TP.HCM (Ha Noi, Da Nang, Can Tho...).',
      badge: 'Tu 25.000đ'
    },
    {
      title: 'Giao chuan 3-5 ngay',
      description: 'Toan quoc cho cac don hang con lai.',
      badge: 'Tu 35.000đ'
    }
  ];

  const trackingSteps = [
    { label: 'Dat hang', description: 'Xac nhan thanh toan' },
    { label: 'Cho xu ly', description: 'Dong goi san pham' },
    { label: 'Dang giao', description: 'Dang van chuyen' },
    { label: 'Da giao', description: 'Hoan thanh' }
  ];

  const faqs = [
    {
      question: 'Làm sao để biết sản phẩm còn hàng hay không?',
      answer: 'Tren trang san pham, neu "Them vao gio hang" con hien thi thi san pham con hang. Neu san pham het hang, nut se chuyen thanh "Het hang" va ban co the chon "Bao khi co hang" de nhan thong bao.'
    },
    {
      question: 'Tôi có thể huy đơn hàng sau khi đặt không?',
      answer: 'Co, ban co the huy don hang trong vong 2 gio sau khi dat hang, truoc khi don hang chuyen sang trang thai "Dang xu ly". Vui long lien he hotline 1900 xxxx hoac chat truc tuyen de duoc ho tro.'
    },
    {
      question: 'Đơn hàng có thể giao đến địa chỉ khác với địa chỉ đăng ký không?',
      answer: 'Co, trong qua trinh dat hang, ban co the nhap dia chi giao hang khac voi dia chi tai khoan. Chi can dien day du thong tin dia chi nhan hang o buoc "Dia chi giao hang".'
    },
    {
      question: 'LaptopShop có xuat hoa don GTGT không?',
      answer: 'Co, LaptopShop hoan toan co the xuat hoa don GTGT cho khach hang doanh nghiep. Vui long cung cap thong tin cong ty (ten, dia chi, MST) trong qua trinh dat hang hoac lien he bo phan cham soc khach hang.'
    },
    {
      question: 'Thanh toán trả góp cần những gì?',
      answer: 'Ban chi can chuan bi CMND/CCCD goc la duoc. Nha cung cap tra gop se kiem tra ho so truc tuyen va thong bao ket qua trong vong 15-30 phut. Mot so truong hop co the can them sao ke ngan hang.'
    }
  ];

  return (
    <div className="guide-page">
      {/* Hero Section */}
      <div className="guide-hero">
        <div className="hero-bg-pattern"></div>
        <div className="hero-content">
          <div className="hero-badge">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10"/>
              <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/>
              <line x1="12" y1="17" x2="12.01" y2="17"/>
            </svg>
            Huong dan
          </div>
          <h1>Huong dan mua hang</h1>
          <p>Mua sam tai LaptopShop don gian, nhanh chong va an toan chi trong vai buoc</p>
        </div>
      </div>

      <div className="guide-content">
        {/* How to Order */}
        <section className="guide-section">
          <h2>Cach dat hang</h2>
          <p className="section-intro">Dat hang tai LaptopShop chi can thuc hien 5 buoc don gian sau:</p>
          <div className="order-steps">
            {orderSteps.map((step, index) => (
              <div key={index} className="order-step">
                <div className="step-icon">
                  {step.icon === 'search' && (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="11" cy="11" r="8"/>
                      <line x1="21" y1="21" x2="16.65" y2="16.65"/>
                    </svg>
                  )}
                  {step.icon === 'cart' && (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="9" cy="21" r="1"/>
                      <circle cx="20" cy="21" r="1"/>
                      <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
                    </svg>
                  )}
                  {step.icon === 'checkout' && (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="1" y="4" width="22" height="16" rx="2" ry="2"/>
                      <line x1="1" y1="10" x2="23" y2="10"/>
                    </svg>
                  )}
                  {step.icon === 'confirm' && (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                      <polyline points="22 4 12 14.01 9 11.01"/>
                    </svg>
                  )}
                  {step.icon === 'delivery' && (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="1" y="3" width="15" height="13"/>
                      <polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/>
                      <circle cx="5.5" cy="18.5" r="2.5"/>
                      <circle cx="18.5" cy="18.5" r="2.5"/>
                    </svg>
                  )}
                </div>
                <div className="step-info">
                  <span className="step-label">Buoc {index + 1}</span>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Payment Methods */}
        <section className="guide-section">
          <h2>Phuong thuc thanh toan</h2>
          <p className="section-intro">LaptopShop ho tro nhieu phuong thuc thanh toan linh hoat va an toan.</p>
          <div className="payment-grid">
            {paymentMethods.map((method, index) => (
              <div key={index} className="payment-card">
                <div className="payment-icon">
                  {method.icon === 'credit-card' && (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="1" y="4" width="22" height="16" rx="2" ry="2"/>
                      <line x1="1" y1="10" x2="23" y2="10"/>
                    </svg>
                  )}
                  {method.icon === 'wallet' && (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M21 12V7H5a2 2 0 0 1 0-4h14v4"/>
                      <path d="M3 5v14a2 2 0 0 0 2 2h16v-5"/>
                      <path d="M18 12a2 2 0 0 0 0 4h4v-4h-4z"/>
                    </svg>
                  )}
                  {method.icon === 'cash' && (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <line x1="12" y1="1" x2="12" y2="23"/>
                      <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
                    </svg>
                  )}
                  {method.icon === 'installment' && (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="2" y="5" width="20" height="14" rx="2"/>
                      <path d="M2 10h20"/>
                      <path d="M6 14h4"/>
                    </svg>
                  )}
                </div>
                <div className="payment-info">
                  <h3>{method.title}</h3>
                  <p>{method.description}</p>
                  <span className="payment-note">{method.note}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Shipping Info */}
        <section className="guide-section">
          <h2>Thong tin van chuyen</h2>
          <div className="shipping-grid">
            {shippingInfo.map((info, index) => (
              <div key={index} className="shipping-card">
                <div className="shipping-badge">{info.badge}</div>
                <h3>{info.title}</h3>
                <p>{info.description}</p>
              </div>
            ))}
          </div>
          <div className="shipping-note">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10"/>
              <line x1="12" y1="16" x2="12" y2="12"/>
              <line x1="12" y1="8" x2="12.01" y2="8"/>
            </svg>
            <p>Mien phi van chuyen cho don hang tu 10 triệu đồng tro len toan quoc. Thoi gian giao hang duoc tinh tu luc don hang duoc xac nhan thanh toan.</p>
          </div>
        </section>

        {/* Order Tracking */}
        <section className="guide-section">
          <h2>Theo doi don hang</h2>
          <p className="section-intro">Theo doi trang thai don hang de biet chinh xac khi nao hang den cua canh cua ban.</p>
          <div className="tracking-timeline">
            {trackingSteps.map((step, index) => (
              <div key={index} className="tracking-step">
                <div className="tracking-dot"></div>
                <div className="tracking-info">
                  <span className="tracking-label">{step.label}</span>
                  <span className="tracking-desc">{step.description}</span>
                </div>
              </div>
            ))}
          </div>
          <div className="tracking-cta">
            <Link to="/orders" className="tracking-btn">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                <circle cx="12" cy="10" r="3"/>
              </svg>
              Kiem tra don hang
            </Link>
          </div>
        </section>

        {/* FAQ */}
        <section className="guide-section">
          <h2>Cau hoi thuong gap</h2>
          <div className="faq-list">
            {faqs.map((faq, index) => (
              <div key={index} className={`faq-item ${openFaq === index ? 'open' : ''}`}>
                <button className="faq-question" onClick={() => toggleFaq(index)}>
                  <span>{faq.question}</span>
                  <svg className="faq-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="6 9 12 15 18 9"/>
                  </svg>
                </button>
                <div className="faq-answer">
                  <p>{faq.answer}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Help Banner */}
        <section className="guide-section help-section">
          <div className="help-banner">
            <div className="help-content">
              <h3>Can tro giup?</h3>
              <p>Đoi ngu ho tro cua LaptopShop luon san sang giup ban 24/7</p>
              <div className="help-buttons">
                <a href="tel:1900xxxx" className="help-btn primary">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                  </svg>
                  Hotline 1900 xxxx
                </a>
                <Link to="/contact" className="help-btn secondary">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
                  </svg>
                  Chat truc tuyen
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Guide;
