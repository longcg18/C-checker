import { useNavigate } from 'react-router';

export function PrivacyPage() {
  const navigate = useNavigate();

  return (
    <div className="c-page-layout">
      <div className="c-page-container">
        <button className="c-page-back-btn" onClick={() => navigate('/')}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16">
            <path d="M19 12H5M12 19l-7-7 7-7" />
          </svg>
          Quay lại trang chủ
        </button>

        <header className="c-page-hero">
          <h1 className="c-page-title">Chính sách bảo mật</h1>
          <p className="c-page-subtitle">
            Cập nhật lần cuối: Tháng 12, 2026 · Thông tin về dữ liệu tài khoản, tài liệu kiểm tra và dịch vụ bên thứ ba tại C-checker.
          </p>
        </header>

        <div className="c-page-content">
          <section className="c-about-section">
            <h2 className="c-page-section-title">1. Giới thiệu chung</h2>
            <div className="c-about-mission">
              <p className="c-about-text">
                Chào mừng bạn đến với <strong>C-checker</strong> (<code>https://www.c-checker.io.vn</code>). Chính sách này mô tả loại dữ liệu chúng tôi xử lý, mục đích sử dụng và các lựa chọn của người dùng.
              </p>
              <p className="c-about-text">
                Bằng việc truy cập hoặc sử dụng dịch vụ C-checker, bạn đồng ý với các điều khoản thu thập và xử lý dữ liệu được nêu trong chính sách này.
              </p>
            </div>
          </section>

          <section className="c-about-section">
            <h2 className="c-page-section-title">2. Thu thập dữ liệu & Văn bản kiểm tra</h2>
            <div className="c-about-tech-grid">
              <article className="c-about-tech-card c-about-tech-card--blue">
                <div className="c-about-tech-icon">📝</div>
                <h3>Văn bản & Tài liệu tải lên</h3>
                <p>
                  Với lượt thử mới của khách (tối đa 300 ký tự), văn bản được xử lý tạm trong bộ nhớ của máy chủ. C-checker không ghi văn bản, câu đối chiếu, từ khớp hoặc trích đoạn nguồn vào cơ sở dữ liệu; hệ thống vẫn lưu bản ghi tác vụ gồm một số thông tin như tên tệp, trạng thái, thời gian và điểm tổng hợp. Trong code ứng dụng hiện chưa có thời hạn xóa tự động cho các bản ghi này. Kết quả chi tiết của khách chỉ khả dụng trong bộ nhớ của tiến trình đang xử lý. Một số lượt thử trước thay đổi này có thể đã lưu câu đối chiếu trong hệ thống.
                </p>
                <p>
                  Với tài khoản đã đăng nhập, văn bản gốc và báo cáo đối chiếu được lưu trong lịch sử tài khoản để bạn xem lại và có thể xóa từng lượt kiểm tra. Để tìm nguồn công khai, hệ thống gửi các cụm từ trích từ văn bản đến dịch vụ tìm kiếm web. Không gửi tài liệu nhạy cảm hoặc tài liệu bạn không có quyền xử lý.
                </p>
              </article>
              <article className="c-about-tech-card c-about-tech-card--purple">
                <div className="c-about-tech-icon">👤</div>
                <h3>Thông tin tài khoản Google</h3>
                <p>
                  Khi đăng nhập bằng Google OAuth, chúng tôi chỉ thu thập thông tin cơ bản gồm tên hiển thị, địa chỉ email và ảnh đại diện nhằm mục đích xác thực và quản lý lịch sử kiểm tra cá nhân của bạn.
                </p>
              </article>
            </div>
          </section>

          <section className="c-about-section">
            <h2 className="c-page-section-title">3. Dịch vụ hỗ trợ xử lý</h2>
            <div className="c-about-mission">
              <p className="c-about-text">
                C-checker sử dụng nhà cung cấp hạ tầng lưu trữ, đăng nhập Google OAuth và dịch vụ tìm kiếm web để vận hành các chức năng được mô tả. Các bên này có thể xử lý dữ liệu kỹ thuật cần thiết, như địa chỉ IP, thông tin trình duyệt, thông tin xác thực hoặc cụm từ truy vấn, theo chính sách riêng của họ. Chúng tôi không bán tài liệu người dùng.
              </p>
            </div>
          </section>

          <section className="c-about-section">
            <h2 className="c-page-section-title">4. Quảng cáo Google AdSense & Cookies bên thứ ba</h2>
            <div className="c-about-mission">
              <p className="c-about-text">
                Hiện tại C-checker chưa hiển thị quảng cáo AdSense. Nếu quảng cáo được bật sau khi Google phê duyệt, Google và các nhà cung cấp bên thứ ba có thể đặt hoặc đọc cookie trên trình duyệt, dùng web beacon, địa chỉ IP hoặc định danh tương tự để phân phối, đo lường và cá nhân hóa quảng cáo theo cài đặt của bạn và quy định áp dụng. Việc xử lý dữ liệu cũng tuân theo chính sách riêng của các bên đó:
              </p>
              <ul className="c-guide-list">
                <li>
                  Tìm hiểu cách Google sử dụng dữ liệu quảng cáo tại{' '}
                  <a href="https://policies.google.com/technologies/ads" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--c-accent)', textDecoration: 'underline' }}>
                    Chính sách về quảng cáo và quyền riêng tư của Google
                  </a>.
                </li>
                <li>
                  Xem cách Google sử dụng dữ liệu trên các trang web/ứng dụng đối tác tại{' '}
                  <a href="https://policies.google.com/privacy/partners?hl=vi" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--c-accent)', textDecoration: 'underline' }}>
                    Chính sách quyền riêng tư của Google dành cho đối tác
                  </a>.
                </li>
                <li>
                  Bạn có thể quản lý tùy chọn quảng cáo trong{' '}
                  <a href="https://myadcenter.google.com/" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--c-accent)', textDecoration: 'underline' }}>
                    Trung tâm quảng cáo của Google
                  </a>.
                </li>
              </ul>
            </div>
          </section>

          <section className="c-about-section">
            <h2 className="c-page-section-title">5. Bảo mật truyền tải & Lưu trữ dữ liệu</h2>
            <div className="c-about-tech-grid">
              <article className="c-about-tech-card c-about-tech-card--green">
                <div className="c-about-tech-icon">🛡️</div>
                <h3>Kết nối HTTPS</h3>
                <p>
                  Toàn bộ luồng kết nối giữa trình duyệt của bạn và hệ thống máy chủ C-checker đều được mã hóa bằng chuẩn an toàn HTTPS (SSL). Dữ liệu gửi đi được bảo vệ chống nghe lén và giả mạo.
                </p>
              </article>
              <article className="c-about-tech-card c-about-tech-card--amber">
                <div className="c-about-tech-icon">🗄️</div>
                <h3>Quyền riêng tư lịch sử kiểm tra</h3>
                <p>
                  Dữ liệu lịch sử kiểm tra của tài khoản chỉ hiển thị cho chủ tài khoản và có thể xóa qua mục Lịch sử. Với lượt khách, nội dung chỉ được giữ trong bộ nhớ của tiến trình xử lý; nếu tiến trình khởi động lại trước khi kết quả được nhận, kết quả thử có thể không còn khả dụng.
                </p>
              </article>
            </div>
          </section>

          <section className="c-about-section">
            <h2 className="c-page-section-title">6. Quyền của người dùng & Thay đổi chính sách</h2>
            <p className="c-about-text">
              Bạn có quyền yêu cầu xóa lịch sử kiểm tra và thông tin tài khoản cá nhân bằng cách liên hệ với chúng tôi. Chúng tôi sẽ xác minh người yêu cầu và phản hồi trong thời gian hợp lý; một số bản ghi kỹ thuật có thể được giữ lại khi pháp luật hoặc yêu cầu bảo mật hệ thống bắt buộc.
            </p>
            <p className="c-about-text">
              Chúng tôi có thể cập nhật chính sách bảo mật này theo thời gian để phù hợp với quy định mới. Mọi cập nhật sẽ được công bố trực tiếp tại trang này.
            </p>
          </section>

          <section className="c-about-section c-about-contact">
            <h2 className="c-page-section-title">Liên hệ về bảo mật dữ liệu</h2>
            <p className="c-about-text">
              Nếu bạn có bất kỳ thắc mắc hoặc yêu cầu liên quan đến quyền riêng tư và dữ liệu cá nhân, vui lòng liên hệ:
            </p>
            <div className="c-about-contact-info">
              <a href="mailto:longnp@c-checker.io.vn" className="c-about-contact-link">
                <span className="c-about-contact-icon">✉️</span>
                longnp@c-checker.io.vn
              </a>
              <a href="https://www.c-checker.io.vn" className="c-about-contact-link">
                <span className="c-about-contact-icon">🌐</span>
                https://www.c-checker.io.vn
              </a>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
