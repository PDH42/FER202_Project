import React from 'react';
import './Terms.css';

const Terms = () => {
  return (
    <div className="static-page">
      <div className="static-container">
        <div className="page-header">
          <h1>Điều khoản sử dụng</h1>
          <p className="page-date">Cập nhật lần cuối: Tháng 3/2026</p>
        </div>

        <div className="static-content">
          <section className="content-section">
            <h2>1. Chấp nhận điều khoản</h2>
            <p>Khi truy cập và sử dụng website LaptopShop, bạn đồng ý tuân thủ các điều khoản và điều kiện được nêu trong tài liệu này. Nếu bạn không đồng ý với bất kỳ phần nào của điều khoản, vui lòng ngừng sử dụng website của chúng tôi.</p>
          </section>

          <section className="content-section">
            <h2>2. Tài khoản người dùng</h2>
            <p>Để đặt hàng và sử dụng các dịch vụ trên LaptopShop, bạn cần đăng ký tài khoản. Bạn chịu trách nhiệm bảo mật thông tin tài khoản và mật khẩu của mình. Mọi hoạt động diễn ra dưới tài khoản của bạn đều là trách nhiệm của bạn.</p>
            <ul>
              <li>Thông tin đăng ký phải chính xác và đầy đủ</li>
              <li>Không chia sẻ thông tin tài khoản cho bên thứ ba</li>
              <li>Thông báo ngay cho chúng tôi nếu phát hiện truy cập trái phép</li>
              <li>Chúng tôi có quyền đình chỉ hoặc xóa tài khoản vi phạm</li>
            </ul>
          </section>

          <section className="content-section">
            <h2>3. Đặt hàng và thanh toán</h2>
            <p>Khi đặt hàng trên LaptopShop, bạn cam kết:</p>
            <ul>
              <li>Cung cấp thông tin đặt hàng chính xác và đầy đủ</li>
              <li>Thanh toán đúng hạn theo phương thức đã chọn</li>
              <li>Sản phẩm chỉ được giao cho người có thông tin trùng khớp với đơn đặt hàng</li>
              <li>Giá sản phẩm có thể thay đổi mà không cần báo trước</li>
            </ul>
          </section>

          <section className="content-section">
            <h2>4. Chính sách giá cả</h2>
            <p>Tất cả giá niêm yết trên website được hiển thị bằng đồng Việt Nam (VND) và đã bao gồm thuế giá trị gia tăng (VAT). Chúng tôi cam kết cung cấp giá cả cạnh tranh nhất thị trường.</p>
            <p>Khuyến mãi và mã giảm giá chỉ có giá trị trong thời gian quy định và không có giá trị quy đổi tiền mặt.</p>
          </section>

          <section className="content-section">
            <h2>5. Sở hữu trí tuệ</h2>
            <p>Toàn bộ nội dung trên website LaptopShop bao gồm văn bản, đồ họa, logo, hình ảnh, video, âm thanh, thiết kế, phần mềm và mã nguồn đều thuộc quyền sở hữu của LaptopShop hoặc được cấp phép hợp lệ. Nghiêm cấm sao chép, phân phối hoặc sử dụng cho mục đích thương mại khi chưa có sự đồng ý bằng văn bản.</p>
          </section>

          <section className="content-section">
            <h2>6. Giới hạn trách nhiệm</h2>
            <p>LaptopShop không chịu trách nhiệm cho bất kỳ thiệt hại gián tiếp, đặc biệt hoặc do hậu quả nào phát sinh từ việc sử dụng hoặc không thể sử dụng website và dịch vụ của chúng tôi. Chúng tôi từ chối mọi bảo đảm về tính chính xác, độ tin cậy hoặc tính hoàn chỉnh của nội dung website.</p>
          </section>

          <section className="content-section">
            <h2>7. Thay đổi điều khoản</h2>
            <p>Chúng tôi có quyền thay đổi các điều khoản này bất cứ lúc nào. Các thay đổi sẽ có hiệu lực ngay khi được đăng tải trên website. Việc tiếp tục sử dụng sau khi có thay đổi đồng nghĩa với việc bạn chấp nhận các điều khoản mới.</p>
          </section>

          <section className="content-section">
            <h2>8. Luật áp dụng</h2>
            <p>Các điều khoản này được điều chỉnh và giải thích theo luật pháp Việt Nam. Mọi tranh chấp phát sinh liên quan đến việc sử dụng website sẽ được giải quyết tại tòa án có thẩm quyền tại Thành phố Hồ Chí Minh.</p>
          </section>

          <section className="content-section">
            <h2>9. Liên hệ</h2>
            <p>Nếu có câu hỏi về Điều khoản sử dụng, vui lòng liên hệ:</p>
            <ul>
              <li>Email: legal@laptopshop.com</li>
              <li>Hotline: 1900 xxxx</li>
              <li>Địa chỉ: 123 Đường Nguyễn Trãi, Quận 1, TP.HCM</li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Terms;
