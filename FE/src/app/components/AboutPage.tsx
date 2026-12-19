import { useNavigate } from 'react-router';

interface AboutPageProps {
  onBack?: () => void;
}

export function AboutPage({ onBack }: AboutPageProps) {
  const navigate = useNavigate();
  const handleBack = onBack || (() => navigate('/'));

  return (
    <div className="c-page-layout">
      <div className="c-page-container">
        <button className="c-page-back-btn" onClick={handleBack}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16">
            <path d="M19 12H5M12 19l-7-7 7-7" />
          </svg>
          Quay lại trang chủ
        </button>

        <header className="c-page-hero">
          <div className="c-seal-mark" style={{ marginBottom: 16 }}>
            <span className="c-seal-text">考证</span>
            <span className="c-seal-sub">TỔNG QUAN HỆ THỐNG C-CHECKER</span>
          </div>
          <h1 className="c-page-title">Hệ thống khảo chứng &amp; đối soát văn bản tiếng Trung</h1>
          <p className="c-page-subtitle">
            Công cụ hỗ trợ phân tích mức độ tương đồng trong văn bản tiếng Trung và giúp người viết kiểm tra các nguồn công khai.
          </p>
        </header>

        <div className="c-page-content">
          {/* Mission Section */}
          <section className="c-about-section">
            <h2 className="c-page-section-title">Sứ mệnh vì sự Liêm chính Học thuật</h2>
            <div className="c-about-mission">
              <p className="c-about-text">
                Tiếng Trung không dùng khoảng trắng để phân tách từ như một số ngôn ngữ viết bằng chữ cái Latin. Vì vậy, việc so sánh văn bản cần tính đến cách phân đoạn câu và token. C-checker kết hợp một số phép so khớp chuỗi với mô hình ngữ nghĩa đa ngữ để hỗ trợ rà soát các nguồn công khai.
              </p>
              <p className="c-about-text">
                <strong>C-checker</strong> được nghiên cứu và phát triển nhằm mang đến một giải pháp đối soát Hán văn chuyên biệt, minh bạch và hoàn toàn miễn phí. Chúng tôi xây dựng hệ thống như một người trợ lý học thuật đắc lực giúp người học tự hoàn thiện tác phẩm, tôn trọng chuẩn mực trích dẫn và nâng cao giá trị nghiên cứu khoa học.
              </p>
            </div>
          </section>

          {/* Core Technologies */}
          <section className="c-about-section">
            <h2 className="c-page-section-title">Nền tảng Công nghệ &amp; Thuật toán Kép</h2>
            <div className="c-about-tech-grid">
              <article className="c-about-tech-card">
                <span className="c-tech-label">SEMANTIC AI</span>
                <h3>Mô hình embedding MiniLM</h3>
                <p>
                  Mô hình Transformer đa ngữ tạo biểu diễn vector 384 chiều để ước lượng độ gần ngữ nghĩa giữa các câu. Điểm gần nghĩa giúp tìm vị trí cần xem lại, nhưng có thể bỏ sót hoặc đánh dấu nhầm và không tự kết luận đạo văn.
                </p>
              </article>

              <article className="c-about-tech-card">
                <span className="c-tech-label">LEXICAL MATCH</span>
                <h3>Thuật toán LCS (Chuỗi con dài nhất)</h3>
                <p>
                  Longest Common Subsequence — Đo dãy token chung dài nhất theo cùng thứ tự trong văn bản khảo sát và nguồn đối chiếu. Phép đo có thể nhận ra một số chỉnh sửa nhỏ, nhưng không xác định trích dẫn có hợp lệ hay không.
                </p>
              </article>

              <article className="c-about-tech-card">
                <span className="c-tech-label">N-GRAM ANALYSIS</span>
                <h3>Phân tích Tổ hợp N-gram</h3>
                <p>
                  So khớp các nhóm hai token (bigram) và ba token (trigram), rồi dùng điểm cao hơn. Kết quả phụ thuộc vào cách phân đoạn và không tự phân biệt cụm thuật ngữ phổ biến với nội dung sao chép.
                </p>
              </article>

              <article className="c-about-tech-card">
                <span className="c-tech-label">SCRIPT LIMIT</span>
                <h3>Giới hạn Giản thể &amp; Phồn thể</h3>
                <p>
                  C-checker không tự chuyển đổi giữa chữ Hán giản thể (简体) và phồn thể (繁體). Khác biệt ký tự có thể làm giảm điểm so khớp câu chữ; điểm ngữ nghĩa có thể hỗ trợ tìm một số cặp gần nghĩa nhưng không bảo đảm phát hiện hết.
                </p>
              </article>
            </div>
          </section>

          {/* Target Audience */}
          <section className="c-about-section">
            <h2 className="c-page-section-title">Đối tượng Đồng hành</h2>
            <div className="c-about-audience">
              <div className="c-about-audience-item">
                <div className="c-audience-badge">I</div>
                <div>
                  <strong>Sinh viên &amp; Học viên Cao học</strong>
                  <p>Tự rà soát luận văn tốt nghiệp, tiểu luận chuyên ngành trước khi trình hội đồng, chủ động khắc phục sai sót trích dẫn vô thức.</p>
                </div>
              </div>

              <div className="c-about-audience-item">
                <div className="c-audience-badge">II</div>
                <div>
                  <strong>Giảng viên &amp; Hội đồng Thẩm định</strong>
                  <p>Hỗ trợ mở một số nguồn công khai và rà soát các đoạn tương đồng trong báo cáo, bài thu hoạch và công trình nghiên cứu.</p>
                </div>
              </div>

              <div className="c-about-audience-item">
                <div className="c-audience-badge">III</div>
                <div>
                  <strong>Nhà nghiên cứu &amp; Tác giả</strong>
                  <p>Rà soát một số đoạn tương đồng và mở nguồn công khai để tự kiểm tra trích dẫn trước khi gửi bản thảo.</p>
                </div>
              </div>
            </div>
          </section>

          {/* Statement of Principle */}
          <section className="c-about-section">
            <div className="c-article-note" style={{ borderLeftColor: 'var(--c-accent)' }}>
              <strong>Tuyên bố về Giới hạn Kỹ thuật:</strong> Kết quả điểm tương đồng do C-checker cung cấp là chỉ số tính toán hỗ trợ tham khảo. Tỷ lệ % tương đồng không đồng nhất với kết luận về mặt đạo văn, và không thay thế phán quyết chuyên môn của giảng viên, hội đồng nghiệm thu hoặc cơ quan học thuật có thẩm quyền.
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
