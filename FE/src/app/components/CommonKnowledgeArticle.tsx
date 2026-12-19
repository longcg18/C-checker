import { Link, useNavigate } from 'react-router';

export function CommonKnowledgeArticle() {
  const navigate = useNavigate();
  return (
    <article className="c-page-layout c-article-layout">
      <div className="c-page-container">
        <button className="c-page-back-btn" onClick={() => navigate('/kien-thuc')}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16" aria-hidden="true">
            <path d="M19 12H5M12 19l-7-7 7-7" />
          </svg>
          Quay lại mục Kiến thức
        </button>
        <header className="c-page-hero">
          <div className="c-page-hero-badge">Liêm chính học thuật</div>
          <h1 className="c-page-title">Kiến thức phổ thông có cần trích dẫn không?</h1>
          <p className="c-page-subtitle">
            Tiêu chí xác định kiến thức phổ thông (common knowledge), phân biệt giữa sự thật hiển nhiên và dữ liệu nghiên cứu cần trích dẫn trong văn bản tiếng Trung.
          </p>
          <div className="c-article-byline">Ban biên tập C-checker · Cập nhật 19/12/2026 · 7 phút đọc</div>
        </header>

        <div className="c-page-content c-article-content">
          <section>
            <p>
              &ldquo;Đây có phải kiến thức ai cũng biết không, hay mình cần trích dẫn nguồn?&rdquo; — là câu hỏi mà hầu như người viết luận văn nào cũng từng băn khoăn ít nhất một lần. Thay vì đưa ra định nghĩa chung chung, bài viết này liệt kê các tình huống cụ thể để bạn tự đối chiếu.
            </p>
          </section>

          <section>
            <h2>Kiến thức phổ thông (common knowledge) là gì?</h2>
            <p>
              Kiến thức phổ thông thường là thông tin được nhiều người trong nhóm độc giả dự kiến biết hoặc có thể kiểm chứng dễ dàng ở nhiều tài liệu tham khảo. Đây là cách cân nhắc, không phải bộ tiêu chí cứng áp dụng giống nhau cho mọi ngành và mọi cơ sở đào tạo:
            </p>
            <ol className="c-article-steps">
              <li>Thông tin quen thuộc với nhóm độc giả của bài viết, trong phạm vi chủ đề đang bàn.</li>
              <li>Thông tin cơ bản có thể kiểm chứng ở nhiều tài liệu tham khảo đáng tin cậy, thay vì phụ thuộc vào một nghiên cứu hoặc cách diễn giải riêng.</li>
              <li>Thông tin không phải là kết luận chuyên môn còn tranh luận, số liệu cụ thể hay ý tưởng/diễn giải của một tác giả.</li>
            </ol>
            <p>Nếu còn phân vân, nhất là với thông tin chuyên ngành hoặc yêu cầu của trường, hãy <strong>trích dẫn nguồn phù hợp</strong> hoặc hỏi giảng viên hướng dẫn.</p>
          </section>

          <section>
            <h2>Các tình huống cụ thể</h2>

            <h3>Không cần trích dẫn</h3>
            <ul className="c-check-list">
              <li><strong>Ví dụ đơn giản với độc giả phổ thông:</strong> &ldquo;Một tuần có bảy ngày.&rdquo; — Có thể được xem là kiến thức phổ thông trong nhiều ngữ cảnh, nhưng mức độ quen thuộc còn tùy đối tượng đọc.</li>
              <li><strong>Thông tin về cấu trúc chính tài liệu:</strong> &ldquo;Chương 3 trình bày phương pháp nghiên cứu của đề tài này.&rdquo; — Đây là thông tin về cách tổ chức bài viết của chính tác giả, không cần nguồn bên ngoài.</li>
            </ul>

            <h3>Cần trích dẫn</h3>
            <ul className="c-check-list">
              <li><strong>Số liệu thống kê cụ thể, có thể biến động:</strong> &ldquo;Theo Bộ Giáo dục Trung Quốc (2022), số lượng Học viện Khổng Tử trên toàn cầu là...&rdquo; — Con số cụ thể luôn cần gắn với nguồn công bố.</li>
              <li><strong>Nhận định, đánh giá, phân loại học thuật của riêng tác giả:</strong> &ldquo;Vương Phương (2018) phân loại các lỗi phát âm của người học tiếng Hán thành bốn nhóm chính.&rdquo; — Đây là công trình phân loại riêng, không phải kiến thức mặc nhiên.</li>
              <li><strong>Kết quả nghiên cứu, khảo sát thực nghiệm:</strong> Bất kỳ số liệu nào từ khảo sát đều cần trích dẫn.</li>
              <li><strong>Thông tin bạn phải tra cứu mới biết:</strong> Nếu bản thân bạn phải tra cứu để tìm ra thông tin đó, rất có thể người đọc cũng cần nguồn kiểm chứng.</li>
              <li><strong>Quy tắc chuyên ngành:</strong> Mô tả Pinyin như công cụ phiên âm/chính tả chuẩn hóa là thông tin có quy định chính thức, nên dẫn nguồn phù hợp thay vì mặc định là kiến thức phổ thông.</li>
            </ul>
          </section>

          <section>
            <h2>Trường hợp mơ hồ: Kiến thức phổ thông trong ngành hẹp</h2>
            <p>
              Một thông tin có thể quen thuộc với người trong ngành nhưng xa lạ với độc giả ngoài ngành. Chẳng hạn, nhiều chữ Hán thuộc loại hình thanh có một thành tố thường gợi nghĩa và một thành tố thường gợi âm; đây là mô tả về một nhóm chữ, không phải quy tắc đúng với mọi chữ Hán.
            </p>
            <p>
              Trong trường hợp này, hãy cân nhắc <strong>đối tượng đọc chính, mức độ chuyên môn của thông tin và hướng dẫn nơi nộp bài</strong>. Nếu thông tin quan trọng với lập luận hoặc có thể cần kiểm chứng, dẫn nguồn vẫn giúp người đọc tìm hiểu thêm.
            </p>
          </section>

          <section>
            <h2>Nguyên tắc an toàn khi còn phân vân</h2>
            <div className="c-article-note">
              <strong>Nguyên tắc thực hành:</strong> Khi phân vân, hãy chọn <strong>trích dẫn nguồn phù hợp</strong> hoặc hỏi giảng viên hướng dẫn. Việc có cần dẫn nguồn còn tùy quy định của trường, tạp chí và loại thông tin; làm theo hướng dẫn nơi bạn nộp bài.
            </div>
            <p>
              Khi kiểm tra luận văn bằng C-checker, điểm tương đồng cao chỉ cho biết cần đối chiếu câu chữ với nguồn được hiển thị. Nó không xác định liệu thông tin có phải kiến thức phổ thông hay kết luận rằng bạn cần thêm trích dẫn; hãy tự kiểm tra ngữ cảnh và quy định trích dẫn áp dụng.
            </p>
          </section>
          <section>
            <h2>Tài liệu tham khảo</h2>
            <p>Ranh giới giữa thông tin phổ thông và thông tin cần dẫn nguồn phụ thuộc lĩnh vực và độc giả; khi không chắc, hãy theo yêu cầu của giảng viên hoặc nơi xuất bản.</p>
            <ul className="c-guide-list">
              <li><a href="https://writing.wisc.edu/about-documentation-styles/" target="_blank" rel="noreferrer">UW–Madison Writing Center: About Documentation Styles</a></li>
              <li><a href="https://writing.wisc.edu/handbook/academicwriting/quotingsources/" target="_blank" rel="noreferrer">UW–Madison Writing Center: Quoting and Paraphrasing</a></li>
              <li><a href="https://en.moe.gov.cn/Resources/Laws_and_Policies/201506/t20150626_191388.html" target="_blank" rel="noreferrer">Ministry of Education of the People’s Republic of China: Law on the Standard Spoken and Written Chinese Language</a></li>
            </ul>
          </section>
        </div>
      </div>
    </article>
  );
}
