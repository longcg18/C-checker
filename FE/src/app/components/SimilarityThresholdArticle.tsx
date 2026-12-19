import { Link, useNavigate } from 'react-router';

export function SimilarityThresholdArticle() {
  const navigate = useNavigate();

  return (
    <article className="c-page-layout c-article-layout">
      <div className="c-page-container">
        <button className="c-page-back-btn" onClick={() => navigate('/kien-thuc')}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16" aria-hidden="true"><path d="M19 12H5M12 19l-7-7 7-7" /></svg>
          Quay lại mục Kiến thức
        </button>

        <header className="c-page-hero">
          <div className="c-page-hero-badge">Đọc tỷ lệ đúng cách</div>
          <h1 className="c-page-title">Cách đánh giá điểm tương đồng trước khi nộp bài</h1>
          <p className="c-page-subtitle">
            Không có một con số an toàn cho mọi tài liệu. Điều quan trọng là nội dung trùng ở đâu, đến từ nguồn nào và đã được trích dẫn đúng hay chưa.
          </p>
          <div className="c-article-byline">Ban biên tập C-checker · Cập nhật 19/12/2026 · 8 phút đọc</div>
        </header>

        <div className="c-page-content c-article-content">
          <section>
            <h2>1. Vì sao không thể dùng một ngưỡng chung?</h2>
            <p>
              Một bài tiểu luận 2.000 chữ và một luận văn 20.000 chữ khác nhau về cấu trúc, lượng tài liệu tham khảo và yêu cầu học thuật. Vì vậy, cùng một tỷ lệ tương đồng có thể mang ý nghĩa rất khác nhau.
            </p>
            <ul className="c-guide-list">
              <li><strong>Loại tài liệu khác nhau:</strong> phần cơ sở lý luận của luận văn thường chứa nhiều định nghĩa và trích dẫn hơn bài blog hoặc báo cáo thực tập.</li>
              <li><strong>Quy định nơi nộp bài khác nhau:</strong> mỗi trường, khoa, giảng viên hoặc tạp chí có thể đặt ngưỡng và cách loại trừ riêng.</li>
              <li><strong>Đặc thù tiếng Trung:</strong> tên lý thuyết, thuật ngữ chuyên ngành và một số cấu trúc học thuật khó tránh khỏi việc lặp lại.</li>
              <li><strong>Cách công cụ tính điểm khác nhau:</strong> cơ sở dữ liệu, thuật toán, cách chia câu và quy tắc loại trừ đều có thể làm tỷ lệ thay đổi.</li>
            </ul>
            <div className="c-article-note">
              <strong>Nguyên tắc quan trọng:</strong> hãy ưu tiên quy định chính thức của nơi nhận bài. Không nên lấy một mốc trên Internet để thay thế yêu cầu của trường hoặc tạp chí.
            </div>
          </section>

          <section>
            <h2>2. Dùng ngưỡng do nơi nhận bài công bố</h2>
            <p>
              C-checker không đưa ra một tỷ lệ “an toàn” áp dụng cho mọi bài viết. Trước khi nộp, hãy tra quy định hiện hành của trường, khoa, giảng viên hoặc tạp chí; nếu không rõ cách tính, hỏi đơn vị phụ trách thay vì dựa vào một con số truyền miệng.
            </p>
            <ul className="c-guide-list">
              <li>Kiểm tra ngưỡng áp dụng cho đúng loại tài liệu và ngành học.</li>
              <li>Xác minh tài liệu tham khảo, trích dẫn trực tiếp, biểu mẫu hoặc thuật ngữ có được loại trừ hay không.</li>
              <li>Hỏi cách hiểu điểm tổng, điểm theo nguồn và điểm từng đoạn trong hệ thống mà nơi nhận bài sử dụng.</li>
              <li>Lưu văn bản quy định hoặc hướng dẫn chính thức để có căn cứ khi cần giải trình.</li>
            </ul>
          </section>

          <section>
            <h2>3. Hai tài liệu cùng một điểm vẫn có thể cần cách xem xét khác nhau</h2>
            <ul className="c-guide-list">
              <li><strong>Vị trí trùng:</strong> trùng ở danh mục tài liệu tham khảo thường ít đáng lo hơn trùng trong phần phân tích, bàn luận hoặc kết luận.</li>
              <li><strong>Mức độ tập trung:</strong> nhiều kết quả tập trung ở một nguồn cần được xem xét cùng ngữ cảnh và quy định áp dụng.</li>
              <li><strong>Tình trạng trích dẫn:</strong> đoạn có ngoặc kép và ghi nguồn đầy đủ khác về bản chất với đoạn sao chép không chú thích.</li>
              <li><strong>Loại tương đồng:</strong> khớp câu chữ và điểm gần nghĩa là tín hiệu kỹ thuật khác nhau; không kết luận được nguồn gốc hay tính hợp lệ của trích dẫn.</li>
            </ul>
            <p>
              C-checker đánh dấu vị trí và nguồn đối chiếu để hỗ trợ bước kiểm tra này. Tỷ lệ toàn bài là bản tóm tắt, còn quyết định sửa hay giữ một đoạn phải dựa trên ngữ cảnh cụ thể.
            </p>
          </section>

          <section>
            <h2>4. Quy trình đánh giá trước khi nộp bài</h2>
            <ol className="c-article-steps">
              <li><strong>Đọc yêu cầu của nơi nhận bài.</strong> Ghi lại ngưỡng, phần được loại trừ và định dạng trích dẫn bắt buộc.</li>
              <li><strong>Xem tỷ lệ toàn bài.</strong> Dùng con số này để ước lượng khối lượng cần rà soát, không dùng làm phán quyết cuối cùng.</li>
              <li><strong>Mở từng vị trí được đánh dấu.</strong> Ưu tiên đoạn dài, điểm cao, nằm trong phần phân tích hoặc cùng trùng với một nguồn.</li>
              <li><strong>Phân loại phần trùng hợp lệ.</strong> Kiểm tra ngoặc kép, chú thích, tên riêng, thuật ngữ, định nghĩa chuẩn và tài liệu tham khảo.</li>
              <li><strong>Sửa phần chưa hợp lệ.</strong> Trích dẫn nguồn, viết lại bằng lập luận thực sự của mình hoặc loại bỏ nội dung không cần thiết.</li>
              <li><strong>Kiểm tra lại bản cuối.</strong> Đảm bảo việc chỉnh sửa không làm sai ý nguồn và danh mục tài liệu tham khảo vẫn đầy đủ.</li>
            </ol>
          </section>

          <section>
            <h2>5. Những việc cần hoàn tất trước khi nộp bài</h2>
            <p>Hãy rà soát các điểm sau theo quy định của nơi nhận bài:</p>
            <ul className="c-guide-list">
              <li>Tỷ lệ nằm trong yêu cầu chính thức của nơi nộp bài.</li>
              <li>Các cụm tương đồng đã được kiểm tra thủ công, không chỉ nhìn con số tổng.</li>
              <li>Trích dẫn trực tiếp, ý tưởng tham khảo và dữ liệu lấy từ nguồn khác đều được ghi nguồn phù hợp.</li>
              <li>Phần phân tích, bàn luận và kết luận thể hiện đóng góp riêng của người viết.</li>
              <li>Không có một nguồn duy nhất chiếm tỷ trọng lớn mà thiếu giải thích hoặc trích dẫn.</li>
            </ul>
            <p>
              Ngược lại, tỷ lệ thấp không bảo đảm an toàn nếu một đoạn quan trọng bị sao chép hoặc ý tưởng được diễn đạt lại mà không dẫn nguồn. Công cụ cũng có thể bỏ sót tài liệu nằm trong cơ sở dữ liệu đóng hoặc chưa được lập chỉ mục.
            </p>
          </section>
          <section>
            <h2>Tài liệu tham khảo</h2>
            <p>Các công cụ đối chiếu có cơ sở dữ liệu, bộ lọc và cách tính khác nhau. Nguồn dưới đây giải thích nguyên tắc chung cho Turnitin, không phải mô tả điểm số của C-checker.</p>
            <ul className="c-guide-list"><li><a href="https://guides.turnitin.com/hc/en-us/articles/23713493434253-Understanding-the-similarity-score-for-students" target="_blank" rel="noreferrer">Turnitin Guides: Understanding the similarity score for students</a></li></ul>
          </section>

          <section>
            <h2>Kết luận</h2>
            <p>
              Không có một con số “thần kỳ” chứng minh bài viết hoàn toàn không có vấn đề. Tỷ lệ tương đồng là điểm bắt đầu của quá trình rà soát. Một bài viết đáng tin cậy là bài đáp ứng quy định nơi nộp, ghi nguồn rõ ràng và có phần nội dung cốt lõi do chính người viết phân tích, lập luận.
            </p>
            <p>
              Xem tiếp <Link to="/kien-thuc/huong-dan-doc-bao-cao">hướng dẫn đọc báo cáo C-checker</Link> và <Link to="/kien-thuc/han-che-va-sai-so">hạn chế, sai số của công cụ</Link> trước khi diễn giải kết quả.
            </p>
          </section>
        </div>
      </div>
    </article>
  );
}
