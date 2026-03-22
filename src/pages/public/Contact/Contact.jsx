import React, { useState } from 'react';
import { useSupport } from '../../../context/SupportContext';
import { useAuth } from '../../../context/AuthContext';
import { useToast } from '../../../context/ToastContext';
import './Contact.css';

const Contact = () => {
  const { createTicket } = useSupport();
  const { user } = useAuth();
  const toast = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      createTicket(user?.id || null, {
        category: formData.subject || 'other',
        subject: formData.subject ? (formData.subject === 'support' ? 'Hỗ trợ kỹ thuật' : formData.subject === 'sales' ? 'Tư vấn mua hàng' : formData.subject === 'order' ? 'Tra cứu đơn hàng' : formData.subject === 'feedback' ? 'Góp ý' : formData.subject === 'warranty' ? 'Bảo hành' : 'Khác') : 'Liên hệ từ trang Contact',
        message: `${formData.name} (${formData.email}${formData.phone ? ', ' + formData.phone : ''}):\n\n${formData.message}`,
        priority: 'medium'
      });
      toast.success('Gửi liên hệ thành công! Chúng tôi sẽ phản hồi trong 24 giờ.');
      setSubmitting(false);
      setSubmitted(true);
    } catch (err) {
      toast.error('Có lỗi xảy ra. Vui lòng thử lại.');
      setSubmitting(false);
    }
  };

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const faqs = [
    {
      question: 'LaptopShop có phí vận chuyển không?',
      answer: 'LaptopShop miễn phí vận chuyển cho tất cả các đơn hàng trên 10 triệu đồng trên toàn quốc. Đối với đơn hàng dưới 10 triệu, phí vận chuyển chỉ từ 20.000đ tùy khu vực.'
    },
    {
      question: 'Thời gian bảo hành sản phẩm là bao lâu?',
      answer: 'Tất cả sản phẩm tại LaptopShop được bảo hành chính hãng từ 12 đến 36 tháng tùy theo nhà sản xuất. Thời gian bảo hành sẽ được ghi chú rõ trên trang sản phẩm.'
    },
    {
      question: 'Chính sách đổi trả như thế nào?',
      answer: 'Khách hàng được đổi trả sản phẩm trong vòng 7 ngày nếu sản phẩm còn nguyên vẹn, đầy đủ phụ kiện và tem mác. Đối với lỗi từ nhà sản xuất, chúng tôi hỗ trợ đổi mới hoặc hoàn tiền 100%.'
    },
    {
      question: 'LaptopShop có trả góp không?',
      answer: 'Có, LaptopShop hỗ trợ trả góp 0% lãi suất qua các ngân hàng: Vietcombank, Techcombank, VPBank, ACB. Thời hạn trả góp linh hoạt từ 6 đến 24 tháng.'
    },
    {
      question: 'Làm sao để tra cứu đơn hàng?',
      answer: 'Bạn có thể tra cứu đơn hàng bằng cách đăng nhập vào tài khoản, vào mục "Đơn hàng của tôi". Hoặc liên hệ trực tiếp qua hotline 1900 xxxx để được hỗ trợ.'
    },
    {
      question: 'Sản phẩm có phải chính hãng không?',
      answer: 'Tất cả sản phẩm tại LaptopShop là hàng chính hãng 100%, có đầy đủ hóa đơn GTGT, tem bảo hành và phụ kiện đi kèm. Chúng tôi cam kết không bán hàng giả, hàng nhái.'
    }
  ];

  return (
    <div className="contact-page">
      {/* Hero Section */}
      <div className="contact-hero">
        <div className="hero-content">
          <div className="hero-badge">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
            </svg>
            Hỗ trợ khách hàng
          </div>
          <h1>Liên hệ với chúng tôi</h1>
          <p>Chúng tôi luôn sẵn sàng hỗ trợ bạn 24/7. Hãy để lại tin nhắn để chúng tôi có thể giúp bạn!</p>
        </div>
      </div>

      <div className="contact-container">
        {/* Contact Form */}
        <div className="contact-form-section">
          {submitted ? (
            <div className="success-message">
              <div className="success-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                  <polyline points="22 4 12 14.01 9 11.01"/>
                </svg>
              </div>
              <h2>Cam on ban!</h2>
              <p>Chung toi da nhan duoc tin nhan cua ban va se phan hoi trong thoi gian som nhat. Thuong la trong vong 24 gio.</p>
              <button onClick={() => { setSubmitted(false); setFormData({ name: '', email: '', phone: '', subject: '', message: '' }); }} className="send-another-btn">
                Gui tin nhan khac
              </button>
            </div>
          ) : (
            <>
              <div className="form-section-header">
                <h2>Gửi tin nhắn</h2>
                <p>Hoàn thành form bên dưới, chúng tôi sẽ liên hệ lại với bạn sớm nhất</p>
              </div>
              <form onSubmit={handleSubmit} className="contact-form">
                <div className="form-row">
                  <div className="form-group">
                    <label>Ho va ten *</label>
                    <div className="input-wrapper">
                      <svg className="input-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                        <circle cx="12" cy="7" r="4"/>
                      </svg>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Nhap ho va ten cua ban"
                        required
                      />
                    </div>
                  </div>
                  <div className="form-group">
                    <label>Email *</label>
                    <div className="input-wrapper">
                      <svg className="input-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                        <polyline points="22,6 12,13 2,6"/>
                      </svg>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Nhap email cua ban"
                        required
                      />
                    </div>
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>So dien thoai</label>
                    <div className="input-wrapper">
                      <svg className="input-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                      </svg>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="Nhap so dien thoai"
                      />
                    </div>
                  </div>
                  <div className="form-group">
                    <label>Chu de *</label>
                    <div className="input-wrapper select-wrapper">
                      <svg className="input-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <circle cx="12" cy="12" r="10"/>
                        <line x1="12" y1="8" x2="12" y2="16"/>
                        <line x1="8" y1="12" x2="16" y2="12"/>
                      </svg>
                      <select name="subject" value={formData.subject} onChange={handleChange} required>
                        <option value="">Chon chu de</option>
                        <option value="support">Ho tro ky thuat</option>
                        <option value="sales">Tu van mua hang</option>
                        <option value="order">Tra cuu don hang</option>
                        <option value="feedback">Gop y</option>
                        <option value="warranty">Bao hanh</option>
                        <option value="other">Khac</option>
                      </select>
                    </div>
                  </div>
                </div>
                <div className="form-group">
                  <label>Noi dung *</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Nhap noi dung tin nhan cua ban..."
                    rows="5"
                    required
                  ></textarea>
                </div>
                <button type="submit" className="submit-btn" disabled={submitting}>
                  {submitting ? (
                    <>
                      <span className="btn-spinner"></span>
                      Dang gui...
                    </>
                  ) : (
                    <>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <line x1="22" y1="2" x2="11" y2="13"/>
                        <polygon points="22 2 15 22 11 13 2 9 22 2"/>
                      </svg>
                      Gui tin nhan
                    </>
                  )}
                </button>
              </form>
            </>
          )}
        </div>

        {/* Info Cards */}
        <div className="contact-info">
          <div className="info-card">
            <div className="info-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                <circle cx="12" cy="10" r="3"/>
              </svg>
            </div>
            <div className="info-content">
              <h3>Dia chi</h3>
              <p>123 Duong Nguyen Trai, Quan 1, TP. Ho Chi Minh</p>
              <span className="info-detail">Chi nhanh: 456 Duong Le Dai Hanh, Quan 11, TP.HCM</span>
            </div>
          </div>

          <div className="info-card">
            <div className="info-icon phone">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
              </svg>
            </div>
            <div className="info-content">
              <h3>Dien thoai</h3>
              <p className="phone-main">1900 xxxx</p>
              <span className="info-detail">Thu 2 - Thu 7: 8:00 - 21:00</span>
              <p className="phone-alt">+84 123 456 789</p>
            </div>
          </div>

          <div className="info-card">
            <div className="info-icon email">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                <polyline points="22,6 12,13 2,6"/>
              </svg>
            </div>
            <div className="info-content">
              <h3>Email</h3>
              <p>contact@laptopshop.com</p>
              <span className="info-detail">Chung toi phan hoi trong 24 gio</span>
            </div>
          </div>

          <div className="info-card">
            <div className="info-icon time">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10"/>
                <polyline points="12 6 12 12 16 14"/>
              </svg>
            </div>
            <div className="info-content">
              <h3>Gio hoat dong</h3>
              <p>Thu 2 - Thu 7: 8:00 - 21:00</p>
              <span className="info-detail">Chu nhat: 9:00 - 18:00</span>
            </div>
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <div className="faq-section">
        <div className="faq-header">
          <h2>Câu hỏi thường gặp</h2>
          <p>Tìm câu trả lời nhanh cho các thắc mắc thường gặp của khách hàng</p>
        </div>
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
      </div>

      {/* Map Section */}
      <div className="map-section">
        <div className="map-header">
          <h2>Ban do</h2>
          <p>Den tham quan cua hang cua chung toi tai Ho Chi Minh</p>
        </div>
        <div className="map-container">
          <iframe
            title="LaptopShop Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3919.5!2d106.693!3d10.773!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31752f4670702e31%3A0xa5777fb3a5bb9972!2sNguyen%20Trai%20St%2C%20District%201%2C%20Ho%20Chi%20Minh%20City%2C%20Vietnam!5e0!3m2!1sen!2s!4v1"
            width="100%"
            height="400"
            style={{ border: 0, borderRadius: 12 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>
    </div>
  );
};

export default Contact;
