import React from 'react';

export type ModalType = 'guide' | 'privacy' | 'terms' | 'about' | 'contact' | null;

interface InfoModalProps {
  type: ModalType;
  onClose: () => void;
}

export function InfoModal({ type, onClose }: InfoModalProps) {
  if (!type) return null;

  const renderContent = () => {
    switch (type) {
      case 'guide':
        return (
          <div className="c-modal-article">
            <h2>📖 Hướng dẫn sử dụng hệ thống C-checker</h2>
            <p className="c-modal-lead">
              C-checker hỗ trợ rà soát mức độ tương đồng trong văn bản tiếng Trung và tìm một số nguồn công khai để người dùng kiểm tra.
            </p>

            <h3>1. Chế độ kiểm tra dùng thử (Khách)</h3>
            <ul>
              <li>Không cần đăng nhập tài khoản.</li>
              <li>Hỗ trợ dán trực tiếp đoạn văn bản tiếng Trung tối đa <strong>300 ký tự</strong>.</li>
              <li>Bấm nút <strong>"Phân tích đạo văn"</strong> để hệ thống tiến hành kiểm tra ngay lập tức.</li>
            </ul>

            <h3>2. Chế độ mở khóa đầy đủ (Đã đăng nhập)</h3>
            <ul>
              <li>Nhấp nút <strong>"Đăng nhập Google"</strong> ở góc trên bên phải màn hình.</li>
              <li>Hỗ trợ tải tệp tin tài liệu trực tiếp: <code>.docx</code>, <code>.pdf</code>, <code>.txt</code>.</li>
              <li>Các lượt kiểm tra của tài khoản được lưu trong Bảng Lịch sử để bạn xem lại; áp dụng giới hạn sử dụng hiện hành của dịch vụ.</li>
            </ul>

            <h3>3. Đọc và hiểu kết quả báo cáo</h3>
            <ul>
              <li><strong>Điểm tương đồng toàn bài (%):</strong> Điểm trung bình của điểm cao nhất trên từng câu; không phải phần trăm số chữ đã sao chép hay số câu bị sao chép.</li>
              <li><strong>MiniLM Semantic:</strong> Ước lượng độ gần về ngữ nghĩa giữa câu và một số nguồn ứng viên.</li>
              <li><strong>LCS & N-gram:</strong> So sánh thứ tự token, các cụm hai/ba token và chuỗi token liên tiếp.</li>
              <li><strong>Nguồn so khớp:</strong> Hiển thị một số trang công khai tìm được và tải được tại thời điểm kiểm tra.</li>
            </ul>

            <h3>4. Tính năng chạy ngầm & Quản lý lịch sử</h3>
            <p>
              Khi bắt đầu quét, bạn có thể bấm nút <em>"Quay lại trang chủ & xem Lịch sử"</em>. Hệ thống sẽ tiếp tục chạy ngầm ở background và hiển thị thanh tiến trình thu gọn. Bạn có thể mở lại chi tiết báo cáo bất kỳ lúc nào từ Bảng Lịch sử.
            </p>
          </div>
        );

      case 'privacy':
        return (
          <div className="c-modal-article">
            <h2>🔒 Chính sách bảo mật (Privacy Policy)</h2>
            <p className="c-modal-subtext">Cập nhật lần cuối: Tháng 12, 2026</p>

            <p>
              Chào mừng bạn đến với <strong>C-checker</strong> (`https://www.c-checker.io.vn`). Chính sách này mô tả cách dịch vụ xử lý thông tin tài khoản và tài liệu của người dùng.
            </p>

            <h3>1. Thu thập dữ liệu và Văn bản kiểm tra</h3>
            <ul>
              <li><strong>Lượt thử mới của khách (tối đa 300 ký tự):</strong> Văn bản được xử lý tạm trong bộ nhớ máy chủ; nội dung và các câu đối chiếu không được ghi vào cơ sở dữ liệu. Một số thông tin tác vụ như tên tệp, thời gian và trạng thái có thể được lưu; kết quả khách chỉ khả dụng trong bộ nhớ của tiến trình đang xử lý. Một số lượt thử trước thay đổi này có thể đã lưu câu đối chiếu.</li>
              <li><strong>Tài khoản đã đăng nhập:</strong> Văn bản gốc và báo cáo đối chiếu được lưu trong lịch sử tài khoản để bạn xem lại và có thể xóa từng lượt kiểm tra. Khi tìm nguồn công khai, hệ thống gửi cụm từ trích từ văn bản đến dịch vụ tìm kiếm web.</li>
              <li><strong>Thông tin tài khoản:</strong> Khi đăng nhập bằng Google, chúng tôi thu thập tên hiển thị và email đại diện để quản lý lịch sử kiểm tra cá nhân của bạn.</li>
            </ul>

            <h3>2. Quảng cáo Google AdSense & Cookies của bên thứ ba</h3>
            <ul>
              <li>C-checker hiện chưa hiển thị quảng cáo AdSense. Nếu quảng cáo được bật sau khi Google phê duyệt, Google và đối tác có thể dùng cookie hoặc công nghệ tương tự theo cài đặt của bạn và quy định áp dụng.</li>
              <li>Tìm hiểu cách Google sử dụng dữ liệu quảng cáo trong <a href="https://policies.google.com/technologies/ads" target="_blank" rel="noopener noreferrer">Chính sách về quảng cáo và quyền riêng tư</a>, hoặc quản lý tùy chọn tại <a href="https://myadcenter.google.com/" target="_blank" rel="noopener noreferrer">Trung tâm quảng cáo của Google</a>.</li>
            </ul>

            <h3>3. Bảo mật dữ liệu</h3>
            <p>
              Tất cả kết nối giữa trình duyệt của bạn và máy chủ C-checker đều được mã hóa qua chuẩn kết nối an toàn HTTPS (SSL). Dữ liệu lịch sử kiểm tra chỉ hiển thị riêng cho tài khoản cá nhân của bạn.
            </p>

            <h3>4. Thay đổi chính sách</h3>
            <p>
              Chúng tôi có thể cập nhật chính sách bảo mật này theo thời gian. Mọi thay đổi sẽ được công bố trực tiếp tại trang này.
            </p>
          </div>
        );

      case 'terms':
        return (
          <div className="c-modal-article">
            <h2>📋 Điều khoản dịch vụ (Terms of Service)</h2>
            
            <p>
              Bằng việc truy cập và sử dụng hệ thống <strong>C-checker</strong>, bạn đồng ý tuân thủ các điều khoản và điều kiện sử dụng dưới đây:
            </p>

            <h3>1. Mục đích sử dụng</h3>
            <p>
              C-checker được cung cấp nhằm mục đích hỗ trợ học thuật, nghiên cứu và giáo dục. Người dùng chịu trách nhiệm cá nhân đối với nội dung văn bản mà mình đăng tải lên hệ thống.
            </p>

            <h3>2. Quy định sử dụng hợp lý</h3>
            <ul>
              <li>Không tải lên các nội dung vi phạm pháp luật, chứa mã độc, nội dung phỉ báng hoặc xâm phạm quyền riêng tư của người khác.</li>
              <li>Không tự động hóa (botnet/scraper) để gửi yêu cầu spam gây quá tải hệ thống máy chủ.</li>
            </ul>

            <h3>3. Quyền sở hữu trí tuệ</h3>
            <p>
              Bạn giữ các quyền đối với văn bản và tài liệu theo quy định áp dụng. Việc sử dụng C-checker không chuyển quyền sở hữu nội dung của bạn cho C-checker.
            </p>

            <h3>4. Miễn trừ trách nhiệm</h3>
            <p>
              Hệ thống sử dụng AI (MiniLM) và các thuật toán tìm kiếm đối chiếu tự động để đưa ra báo cáo trùng lặp mang tính tham khảo. Kết quả của C-checker không cấu thành văn bản pháp lý chính thức. Quyết định cuối cùng về tính nguyên bản thuộc về người dùng và các cơ sở giáo dục.
            </p>
          </div>
        );

      case 'about':
        return (
          <div className="c-modal-article">
            <h2>ℹ️ Giới thiệu dự án C-checker</h2>
            
            <p className="c-modal-lead">
              <strong>C-checker</strong> là công cụ hỗ trợ tìm nguồn công khai và rà soát mức độ tương đồng trong văn bản tiếng Trung.
            </p>

            <h3>Sứ mệnh của chúng tôi</h3>
            <p>
              Tiếng Trung không dùng khoảng trắng để phân tách từ như một số ngôn ngữ viết bằng chữ cái Latin. C-checker kết hợp một số phép so khớp chuỗi với mô hình ngữ nghĩa đa ngữ để hỗ trợ người viết kiểm tra nguồn và xem lại các đoạn có điểm tương đồng.
            </p>

            <h3>Công nghệ cốt lõi</h3>
            <ul>
              <li><strong>MiniLM Semantic:</strong> Tạo biểu diễn vector để ước lượng độ gần ngữ nghĩa; điểm số có thể bỏ sót hoặc đánh dấu nhầm.</li>
              <li><strong>Thuật toán LCS (Longest Common Subsequence):</strong> Tìm chuỗi con chung dài nhất giữa hai đoạn văn.</li>
              <li><strong>N-gram & tìm kiếm web:</strong> So sánh bigram/trigram và truy vấn một số trang web công khai; kết quả không bao phủ toàn bộ Internet.</li>
            </ul>
          </div>
        );

      case 'contact':
        return (
          <div className="c-modal-article">
            <h2>📫 Thông tin liên hệ & Hỗ trợ</h2>
            <p>
              Nếu bạn có bất kỳ câu hỏi, đóng góp ý kiến hoặc phản hồi về tính năng của C-checker, xin vui lòng liên hệ với đội ngũ phát triển qua các kênh sau:
            </p>

            <div className="c-contact-cards">
              <div className="c-contact-card">
                <div className="c-contact-icon">✉️</div>
                <div className="c-contact-detail">
                  <strong>Email hỗ trợ chính:</strong>
                  <a href="mailto:longnp@c-checker.io.vn">longnp@c-checker.io.vn</a>
                </div>
              </div>
              <div className="c-contact-card">
                <div className="c-contact-icon">🌐</div>
                <div className="c-contact-detail">
                  <strong>Website chính thức:</strong>
                  <a href="https://www.c-checker.io.vn" target="_blank" rel="noopener noreferrer">https://www.c-checker.io.vn</a>
                </div>
              </div>
            </div>

            <div className="c-contact-form-notice">
              <p>⏱️ Thời gian phản hồi email thông thường: Trong vòng 24 - 48 giờ làm việc.</p>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="c-modal-backdrop" onClick={onClose}>
      <div className="c-modal-container" onClick={(e) => e.stopPropagation()}>
        <button className="c-modal-close" onClick={onClose} title="Đóng">
          ✕
        </button>
        <div className="c-modal-body">
          {renderContent()}
        </div>
        <div className="c-modal-footer">
          <button className="c-btn c-btn--primary" onClick={onClose}>
            Đóng cửa sổ
          </button>
        </div>
      </div>
    </div>
  );
}
