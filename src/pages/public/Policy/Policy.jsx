import React from 'react';
import './Policy.css';

const Policy = () => {
  return (
    <div className="static-page">
      <div className="static-container">
        <div className="page-header">
          <h1>Chính sách chung</h1>
          <p className="page-date">Cập nhật lần cuối: Tháng 3/2026</p>
        </div>

        <div className="static-content">
          <section className="content-section">
            <h2>1. Giới thiệu về LaptopShop</h2>
            <p>LaptopShop là cửa hàng laptop trực tuyến hàng đầu tại Việt Nam, chuyên cung cấp các sản phẩm laptop chính hãng từ các thương hiệu nổi tiếng như Apple, Dell, ASUS, Lenovo, HP và nhiều hãng khác.</p>
            <p>Với sứ mệnh mang đến cho khách hàng những sản phẩm công nghệ chất lượng cao với giá cả hợp lý nhất, chúng tôi không ngừng cải thiện dịch vụ và trải nghiệm mua sắm.</p>
          </section>

          <section className="content-section">
            <h2>2. Cam kết của chúng tôi</h2>
            <ul>
              <li><strong>100% sản phẩm chính hãng:</strong> Mọi sản phẩm đều được nhập chính hãng, có đầy đủ hóa đơn GTGT và tem bảo hành.</li>
              <li><strong>Giá cả minh bạch:</strong> Giá niêm yết là giá cuối cùng, không phí ẩn. Khuyến mãi được áp dụng rõ ràng.</li>
              <li><strong>Giao hàng nhanh chóng:</strong> Đơn hàng nội thành TP.HCM giao trong 24-48 giờ. Các tỉnh thành khác từ 2-5 ngày.</li>
              <li><strong>Hỗ trợ 24/7:</strong> Đội ngũ tư vấn luôn sẵn sàng hỗ trợ qua hotline, chat và email.</li>
              <li><strong>Bảo hành chính hãng:</strong> Tất cả sản phẩm được bảo hành theo chính sách của nhà sản xuất.</li>
            </ul>
          </section>

          <section className="content-section">
            <h2>3. Phạm vi dịch vụ</h2>
            <p>LaptopShop cung cấp các dịch vụ sau:</p>
            <ul>
              <li>Bán lẻ laptop và phụ kiện công nghệ</li>
              <li>Tư vấn mua hàng theo nhu cầu sử dụng</li>
              <li>Hỗ trợ trả góp 0% lãi suất qua nhiều ngân hàng</li>
              <li>Dịch vụ bảo hành và sửa chữa tại trung tâm bảo hành ủy quyền</li>
              <li>Giao hàng tận nơi trên toàn quốc</li>
            </ul>
          </section>

          <section className="content-section">
            <h2>4. Phương thức thanh toán</h2>
            <p>Chúng tôi hỗ trợ nhiều phương thức thanh toán:</p>
            <ul>
              <li><strong>Tiền mặt (COD):</strong> Thanh toán khi nhận hàng</li>
              <li><strong>Chuyển khoản ngân hàng:</strong> Thông tin tài khoản được gửi sau khi đặt hàng</li>
              <li><strong>Thẻ Visa/Mastercard:</strong> Thanh toán online an toàn qua cổng thanh toán</li>
              <li><strong>Trả góp 0%:</strong> Qua Vietcombank, Techcombank, VPBank, ACB (6-24 tháng)</li>
            </ul>
          </section>

          <section className="content-section">
            <h2>5. Chính sách vận chuyển</h2>
            <ul>
              <li><strong>Miễn phí vận chuyển:</strong> Áp dụng cho đơn hàng từ 500.000đ trở lên</li>
              <li><strong>Phí vận chuyển:</strong> 30.000đ cho đơn dưới 500.000đ</li>
              <li><strong>Thời gian giao hàng:</strong> Nội thành TP.HCM: 24-48h. Các tỉnh: 2-5 ngày làm việc</li>
              <li><strong>Đơn vị vận chuyển:</strong> Giao hàng nhanh (GHN), Viettel Post hoặc các đơn vị uy tín khác</li>
            </ul>
          </section>

          <section className="content-section">
            <h2>6. Thông tin doanh nghiệp</h2>
            <ul>
              <li><strong>Tên công ty:</strong> LaptopShop Technology Co., Ltd</li>
              <li><strong>Địa chỉ:</strong> 123 Đường Nguyễn Trãi, Quận 1, TP. Hồ Chí Minh</li>
              <li><strong>Chi nhánh:</strong> 456 Đường Lê Đại Hành, Quận 11, TP.HCM</li>
              <li><strong>Mã số thuế:</strong> 0123456789</li>
              <li><strong>Hotline:</strong> 1900 xxxx (8:00 - 21:00, Thứ 2 - Thứ 7)</li>
              <li><strong>Email:</strong> contact@laptopshop.com</li>
              <li><strong>Website:</strong> www.laptopshop.com</li>
            </ul>
          </section>

          <section className="content-section">
            <h2>7. Giải quyết khiếu nại</h2>
            <p>Chúng tôi luôn lắng nghe và giải quyết mọi khiếu nại của khách hàng một cách nhanh chóng và công bằng. Quy trình giải quyết khiếu nại:</p>
            <ul>
              <li>Nhận khiếu nại trong vòng 7 ngày kể từ khi phát sinh vấn đề</li>
              <li>Xác minh thông tin và phản hồi trong 24-48 giờ</li>
              <li>Đề xuất phương án giải quyết phù hợp</li>
              <li>Thực hiện giải quyết và theo dõi đến khi hoàn tất</li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Policy;
