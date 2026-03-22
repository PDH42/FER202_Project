import React, { useState } from 'react';
import './Returns.css';

const Returns = () => {
  const [openFaq, setOpenFaq] = useState(null);

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const returnProcess = [
    {
      step: 1,
      title: 'Khoi tao yeu cau',
      description: 'Dang nhap vao tai khoan, vao mục "Đơn hàng của tôi" và chọn sản phẩm muốn đổi/trả.'
    },
    {
      step: 2,
      title: 'Điền thông tin',
      description: 'Điền đầy đủ thông tin yêu cầu đổi/trả bao gồm lý do và tình trạng sản phẩm.'
    },
    {
      step: 3,
      title: 'Gửi yeu cau',
      description: 'Gửi yêu cầu và chờ bộ phận chăm sóc khách hàng xác nhận trong vòng 24 giờ.'
    },
    {
      step: 4,
      title: 'Gửi tra san pham',
      description: 'Sau khi được xác nhận, gửi sản phẩm về địa chỉ được cung cấp hoặc mang trực tiếp đến cửa hàng.'
    },
    {
      step: 5,
      title: 'Nhan hoan tien',
      description: 'Sau khi sản phẩm được kiểm tra, hoàn tiền sẽ được xử lý trong 5-7 ngày làm việc.'
    }
  ];

  const faqs = [
    {
      question: 'Sản phẩm có được đổi trả nếu đã sử dụng không?',
      answer: 'Sản phẩm chỉ được đổi trả nếu còn nguyên vẹn, chưa qua sử dụng và còn đầy đủ phụ kiện, tem mác. Đối với lỗi từ nhà sản xuất, chúng tôi vẫn hỗ trợ đổi mới hoặc bảo hành theo chính sách của hãng.'
    },
    {
      question: 'Tôi có thể đổi sang sản phẩm khác không?',
      answer: 'Có, bạn có thể đổi sang sản phẩm khác cùng loại hoặc khác loại. Nếu sản phẩm mới có giá trị cao hơn, bạn cần thanh toán phần chênh lệch. Nếu giá trị thấp hơn, chúng tôi sẽ hoàn tiền phần chênh lệch.'
    },
    {
      question: 'Phí vận chuyển khi đổi trả như thế nào?',
      answer: 'Nếu lỗi từ nhà sản xuất hoặc do LaptopShop giao sai sản phẩm, chúng tôi sẽ chịu toàn bộ phí vận chuyển. Trong các trường hợp khác, khách hàng vui lòng tự chi trả phí ship khi gửi sản phẩm về.'
    },
    {
      question: 'Thời gian hoàn tiền là bao lâu?',
      answer: 'Sau khi sản phẩm được xác nhận đủ điều kiện đổi trả, thời gian hoàn tiền từ 5-7 ngày làm việc đối với chuyển khoản ngân hàng. Đối với thanh toán qua thẻ, thời gian có thể kéo dài đến 15 ngày làm việc tùy ngân hàng.'
    },
    {
      question: 'Sản phẩm khuyến mãi có được đổi trả không?',
      answer: 'Sản phẩm khuyến mãi có thể được đổi trả nếu còn đủ điều kiện. Tuy nhiên, giá trị hoàn tiền sẽ dựa trên giá đã thanh toán thực tế, không áp dụng theo giá gốc.'
    }
  ];

  return (
    <div className="returns-page">
      {/* Hero Section */}
      <div className="returns-hero">
        <div className="hero-bg-pattern"></div>
        <div className="hero-content">
          <div className="hero-badge">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="23 4 23 10 17 10"/>
              <polyline points="1 20 1 14 7 14"/>
              <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/>
            </svg>
            Chinh sach
          </div>
          <h1>Chinh sach doi tra</h1>
          <p>Cam ket doi tra linh hoat trong 7 ngay, qua trinh don gian va minh bach</p>
        </div>
      </div>

      <div className="returns-content">
        {/* Eligibility Section */}
        <section className="policy-section">
          <h2>Dieu kien doi tra</h2>
          <div className="eligibility-grid">
            <div className="eligibility-card">
              <div className="eligibility-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10"/>
                  <polyline points="12 6 12 12 16 14"/>
                </svg>
              </div>
              <h3>7 Ngay</h3>
              <p>Thoi gian dieu kien doi tra tinh tu ngay nhan hang</p>
            </div>
            <div className="eligibility-card">
              <div className="eligibility-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                  <circle cx="12" cy="7" r="4"/>
                </svg>
              </div>
              <h3>Nguyen gia tri</h3>
              <p>San pham con nguyen ven, chua qua sua dung</p>
            </div>
            <div className="eligibility-card">
              <div className="eligibility-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="2" y="7" width="20" height="14" rx="2" ry="2"/>
                  <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>
                </svg>
              </div>
              <h3>Day du phu kien</h3>
              <p>Còn đầy đủ phụ kiện, tem mác và hộp</p>
            </div>
            <div className="eligibility-card">
              <div className="eligibility-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                </svg>
              </div>
              <h3>Khong loi nguoi dung</h3>
              <p>Khong co hu hong do su dung sai cach hoac ramgs</p>
            </div>
          </div>
        </section>

        {/* Exceptions */}
        <section className="policy-section">
          <h2>Truong hop khong duoc doi tra</h2>
          <div className="exceptions-list">
            <div className="exception-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10"/>
                <line x1="15" y1="9" x2="9" y2="15"/>
                <line x1="9" y1="9" x2="15" y2="15"/>
              </svg>
              <div>
                <h4>San pham da qua su dung</h4>
                <p>San pham da co van de ve linh tinh, trac xuat, hong hoac da duoc sua chua boi nguoi khac ngoai trung tam bao hanh chinh hang.</p>
              </div>
            </div>
            <div className="exception-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10"/>
                <line x1="15" y1="9" x2="9" y2="15"/>
                <line x1="9" y1="9" x2="15" y2="15"/>
              </svg>
              <div>
                <h4>Mat phukien hoac tem mayc</h4>
                <p>San pham khong con day du phu kien di kem, tem nhan, bao bi goc hoac hoa don mua hang.</p>
              </div>
            </div>
            <div className="exception-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10"/>
                <line x1="15" y1="9" x2="9" y2="15"/>
                <line x1="9" y1="9" x2="15" y2="15"/>
              </svg>
              <div>
                <h4>Qua thoi gian 7 ngay</h4>
                <p>Cac yeu cau doi tra gui sau 7 ngay tu ngay nhan hang se khong duoc chap nhan.</p>
              </div>
            </div>
            <div className="exception-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10"/>
                <line x1="15" y1="9" x2="9" y2="15"/>
                <line x1="9" y1="9" x2="15" y2="15"/>
              </svg>
              <div>
                <h4>San pham danh rieng</h4>
                <p>Cac san pham danh rieng theo yeu cau khach hang (cau hinh rieng, in ten), phan mem da kich hoat.</p>
              </div>
            </div>
            <div className="exception-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10"/>
                <line x1="15" y1="9" x2="9" y2="15"/>
                <line x1="9" y1="9" x2="15" y2="15"/>
              </svg>
              <div>
                <h4>Hu hong do nguoi dung</h4>
                <p>San pham bi hu hong do nguoi dung lam rơi, va cham, short mach, roi nuoc hoac su dung sai cach.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Return Process */}
        <section className="policy-section">
          <h2>Quy trinh doi tra</h2>
          <p className="section-intro">Quy trinh doi tra san pham duoc thuc hien nhanh chong va de dang chi qua 5 buoc don gian.</p>
          <div className="process-timeline">
            {returnProcess.map((item, index) => (
              <div key={index} className="process-step">
                <div className="step-number">{item.step}</div>
                <div className="step-content">
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Refund Timeline */}
        <section className="policy-section">
          <h2>Thoi gian hoan tien</h2>
          <div className="refund-cards">
            <div className="refund-card">
              <div className="refund-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="1" y="4" width="22" height="16" rx="2" ry="2"/>
                  <line x1="1" y1="10" x2="23" y2="10"/>
                </svg>
              </div>
              <h3>Chuyen khoan ngan hang</h3>
              <p className="refund-time">5-7 Ngay lam viec</p>
              <p>Hoan tien truc tiep vao tai khoan ngan hang cua ban sau khi san pham duoc xac nhan.</p>
            </div>
            <div className="refund-card">
              <div className="refund-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="1" y="4" width="22" height="16" rx="2" ry="2"/>
                  <line x1="1" y1="10" x2="23" y2="10"/>
                </svg>
              </div>
              <h3>The tin dung</h3>
              <p className="refund-time">7-15 Ngay lam viec</p>
              <p>Hoan tien ve the tin dung, thoi gian co the kéo dai tuy theo chinh sach cua ngan phat hanh the.</p>
            </div>
            <div className="refund-card">
              <div className="refund-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="12" y1="1" x2="12" y2="23"/>
                  <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
                </svg>
              </div>
              <h3>Tien mat</h3>
              <p className="refund-time">Tai cua hang</p>
              <p>Khach hang co the nhan lai tien mat truc tiep tai cua hang LaptopShop gan nhat.</p>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section className="policy-section contact-section">
          <div className="contact-box">
            <h3>Can ho tro them?</h3>
            <p>Neu ban co bat ky thac mac nao ve chinh sach doi tra, vui long lien he voi chung toi.</p>
            <div className="contact-buttons">
              <a href="tel:1900xxxx" className="contact-btn primary">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                </svg>
                1900 xxxx
              </a>
              <a href="mailto:returns@laptopshop.com" className="contact-btn secondary">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                  <polyline points="22,6 12,13 2,6"/>
                </svg>
                returns@laptopshop.com
              </a>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="policy-section">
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
      </div>
    </div>
  );
};

export default Returns;
