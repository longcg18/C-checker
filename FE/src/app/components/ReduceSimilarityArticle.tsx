import { Link, useNavigate } from 'react-router';

export function ReduceSimilarityArticle() {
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
          <div className="c-page-hero-badge">Kỹ thuật paraphrase</div>
          <h1 className="c-page-title">Cách xử lý văn bản bị đánh dấu tương đồng có trách nhiệm</h1>
          <p className="c-page-subtitle">
            Cách mở nguồn, phân biệt trích dẫn với diễn giải và sửa văn bản để phản ánh đúng lập luận của người viết mà vẫn ghi nguồn minh bạch.
          </p>
          <div className="c-article-byline">Ban biên tập C-checker · Cập nhật 19/12/2026 · 10 phút đọc</div>
        </header>

        <div className="c-page-content c-article-content">
          <section>
            <p>
              Khi báo cáo đánh dấu một đoạn tương đồng, đừng bắt đầu bằng mục tiêu hạ điểm. Hãy mở trang nguồn, xác định đoạn nào là trích dẫn, thuật ngữ, diễn giải hoặc lập luận của người khác; sau đó sửa để văn bản rõ ràng, đúng nguồn và đúng quy định nơi nộp bài.
            </p>
            <p>
              Bài viết này hướng dẫn quy trình rà soát từng kết quả. Điểm của C-checker là tín hiệu kỹ thuật tham khảo; việc thay từ chỉ để hạ điểm không xác minh được tính nguyên bản và có thể làm sai ý.
            </p>
          </section>

          <section>
            <h2>1. Bắt đầu từ nguồn và câu hỏi nghiên cứu</h2>
            <p>
              Trước khi sửa câu, hãy xác định ý nào đến từ nguồn, ý nào là phân tích của bạn và câu hỏi nghiên cứu cần trả lời. Ghi lại tác giả, năm và số trang cùng lúc với ghi chú để có thể trích dẫn chính xác.
            </p>
            <h3>1.1. Vì sao thay từ đơn lẻ không giải quyết được vấn đề</h3>
            <p>
              Thay một vài từ hoặc đảo trật tự câu trong khi giữ nguyên cách triển khai của nguồn có thể làm câu sai nghĩa, sai thuật ngữ hoặc vẫn phụ thuộc quá sát vào lập luận gốc. Bản diễn đạt lại cần thể hiện điều bạn hiểu, đồng thời ghi nhận ý tưởng của nguồn.
            </p>
            <ul className="c-check-list">
              <li>
                <strong>Giữ đúng nghĩa:</strong> Dùng thuật ngữ đúng với lĩnh vực và kiểm tra xem câu mới có còn diễn đạt chính xác nội dung của nguồn không.
              </li>
              <li>
                <strong>Giữ đúng mức độ khẳng định:</strong> Không biến một khả năng, tương quan hoặc nhận định có điều kiện thành kết luận chắc chắn.
              </li>
            </ul>

            <h3>1.2. Tách ghi chú nguồn khỏi bản thảo</h3>
            <p>
              Đọc để hiểu toàn bộ ý, tạm đóng tài liệu rồi ghi lại luận điểm bằng lời của mình. Sau đó mở nguồn để đối chiếu độ chính xác, đánh dấu cụm từ giữ nguyên bằng ngoặc kép và thêm trích dẫn cho ý mượn. Nếu kết hợp nhiều nguồn, ghi rõ nguồn của từng ý đóng góp.
            </p>
          </section>

          <section>
            <h2>2. Quy trình 4 bước xử lý đoạn văn bị trùng lặp chuyên nghiệp</h2>
            <p>Khi nhận được bản báo cáo chi tiết từ hệ thống kiểm tra, bạn không nên hoảng loạn sửa tràn lan. Hãy áp dụng quy trình 4 bước có hệ thống dưới đây:</p>
            <ol className="c-article-steps">
              <li>
                <strong>Mở trang nguồn được báo cáo hiển thị:</strong> Đọc câu xung quanh và thông tin trang để nhận diện đây là bài viết, tài liệu học thuật công khai hay văn bản quy phạm. Một số kho dữ liệu có thể yêu cầu quyền truy cập riêng hoặc không xuất hiện trong kết quả.
              </li>
              <li>
                <strong>Xác định loại trùng lặp:</strong> Phân loại xem đó là định nghĩa/công thức bắt buộc giữ nguyên, nhận định/ý tưởng phân tích của người khác, hay chỉ là các cụm từ diễn đạt học thuật thông thường.
              </li>
              <li>
                <strong>Chọn cách trình bày minh bạch:</strong>
                <ul>
                  <li><em>Trích dẫn trực tiếp:</em> Giữ nguyên lời nguồn khi cần thiết, dùng dấu trích dẫn theo quy định và ghi nguồn/vị trí trang nếu hướng dẫn yêu cầu.</li>
                  <li><em>Diễn giải hoặc tổng hợp:</em> Viết lại điều bạn hiểu bằng cấu trúc lập luận của mình và vẫn dẫn nguồn cho ý tưởng mượn.</li>
                  <li><em>Lược bỏ:</em> Chỉ bỏ nội dung không phục vụ lập luận, không xóa nguồn cần thiết để che đi sự phụ thuộc vào tài liệu.</li>
                </ul>
              </li>
              <li>
                <strong>Kiểm tra lại ngữ nghĩa và logic:</strong> Đọc lại toàn bộ đoạn văn để đảm bảo tính liên kết câu và không phạm lỗi kết hợp từ trong tiếng Trung.
              </li>
            </ol>
          </section>

          <section>
            <h2>3. Ghi chú, tổng hợp và trích dẫn</h2>
            <p>
              Một bản diễn giải có trách nhiệm cần giúp người đọc nhận ra đâu là đóng góp của nguồn và đâu là phần phân tích của người viết. Sau khi hiểu nguồn, hãy viết một ghi chú ngắn gồm luận điểm, dữ liệu hoặc giới hạn của nguồn; tiếp đó giải thích vì sao thông tin ấy liên quan đến câu hỏi nghiên cứu của bạn. Trích dẫn nguồn ngay tại phần sử dụng ý tưởng.
            </p>
            <div className="c-article-note">
              Ví dụ dưới đây là chỗ giữ chỗ để minh họa việc ghi nguồn, không phải dữ liệu hay trích dẫn có thật. Hãy thay bằng nguồn bạn đã đọc và định dạng mà trường/tạp chí yêu cầu.
            </div>
            <p>
              <strong>Ghi chú nguồn:</strong> Nghiên cứu A khảo sát [đối tượng/phạm vi] và báo cáo [kết quả hoặc giới hạn cụ thể] (Tác giả, năm, tr. xx).
            </p>
            <div className="c-article-example">
              <p><strong>Trong bản thảo:</strong> Kết quả của Nghiên cứu A gợi ý [diễn giải có giới hạn phù hợp với kết quả], nên cần xem xét cùng [nguồn/phạm vi khác] trước khi áp dụng cho [bối cảnh luận văn] (Tác giả, năm).</p>
            </div>
            <p>
              Nếu giữ nguyên cụm từ đặc thù hoặc lời văn của tác giả, hãy đánh dấu đó là trích dẫn trực tiếp theo quy định. Bản diễn giải và bản tóm tắt cũng cần ghi nguồn; cách ghi tài liệu cụ thể tùy chuẩn nơi nộp bài.
            </p>
          </section>

          <section>
            <h2>4. Những điểm cần kiểm tra khi rà soát bản thảo</h2>
            <ul className="c-check-list">
              <li><strong>Chỉ sửa từng câu rời rạc:</strong> Sửa câu theo gợi ý cục bộ mà không đọc lại toàn đoạn, làm mất tính mạch lạc của bài.</li>
              <li><strong>Xóa sạch các liên từ logic:</strong> Xóa các liên từ như <code>综上所述</code>, <code>由此可见</code> khiến bài viết gãy gọn giả tạo và thiếu tự nhiên.</li>
              <li><strong>Không phân biệt câu chữ với ý tưởng:</strong> Câu diễn đạt lại vẫn cần dẫn nguồn nếu ý tưởng hoặc kết quả đến từ người khác.</li>
              <li><strong>Quên trích dẫn sau khi paraphrase:</strong> Dù đã viết lại bằng lời văn của mình, nếu ý tưởng thuộc về người khác thì vẫn bắt buộc phải dẫn nguồn.</li>
            </ul>
          </section>

          <section>
            <h2>5. Đọc kết quả theo quy định của nơi nhận bài</h2>
            <p>
              Không có ngưỡng chung đảm bảo bài được chấp nhận. Hãy tra quy định chính thức về cách tính và phần được loại trừ tại trường hoặc tạp chí. Xem thêm <Link to="/kien-thuc/bao-nhieu-phan-tram-trung-lap-thi-yen-tam">cách đánh giá ngưỡng tương đồng</Link> và <Link to="/kien-thuc/cach-paraphrase-tieng-trung-dung-cach">cách diễn giải có dẫn nguồn</Link>.
            </p>
          </section>

          <section>
            <h2>Kết luận</h2>
            <p>
              Mục tiêu của việc rà soát là hiểu nguồn, dẫn nguồn đầy đủ và trình bày lập luận của mình rõ ràng. Điểm tương đồng thấp không tự chứng minh tính nguyên bản; quyết định cần dựa trên văn bản, nguồn và quy định học thuật liên quan.
            </p>
          </section>

          <section>
            <h2>Nguồn tham khảo</h2>
            <ul className="c-guide-list">
              <li><a href="https://owl.purdue.edu/owl/research_and_citation/using_research/quoting_paraphrasing_and_summarizing/paraphrasing.html" target="_blank" rel="noreferrer">Purdue OWL: Paraphrasing</a></li>
              <li><a href="https://owl.purdue.edu/owl/research_and_citation/using_research/quoting_paraphrasing_and_summarizing/index.html" target="_blank" rel="noreferrer">Purdue OWL: Quoting, Paraphrasing, and Summarizing</a></li>
            </ul>
          </section>
        </div>
      </div>
    </article>
  );
}
