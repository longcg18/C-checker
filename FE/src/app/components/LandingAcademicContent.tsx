import React from 'react';
import { Link } from 'react-router';

export function LandingAcademicContent() {
  return (
    <section className="c-academic-landing" aria-label="Đối chiếu văn bản và thông tin về C-checker">
      {/* ── 1. Hero Summary & Academic Principles ── */}
      <div className="c-academic-hero">
        <div className="c-seal-mark">
          <span className="c-seal-text">考证</span>
          <span className="c-seal-sub">ĐỐI CHIẾU VĂN BẢN TIẾNG TRUNG</span>
        </div>
        <h2 className="c-academic-hero-title">
          Công cụ đối chiếu văn bản tiếng Trung và tìm nguồn công khai
        </h2>
        <p className="c-academic-hero-lead">
          C-checker tìm một số trang web công khai có thể đối chiếu với văn bản, rồi xếp hạng mức độ giống nhau bằng token, LCS, N-gram và mô hình ngữ nghĩa MiniLM. Báo cáo giúp người viết xác định đoạn cần xem lại; kết quả có thể bỏ sót nguồn hoặc đánh dấu nhầm và không tự kết luận đạo văn.
        </p>

        {/* 4 Core Pillars - Minimalist & Scholarly */}
        <div className="c-academic-pillars">
          <div className="c-pillar-item">
            <div className="c-pillar-number">I</div>
            <div className="c-pillar-content">
              <h3 className="c-pillar-title">Tìm nguồn công khai</h3>
              <p className="c-pillar-desc">
                Truy vấn web theo các cụm từ trong văn bản và tải một số trang ứng viên để đối chiếu; nguồn riêng tư hoặc không được lập chỉ mục có thể không xuất hiện.
              </p>
            </div>
          </div>

          <div className="c-pillar-item">
            <div className="c-pillar-number">II</div>
            <div className="c-pillar-content">
              <h3 className="c-pillar-title">So khớp token</h3>
              <p className="c-pillar-desc">
                Jieba phân đoạn văn bản tiếng Trung để so sánh LCS và các cụm token bigram/trigram. Kết quả phụ thuộc vào cách phân đoạn.
              </p>
            </div>
          </div>

          <div className="c-pillar-item">
            <div className="c-pillar-number">III</div>
            <div className="c-pillar-content">
              <h3 className="c-pillar-title">Điểm tương đồng tham khảo</h3>
              <p className="c-pillar-desc">
                Báo cáo không kiểm tra APA và không biết đoạn trùng đã được trích dẫn hợp lệ hay chưa; người dùng cần tự mở nguồn để đánh giá.
              </p>
            </div>
          </div>

          <div className="c-pillar-item">
            <div className="c-pillar-number">IV</div>
            <div className="c-pillar-content">
              <h3 className="c-pillar-title">Lưu trữ và quyền riêng tư</h3>
              <p className="c-pillar-desc">
                Lượt thử mới của khách không ghi nội dung vào cơ sở dữ liệu; kết quả tạm chỉ có trong bộ nhớ máy chủ. Lịch sử của tài khoản đăng nhập được lưu để xem lại.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ── 2. How It Works (Scholarly Pipeline) ── */}
      <div className="c-academic-section">
        <div className="c-section-header">
          <h2 className="c-section-title">Tiến trình phân tích &amp; đối soát 4 giai đoạn</h2>
          <p className="c-section-subtitle">
            Cơ chế đối chiếu khép kín kết hợp giữa phân tích ký tự học (Lexical) và học máy ngữ nghĩa (Semantic Embedding).
          </p>
        </div>

        <div className="c-pipeline-grid">
          <div className="c-pipeline-node">
            <div className="c-node-head">
              <span className="c-node-phase">Giai đoạn 1</span>
              <h3 className="c-node-title">Tiền xử lý Hán tự</h3>
            </div>
            <p className="c-node-desc">
              Chuẩn hóa mã hóa Unicode UTF-8, ngắt phân đoạn câu dựa trên ngữ pháp và hệ dấu câu tiếng Trung chuẩn (。？！；).
            </p>
          </div>

          <div className="c-pipeline-node">
            <div className="c-node-head">
              <span className="c-node-phase">Giai đoạn 2</span>
              <h3 className="c-node-title">Đối soát chuỗi LCS &amp; N-gram</h3>
            </div>
            <p className="c-node-desc">
              LCS tìm dãy token chung theo thứ tự. N-gram tính điểm cho cả cặp và bộ ba token liên tiếp, rồi dùng điểm cao hơn. Các điểm số hỗ trợ rà soát, không tự kết luận đạo văn.
            </p>
          </div>

          <div className="c-pipeline-node">
            <div className="c-node-head">
              <span className="c-node-phase">Giai đoạn 3</span>
              <h3 className="c-node-title">Mô hình hóa Vector MiniLM</h3>
            </div>
            <p className="c-node-desc">
              Chuyển hóa câu văn thành không gian vector 384 chiều, đo lường khoảng cách Cosine để nhận diện các câu paraphrase.
            </p>
          </div>

          <div className="c-pipeline-node">
            <div className="c-node-head">
              <span className="c-node-phase">Giai đoạn 4</span>
              <h3 className="c-node-title">Báo cáo kiểm chứng câu</h3>
            </div>
            <p className="c-node-desc">
              Xác lập tỷ lệ phần trăm tương đồng toàn bài, đánh dấu trực quan từng câu trùng lặp kèm trích dẫn văn bản đối chứng.
            </p>
          </div>
        </div>
      </div>

      {/* ── 3. Academic Comparison Matrix ── */}
      <div className="c-academic-section c-academic-section--framed">
        <div className="c-section-header">
          <h2 className="c-section-title">Đặc tính kỹ thuật chuyên biệt cho chữ Hán</h2>
          <p className="c-section-subtitle">
            Các thành phần C-checker dùng để tìm nguồn công khai, đo mức độ tương đồng và giúp người dùng tự kiểm tra ngữ cảnh.
          </p>
        </div>

        <div className="c-comparison-table-wrap">
          <table className="c-comparison-table">
            <thead>
              <tr>
                <th scope="col">Tiêu chí đối chiếu</th>
                <th scope="col">Thành phần</th>
                <th scope="col">Vai trò</th>
                <th scope="col" className="c-col-seal">Giới hạn cần biết</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="c-table-criteria"><strong>Tìm nguồn công khai</strong></td>
                <td>DDGS truy vấn web và lấy một số trang ứng viên</td>
                <td className="c-col-seal">Không bao phủ nguồn bị chặn, riêng tư hoặc chưa được lập chỉ mục</td>
              </tr>
              <tr>
                <td className="c-table-criteria"><strong>So khớp câu chữ</strong></td>
                <td>LCS và N-gram 2/3 token so sánh token</td>
                <td className="c-col-seal">Có thể tăng điểm với thuật ngữ hoặc cụm từ phổ biến</td>
              </tr>
              <tr>
                <td className="c-table-criteria"><strong>So khớp ngữ nghĩa</strong></td>
                <td>Mô hình đa ngữ MiniLM ước lượng độ gần giữa hai câu</td>
                <td className="c-col-seal">Điểm gần nghĩa không tự chứng minh đạo văn</td>
              </tr>
              <tr>
                <td className="c-table-criteria"><strong>Báo cáo theo câu</strong></td>
                <td>Hiển thị điểm và trang nguồn để người dùng rà soát</td>
                <td className="c-col-seal">Người dùng cần tự kiểm tra trích dẫn và ngữ cảnh</td>
              </tr>
              <tr>
                <td className="c-table-criteria"><strong>Lượt thử của khách</strong></td>
                <td>Tối đa 300 ký tự, không cần đăng nhập</td>
                <td className="c-col-seal">Kết quả chỉ có trong bộ nhớ của tiến trình xử lý</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* ── 4. Use Cases ── */}
      <div className="c-academic-section">
        <div className="c-section-header">
          <h2 className="c-section-title">Phạm vi ứng dụng trong nghiên cứu &amp; đào tạo</h2>
          <p className="c-section-subtitle">
            Cung cấp công cụ tham khảo để người học và nhà nghiên cứu tự rà soát văn bản Hán ngữ.
          </p>
        </div>

        <div className="c-usecase-grid">
          <div className="c-usecase-card">
            <div className="c-usecase-role">Học viên &amp; Sinh viên</div>
            <h3 className="c-usecase-title">Khóa luận &amp; Luận văn tốt nghiệp</h3>
            <p className="c-usecase-text">
              Hỗ trợ sinh viên ngành Ngôn ngữ Trung Quốc, Sư phạm tiếng Trung tự rà soát văn bản trước khi trình hội đồng, 
              chủ động điều chỉnh các sai sót trích dẫn vô ý.
            </p>
            <ul className="c-usecase-list">
              <li>Rà soát chương Tổng quan tư liệu &amp; Cơ sở lý luận</li>
              <li>Mở nguồn công khai được tìm thấy để tự kiểm tra trích dẫn ngữ liệu</li>
              <li>Đối chiếu điểm tương đồng tham khảo với quy định của cơ sở đào tạo</li>
            </ul>
          </div>

          <div className="c-usecase-card">
            <div className="c-usecase-role">Tác giả &amp; Nhà nghiên cứu</div>
            <h3 className="c-usecase-title">Bài báo khoa học &amp; Đề tài NCKH</h3>
            <p className="c-usecase-text">
              Hỗ trợ tác giả rà soát một số đoạn tương đồng và mở nguồn công khai để tự xem lại bản thảo trước khi gửi đi.
            </p>
            <ul className="c-usecase-list">
              <li>Kiểm tra một số nguồn công khai có thể đối chiếu</li>
              <li>Tra cứu hướng dẫn APA 7 cho nguồn tiếng Trung và làm theo yêu cầu nơi nộp bài</li>
              <li>Tự đánh giá tính độc lập của luận cứ sau khi xem nguồn và ngữ cảnh</li>
            </ul>
          </div>

          <div className="c-usecase-card">
            <div className="c-usecase-role">Biên phiên dịch học thuật</div>
            <h3 className="c-usecase-title">Dịch thuật &amp; Đối chiếu ngữ liệu Hán - Việt</h3>
            <p className="c-usecase-text">
              Hỗ trợ dịch giả đối chiếu một số đoạn trong bản dịch với nguồn công khai được tìm thấy.
            </p>
            <ul className="c-usecase-list">
              <li>Tránh trùng lặp diễn đạt vô thức với các bản dịch tiền nhiệm</li>
              <li>Chuẩn hóa thuật ngữ chuyên ngành Hán - Việt</li>
              <li>Tự kiểm tra cách dùng thuật ngữ theo ngữ cảnh</li>
            </ul>
          </div>
        </div>
      </div>

      {/* ── 5. Featured Knowledge Base Articles ── */}
      <div className="c-academic-section c-academic-section--framed">
        <div className="c-section-header">
          <h2 className="c-section-title">Chuyên đề nghiên cứu &amp; Cẩm nang trích dẫn</h2>
          <p className="c-section-subtitle">
            Tuyển tập tài liệu hướng dẫn kỹ năng viết và xử lý văn bản tiếng Trung học thuật do C-checker biên soạn.
          </p>
        </div>

        <div className="c-articles-grid">
          <article className="c-article-card">
            <span className="c-article-category">PHƯƠNG PHÁP VIẾT</span>
            <h3 className="c-article-title">
              <Link to="/kien-thuc/cach-giam-ty-le-trung-lap-ma-khong-lam-sai-y">
                Cách xử lý văn bản bị đánh dấu tương đồng có trách nhiệm
              </Link>
            </h3>
            <p className="c-article-excerpt">
              Cách mở nguồn, kiểm tra trích dẫn và sửa văn bản theo quy định học thuật thay vì chỉ tìm cách hạ điểm.
            </p>
            <div className="c-article-footer">
              <Link to="/kien-thuc/cach-giam-ty-le-trung-lap-ma-khong-lam-sai-y" className="c-article-link">
                Xem chuyên đề →
              </Link>
            </div>
          </article>

          <article className="c-article-card">
            <span className="c-article-category">CHUẨN TRÍCH DẪN</span>
            <h3 className="c-article-title">
              <Link to="/kien-thuc/cach-trich-dan-tai-lieu-tieng-trung-theo-apa">
                Cách trích dẫn tài liệu tiếng Trung theo chuẩn APA 7
              </Link>
            </h3>
            <p className="c-article-excerpt">
              Nguyên tắc trích dẫn nguồn chữ Hán, cách ghi Pinyin, dịch nghĩa tiêu đề và bộ ví dụ chi tiết cho sách chuyên khảo, bài báo tạp chí và luận văn.
            </p>
            <div className="c-article-footer">
              <Link to="/kien-thuc/cach-trich-dan-tai-lieu-tieng-trung-theo-apa" className="c-article-link">
                Xem chuyên đề →
              </Link>
            </div>
          </article>

          <article className="c-article-card">
            <span className="c-article-category">NGƯỠNG ĐÁNH GIÁ</span>
            <h3 className="c-article-title">
              <Link to="/kien-thuc/bao-nhieu-phan-tram-trung-lap-thi-yen-tam">
                Cách đánh giá điểm tương đồng trước khi nộp bài
              </Link>
            </h3>
            <p className="c-article-excerpt">
              Cách dùng quy định của nơi nhận bài, nguồn đối chiếu và ngữ cảnh để rà soát điểm tương đồng.
            </p>
            <div className="c-article-footer">
              <Link to="/kien-thuc/bao-nhieu-phan-tram-trung-lap-thi-yen-tam" className="c-article-link">
                Xem chuyên đề →
              </Link>
            </div>
          </article>

          <article className="c-article-card">
            <span className="c-article-category">KỸ THUẬT PARAPHRASE</span>
            <h3 className="c-article-title">
              <Link to="/kien-thuc/cach-paraphrase-tieng-trung-dung-cach">
                Cách paraphrase tiếng Trung đúng cách và tránh đạo văn
              </Link>
            </h3>
            <p className="c-article-excerpt">
              Phương pháp diễn đạt lại văn bản tiếng Trung mà không làm biến đổi sắc thái khẳng định, nguyên tắc dẫn nguồn và các lỗi sai ngữ nghĩa thường gặp.
            </p>
            <div className="c-article-footer">
              <Link to="/kien-thuc/cach-paraphrase-tieng-trung-dung-cach" className="c-article-link">
                Xem chuyên đề →
              </Link>
            </div>
          </article>

          <article className="c-article-card">
            <span className="c-article-category">TÀI LIỆU THAM KHẢO</span>
            <h3 className="c-article-title">
              <Link to="/kien-thuc/cach-ghi-tai-lieu-tham-khao-tieng-trung-trong-luan-van-tieng-viet">
                Cách ghi tài liệu tham khảo tiếng Trung trong luận văn tiếng Việt
              </Link>
            </h3>
            <p className="c-article-excerpt">
              Hướng dẫn bảo lưu chữ Hán, quy ước lựa chọn giữa âm Hán Việt và Pinyin, dịch tiêu đề tài liệu và trật tự sắp xếp danh mục tài liệu tham khảo chuẩn.
            </p>
            <div className="c-article-footer">
              <Link to="/kien-thuc/cach-ghi-tai-lieu-tham-khao-tieng-trung-trong-luan-van-tieng-viet" className="c-article-link">
                Xem chuyên đề →
              </Link>
            </div>
          </article>

          <article className="c-article-card">
            <span className="c-article-category">BẢNG KIỂM NỘP BÀI</span>
            <h3 className="c-article-title">
              <Link to="/kien-thuc/checklist-kiem-tra-luan-van-tieng-trung-truoc-khi-nop">
                Checklist kiểm tra luận văn tiếng Trung trước khi nộp
              </Link>
            </h3>
            <p className="c-article-excerpt">
              Bảng kiểm rà soát toàn diện: trích dẫn nguồn, tính thống nhất hệ chữ Giản/Phồn, cấu trúc bố cục, phụ lục và các chỉ số trong báo cáo kiểm tra.
            </p>
            <div className="c-article-footer">
              <Link to="/kien-thuc/checklist-kiem-tra-luan-van-tieng-trung-truoc-khi-nop" className="c-article-link">
                Xem chuyên đề →
              </Link>
            </div>
          </article>
        </div>

        <div className="c-section-cta">
          <Link to="/kien-thuc" className="c-btn-scholarly">
            Xem toàn bộ 22 bài hướng dẫn tiếng Trung →
          </Link>
        </div>
      </div>

      {/* ── 6. Comprehensive FAQs (8 In-Depth Academic Questions) ── */}
      <div className="c-academic-section">
        <div className="c-section-header">
          <h2 className="c-section-title">Giải đáp thắc mắc về kiểm chứng văn bản</h2>
          <p className="c-section-subtitle">
            Làm rõ các vấn đề cốt lõi về bản chất điểm tương đồng, thuật toán và quyền riêng tư dữ liệu học thuật.
          </p>
        </div>

        <div className="c-faq-scholarly-grid">
          <div className="c-faq-entry">
            <h3 className="c-faq-question">
              Điểm tương đồng kỹ thuật (Similarity) khác với đạo văn (Plagiarism) như thế nào?
            </h3>
            <div className="c-faq-answer">
              <p>
                Điểm tương đồng của C-checker là điểm tổng hợp từ các phép so khớp theo câu, không phải tỷ lệ phần trăm ký tự hay phần trăm bài viết sao chép.
                Đạo văn là kết luận mang tính học thuật về việc có hay không hành vi sử dụng tư tưởng hoặc câu chữ của người khác mà không dẫn nguồn hợp lệ. 
                Điểm tương đồng không cho biết một đoạn đã được trích dẫn đúng hay chưa. Người đọc cần mở nguồn, kiểm tra ngữ cảnh, dấu trích dẫn và quy định của cơ sở đào tạo; không có một tỷ lệ đơn lẻ nào tự xác nhận bài viết liêm chính.
              </p>
            </div>
          </div>

          <div className="c-faq-entry">
            <h3 className="c-faq-question">
              Vì sao kiểm tra văn bản tiếng Trung cần phương pháp tách biệt với tiếng Anh hay tiếng Việt?
            </h3>
            <div className="c-faq-answer">
              <p>
                Tiếng Trung thường không dùng khoảng trắng để phân cách từ, nên phân đoạn token ảnh hưởng đến phép so khớp. C-checker dùng Jieba, tìm kiếm web, LCS, N-gram và MiniLM để xếp hạng một số trang ứng viên. Hệ thống không tự chuyển đổi Giản thể và Phồn thể; khác biệt ký tự có thể làm giảm điểm so khớp câu chữ.
              </p>
            </div>
          </div>

          <div className="c-faq-entry">
            <h3 className="c-faq-question">
              C-checker kết hợp những thuật toán nào để tính toán kết quả?
            </h3>
            <div className="c-faq-answer">
              <p>
                Hệ thống vận hành cơ chế đa tầng:
              </p>
              <ul>
                <li><strong>MiniLM Semantic Embedding:</strong> Đo lường sự tương đồng về mặt ý niệm qua mô hình mạng nơ-ron Transformer.</li>
                <li><strong>LCS (Longest Common Subsequence):</strong> Đo độ dài dãy token chung theo cùng thứ tự.</li>
                <li><strong>N-gram Overlap:</strong> So sánh các cụm liên tiếp gồm hai hoặc ba token; hệ thống dùng điểm cao hơn.</li>
                <li><strong>Contiguous Match:</strong> Đo dãy token giống nhau dài nhất và liên tục.</li>
              </ul>
            </div>
          </div>

          <div className="c-faq-entry">
            <h3 className="c-faq-question">
              Văn bản gửi lên hệ thống có bị lưu lại hoặc rò rỉ bản thảo không?
            </h3>
            <div className="c-faq-answer">
              <p>
                Với lượt thử mới của khách (tối đa 300 ký tự), nội dung không được ghi vào cơ sở dữ liệu; kết quả chỉ khả dụng trong bộ nhớ của tiến trình xử lý. Một số lượt thử trước thay đổi này có thể đã lưu câu đối chiếu. Với tài khoản đăng nhập, văn bản và báo cáo được lưu trong lịch sử để chủ tài khoản xem hoặc xóa. Khi tìm nguồn công khai, hệ thống gửi cụm từ trích từ văn bản đến dịch vụ tìm kiếm web. Xem <Link to="/privacy">Chính sách bảo mật</Link> trước khi gửi tài liệu.
              </p>
            </div>
          </div>

          <div className="c-faq-entry">
            <h3 className="c-faq-question">
              Nên xử lý như thế nào khi một câu bị hệ thống đánh dấu màu đỏ?
            </h3>
            <div className="c-faq-answer">
              <p>
                Nhấp vào câu được đánh dấu để mở đoạn văn đối chiếu nguồn. Nếu câu đó trích dẫn định nghĩa hay số liệu của tác giả khác, 
                hãy bổ sung dấu ngoặc kép hoặc nguồn tham khảo chuẩn mực. Nếu là câu diễn giải của bạn, hãy tái cấu trúc câu văn bằng cách thay đổi 
                thành phần chủ - vị hoặc dùng từ ngữ của riêng bạn nhưng bảo lưu trọn vẹn ý tứ nghiên cứu.
              </p>
            </div>
          </div>

          <div className="c-faq-entry">
            <h3 className="c-faq-question">
              Hệ thống hỗ trợ những định dạng tệp tài liệu nào?
            </h3>
            <div className="c-faq-answer">
              <p>
                Khi đăng nhập bằng tài khoản Google, bạn có thể tải lên trực tiếp các tệp <strong>.docx (Microsoft Word)</strong>, 
                <strong>.pdf</strong> và <strong>.txt</strong>. Bộ trích xuất ngữ liệu sẽ tự động bóc tách nội dung chữ Hán để tiến hành phân tích.
              </p>
            </div>
          </div>

          <div className="c-faq-entry">
            <h3 className="c-faq-question">
              Nguyên tắc cơ bản để trích dẫn tài liệu chữ Hán theo chuẩn APA 7 là gì?
            </h3>
            <div className="c-faq-answer">
              <p>
                APA 7 thường yêu cầu chuyển tựa đề nguồn chữ phi Latinh sang chữ Latinh và kèm bản dịch trong ngoặc vuông, nhưng chi tiết tùy ngôn ngữ bài viết và hướng dẫn nơi nộp. Hãy kiểm tra yêu cầu của trường hoặc tạp chí; xem <Link to="/kien-thuc/cach-trich-dan-tai-lieu-tieng-trung-theo-apa">bài hướng dẫn và nguồn tham khảo</Link>.
              </p>
            </div>
          </div>

          <div className="c-faq-entry">
            <h3 className="c-faq-question">
              C-checker có phải là dịch vụ thương mại thu phí không?
            </h3>
            <div className="c-faq-answer">
              <p>
                Hiện tại, C-checker cung cấp miễn phí các chức năng trên website; một số tính năng như tải tệp yêu cầu đăng nhập và lượt thử của khách được giới hạn độ dài. Nếu quảng cáo được bật sau khi Google phê duyệt, thông tin này sẽ được cập nhật tại Chính sách bảo mật.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
