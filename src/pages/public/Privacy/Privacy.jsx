import React from 'react';
import './Privacy.css';

const Privacy = () => {
  return (
    <div className="static-page">
      <div className="static-container">
        <div className="page-header">
          <h1>Chính sách bảo mật</h1>
          <p className="page-date">Cập nhật lần cuối: Tháng 3/2026</p>
        </div>

        <div className="static-content">
          <section className="content-section">
            <h2>1. Mục đích thu thập dữ liệu</h2>
            <p>LaptopShop cam kết bảo vệ quyền riêng tư của bạn. Chúng tôi thu thập thông tin cá nhân với các mục đích sau:</p>
            <ul>
              <li>Xử lý đơn hàng và giao hàng</li>
              <li>Hỗ trợ khách hàng và bảo hành sản phẩm</li>
              <li>Cải thiện chất lượng dịch vụ và trải nghiệm người dùng</li>
              <li>Gửi thông tin khuyến mãi và cập nhật sản phẩm mới (khi được đồng ý)</li>
              <li>Tuân thủ các yêu cầu pháp lý</li>
            </ul>
          </section>

          <section className="content-section">
            <h2>2. Thông tin thu thập</h2>
            <p>Chúng tôi có thể thu thập các thông tin sau:</p>
            <ul>
              <li><strong>Thông tin cá nhân:</strong> Họ tên, email, số điện thoại, địa chỉ giao hàng</li>
              <li><strong>Thông tin thanh toán:</strong> Phương thức thanh toán, thông tin thẻ (nếu áp dụng)</li>
              <li><strong>Thông tin tài khoản:</strong> Tên đăng nhập, mật khẩu (đã mã hóa)</li>
              <li><strong>Dữ liệu sử dụng:</strong> Lịch sử đặt hàng, sản phẩm xem gần đây, sản phẩm yêu thích</li>
              <li><strong>Dữ liệu kỹ thuật:</strong> Địa chỉ IP, loại trình duyệt, thiết bị truy cập</li>
            </ul>
          </section>

          <section className="content-section">
            <h2>3. Cách sử dụng thông tin</h2>
            <p>Thông tin cá nhân của bạn được sử dụng để:</p>
            <ul>
              <li>Hoàn tất giao dịch mua bán và cung cấp hóa đơn</li>
              <li>Liên hệ xác nhận đơn hàng và cập nhật trạng thái giao hàng</li>
              <li>Xử lý yêu cầu bảo hành và hỗ trợ kỹ thuật</li>
              <li>Cá nhân hóa trải nghiệm mua sắm trên website</li>
              <li>Gửi email marketing (chỉ khi bạn đăng ký nhận tin)</li>
            </ul>
          </section>

          <section className="content-section">
            <h2>4. Bảo mật dữ liệu</h2>
            <p>LaptopShop áp dụng các biện pháp bảo mật tiên tiến để bảo vệ dữ liệu của bạn:</p>
            <ul>
              <li>Mã hóa dữ liệu quan trọng (SSL/TLS) khi truyền tải và lưu trữ</li>
              <li>Hệ thống tường lửa và chống xâm nhập</li>
              <li>Kiểm soát truy cập nghiêm ngặt cho nhân viên</li>
              <li>Giám sát hệ thống 24/7</li>
              <li>Backup dữ liệu định kỳ</li>
            </ul>
            <p>Tuy nhiên, không có phương thức truyền tải hay lưu trữ nào qua Internet là hoàn toàn an toàn. Chúng tôi không thể đảm bảo tuyệt đối an ninh dữ liệu.</p>
          </section>

          <section className="content-section">
            <h2>5. Chia sẻ thông tin</h2>
            <p>Chúng tôi cam kết không bán thông tin cá nhân của bạn cho bên thứ ba. Thông tin chỉ được chia sẻ khi:</p>
            <ul>
              <li>Cần thiết để hoàn tất giao dịch (đối tác vận chuyển, thanh toán)</li>
              <li>Được yêu cầu bởi cơ quan có thẩm quyền theo quy định pháp luật</li>
              <li>Bạn đồng ý cho phép chia sẻ</li>
            </ul>
          </section>

          <section className="content-section">
            <h2>6. Cookies</h2>
            <p>Website LaptopShop sử dụng cookies để nâng cao trải nghiệm người dùng:</p>
            <ul>
              <li><strong>Cookies cần thiết:</strong> Lưu giỏ hàng, quản lý phiên đăng nhập</li>
              <li><strong>Cookies phân tích:</strong> Hiểu cách người dùng sử dụng website</li>
              <li><strong>Cookies marketing:</strong> Hiển thị quảng cáo phù hợp (khi được đồng ý)</li>
            </ul>
            <p>Bạn có thể tắt cookies trong cài đặt trình duyệt, tuy nhiên một số tính năng có thể không hoạt động đầy đủ.</p>
          </section>

          <section className="content-section">
            <h2>7. Quyền của người dùng</h2>
            <p>Bạn có các quyền sau đối với dữ liệu cá nhân của mình:</p>
            <ul>
              <li>Quyền truy cập và xem thông tin cá nhân</li>
              <li>Quyền chỉnh sửa thông tin không chính xác</li>
              <li>Quyền yêu cầu xóa dữ liệu ("Quyền được lãng quên")</li>
              <li>Quyền từ chối nhận email marketing bất kỳ lúc nào</li>
              <li>Quyền khiếu nại với cơ quan bảo vệ dữ liệu</li>
            </ul>
          </section>

          <section className="content-section">
            <h2>8. Lưu trữ dữ liệu</h2>
            <p>Chúng tôi lưu trữ thông tin cá nhân của bạn trong thời gian cần thiết để thực hiện các mục đích nêu trên hoặc theo yêu cầu của pháp luật. Thông tin tài khoản được lưu trữ cho đến khi bạn yêu cầu xóa.</p>
          </section>

          <section className="content-section">
            <h2>9. Liên hệ bảo mật</h2>
            <p>Nếu bạn có câu hỏi hoặc lo ngại về việc bảo mật dữ liệu, vui lòng liên hệ:</p>
            <ul>
              <li>Email: privacy@laptopshop.com</li>
              <li>Hotline: 1900 xxxx</li>
              <li>Địa chỉ: 123 Đường Nguyễn Trãi, Quận 1, TP.HCM</li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Privacy;
