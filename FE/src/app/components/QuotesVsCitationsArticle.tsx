import { Link, useNavigate } from 'react-router';

export function QuotesVsCitationsArticle() {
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
          <div className="c-page-hero-badge">Tránh lỗi đạo văn</div>
          <h1 className="c-page-title">Khi nào cần đặt ngoặc kép và khi nào chỉ cần dẫn nguồn?</h1>
          <p className="c-page-subtitle">
            Phân định rõ ràng giữa trích dẫn nguyên văn và diễn giải (paraphrase), các trường hợp bắt buộc đặt dấu ngoặc kép và cách khắc phục lỗi đạo văn vô ý.
          </p>
          <div className="c-article-byline">Ban biên tập C-checker · Cập nhật 19/12/2026 · 8 phút đọc</div>
        </header>

        <div className="c-page-content c-article-content">
          <section>
            <p>
              Chỉ ghi tên tác giả và năm chưa đủ nếu bạn giữ nguyên câu chữ của nguồn mà không đánh dấu đó là trích dẫn trực tiếp. Khi diễn giải, hãy dùng cách viết của mình và dẫn nguồn cho ý tưởng; yêu cầu chi tiết còn tùy chuẩn trích dẫn và hướng dẫn của nơi nhận bài.
            </p>
          </section>

          <section>
            <h2>Hai hình thức sử dụng nguồn</h2>
            <p>Khi đưa ý tưởng của người khác vào bài viết, bạn có hai lựa chọn:</p>
            <ol className="c-article-steps">
              <li>
                <strong>Trích dẫn nguyên văn (quote):</strong> giữ y nguyên câu chữ của tác giả gốc, đánh dấu theo định dạng của chuẩn bạn dùng (ngoặc kép hoặc trích dẫn khối), và ghi nguồn cùng vị trí trích dẫn nếu chuẩn yêu cầu.
              </li>
              <li>
                <strong>Diễn giải (paraphrase):</strong> viết lại ý tưởng đó bằng cách hành văn của mình, đồng thời dẫn nguồn. Không dùng ngoặc kép nếu không giữ nguyên câu chữ, trừ khi quy định nơi nhận bài yêu cầu khác.
              </li>
            </ol>
            <p>
              Nếu chỉ đổi vài từ nhưng giữ sát cách diễn đạt của nguồn, hãy viết lại thực chất hơn hoặc trích nguyên văn phần chữ được giữ lại theo quy định áp dụng. Ghi nguồn là cần thiết trong cả hai trường hợp; chỉ có trích dẫn nguồn không biến câu chép nguyên văn thành paraphrase.
            </p>
          </section>

          <section>
            <h2>Khi nào bắt buộc phải đặt ngoặc kép</h2>
            <ul className="c-check-list">
              <li><strong>Giữ nguyên cách diễn đạt đặc trưng của nguồn:</strong> không có mốc số từ chung áp dụng cho mọi ngành và mọi quy định. Nếu dùng nguyên cụm từ riêng biệt, hãy đánh dấu và dẫn nguồn theo hướng dẫn của nơi nhận bài; thuật ngữ hoặc cụm thông dụng cần được xem trong ngữ cảnh.</li>
              <li><strong>Dùng nguyên văn một định nghĩa:</strong> chỉ trích dẫn khi chính câu chữ là cần thiết; nếu diễn giải bằng lời của mình, vẫn ghi nguồn và giữ đúng phạm vi định nghĩa.</li>
              <li><strong>Trích một câu nhận định, kết luận quan trọng</strong> mà bản thân câu chữ đó có giá trị lập luận (ví dụ một tuyên bố mang tính bước ngoặt trong nghiên cứu).</li>
              <li><strong>Muốn phân tích chính câu chữ của tác giả</strong> hoặc cách diễn đạt đó có ý nghĩa đặc biệt; số liệu và kết quả có thể được tóm tắt bằng lời của bạn kèm trích dẫn.</li>
            </ul>
          </section>

          <section>
            <h2>Khi nào chỉ cần dẫn nguồn (paraphrase)</h2>
            <ul className="c-check-list">
              <li>Khi bạn đã <strong>thay đổi hoàn toàn cấu trúc câu và phần lớn từ vựng</strong>, chỉ giữ lại ý chính.</li>
              <li>Khi bạn <strong>tổng hợp thông tin từ nhiều nguồn</strong> để rút ra một luận điểm chung — lúc này không có câu chữ cụ thể nào cần trích nguyên văn.</li>
              <li>Khi bạn trình bày lại <strong>số liệu, dữ kiện khách quan</strong> bằng câu văn của chính mình.</li>
            </ul>
          </section>

          <section>
            <h2>Ví dụ minh họa cụ thể</h2>
            <div className="c-article-note">
              Tất cả tên tác giả, năm, số trang và câu nguồn trong phần này đều là dữ liệu giả định để minh họa cách trình bày; không phải trích dẫn từ một nghiên cứu có thật.
            </div>
            <div className="c-article-note">
              <strong>Câu gốc (tiếng Trung, dịch nghĩa):</strong> &ldquo;Việc học tiếng Hán của lưu học sinh nước ngoài chịu ảnh hưởng sâu sắc bởi môi trường giao tiếp thực tế, không chỉ dừng lại ở kiến thức trên lớp học.&rdquo;
            </div>

            <div className="c-article-example">
              <p><strong>Paraphrase có dẫn nguồn:</strong> Theo Tác giả mẫu (năm), quá trình tiếp thu tiếng Hán của người học có liên hệ với mức độ tiếp xúc thực tế, bên cạnh nội dung trên lớp.</p>
            </div>

            <div className="c-article-example">
              <p><strong>Diễn giải quá sát nguồn:</strong> Việc học tiếng Hán của người học chịu ảnh hưởng sâu sắc bởi môi trường giao tiếp thực tế, không chỉ dừng ở kiến thức trên lớp (Tác giả mẫu, năm). — <em>Câu này chỉ đổi một số từ và vẫn bám sát cách diễn đạt giả định; hãy viết lại thực chất hơn hoặc trích nguyên văn theo quy định.</em></p>
            </div>

            <div className="c-article-example">
              <p><strong>Trích dẫn nguyên văn:</strong> Tác giả mẫu (năm) nhận định: &ldquo;Việc học tiếng Hán của lưu học sinh nước ngoài chịu ảnh hưởng sâu sắc bởi môi trường giao tiếp thực tế, không chỉ dừng lại ở kiến thức trên lớp học&rdquo; (tr. xx).</p>
            </div>
          </section>

          <section>
            <h2>Vì sao lỗi này lại phổ biến?</h2>
            <p>
              Nhiều người viết cho rằng chỉ cần ghi tên tác giả là đủ chứng minh mình không đạo văn, nhưng hội đồng chấm và các công cụ kiểm tra trùng lặp đánh giá dựa trên <strong>mức độ trùng khớp câu chữ</strong>, không chỉ dựa vào việc có trích dẫn hay không. Một đoạn văn dù có ghi nguồn nhưng vẫn giữ nguyên phần lớn cấu trúc câu gốc mà không đặt trong ngoặc kép, khi quét qua hệ thống như C-checker, vẫn sẽ hiện tỷ lệ tương đồng cao. Đọc thêm về <Link to="/kien-thuc/dao-van-vo-y-va-co-y">Phân biệt đạo văn vô ý và cố ý</Link>.
            </p>
          </section>

          <section>
            <h2>Cách kiểm tra lại trước khi nộp</h2>
            <p>
              Sau khi viết xong, hãy mở lại nguồn để kiểm tra câu chữ, ý nghĩa và trích dẫn. C-checker có thể đưa ra một số câu và nguồn công khai cần xem lại, nhưng có thể bỏ sót nguồn hoặc đánh dấu nhầm; công cụ không xác minh thay bạn việc trích dẫn đã đúng chưa.
            </p>
          </section>

          <section>
            <h2>Tài liệu tham khảo về trích dẫn và diễn giải</h2>
            <ul className="c-guide-list">
              <li><a href="https://owl.purdue.edu/owl/resources/preventing_plagiarism/avoiding_plagiarism/handout_paraphrasing_from_media.html" target="_blank" rel="noopener noreferrer">Purdue OWL: hướng dẫn paraphrase</a> — quy trình hiểu nguồn, viết lại và ghi nguồn.</li>
              <li><a href="https://writing.wisc.edu/handbook/academicwriting/quotingsources/" target="_blank" rel="noopener noreferrer">University of Wisconsin–Madison Writing Center: trích dẫn và paraphrase</a> — phân biệt câu trích, diễn giải và ngôn ngữ dùng chung.</li>
            </ul>
            <p>Đây là hướng dẫn tham khảo; hãy ưu tiên chuẩn trích dẫn và quy định do trường, khoa hoặc tạp chí yêu cầu.</p>
          </section>
        </div>
      </div>
    </article>
  );
}
