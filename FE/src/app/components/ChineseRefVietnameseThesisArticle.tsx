import { Link, useNavigate } from 'react-router';

export function ChineseRefVietnameseThesisArticle() {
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
          <div className="c-page-hero-badge">Trình bày luận văn</div>
          <h1 className="c-page-title">Cách ghi tài liệu tham khảo tiếng Trung trong luận văn tiếng Việt</h1>
          <p className="c-page-subtitle">
            Gợi ý cách xử lý chữ Hán, phiên âm Hán Việt/Pinyin và danh mục đa ngôn ngữ; quy định cuối cùng tùy theo trường và nơi nộp bài.
          </p>
          <div className="c-article-byline">Ban biên tập C-checker · Cập nhật 19/12/2026 · 7 phút đọc</div>
        </header>

        <div className="c-page-content c-article-content">
          <section>
            <p>
              Một luận văn viết bằng tiếng Việt nhưng sử dụng nhiều nguồn tiếng Trung — tình huống rất phổ biến với sinh viên ngành Trung Quốc học, Ngôn ngữ Trung, Đông phương học — thường gặp khó khăn ở khâu trình bày danh mục tài liệu tham khảo. Bài viết này giải quyết ba vấn đề cụ thể: có nên giữ chữ Hán không, phiên âm theo hệ nào, và sắp xếp danh mục ra sao.
            </p>
            <div className="c-article-note"><strong>Lưu ý trước khi dùng ví dụ:</strong> các tên tác giả, tiêu đề, năm, tạp chí và nhà xuất bản bên dưới là chỗ giữ chỗ để minh họa định dạng, không phải trích dẫn của tài liệu có thật. Quy định về ngôn ngữ, chữ viết, thứ tự và phiên âm khác nhau giữa các trường; hãy ưu tiên mẫu luận văn và hướng dẫn chính thức của đơn vị nhận bài.</div>
          </section>

          <section>
            <h2>Có nên giữ chữ Hán trong danh mục tài liệu tham khảo không?</h2>
            <p>
              Không có một quy tắc chung áp dụng cho mọi trường ở Việt Nam. Nếu mẫu luận văn yêu cầu giữ chữ Hán, có thể đặt tiêu đề dịch hoặc phiên âm cạnh tiêu đề gốc theo đúng thứ tự mà mẫu quy định. Ví dụ giữ chỗ:
            </p>
            <div className="c-article-example">
              <code>王芳 (2018). 汉语语法研究 [Nghiên cứu ngữ pháp tiếng Hán]. Nxb Đại học Bắc Kinh.</code>
            </div>
            <p>
              Chỉ thay chữ Hán bằng phiên âm nếu hướng dẫn của trường cho phép; trong mọi trường hợp hãy áp dụng nhất quán theo mẫu được duyệt.
            </p>
          </section>

          <section>
            <h2>Phiên âm Hán Việt hay Pinyin?</h2>
            <p>Đây là điểm dễ gây băn khoăn nhất. Hai lựa chọn cơ bản:</p>
            <ul>
              <li><strong>Phiên âm Hán Việt</strong> (ví dụ: 王芳 → Vương Phương): quen thuộc với người đọc tiếng Việt, thường dùng khi nhắc tên tác giả trong phần nội dung chính của luận văn.</li>
              <li><strong>Pinyin</strong> (ví dụ: 王芳 → Wáng Fāng): là hệ chữ Latinh dùng để ghi âm tiếng Phổ thông và cũng được dùng rộng rãi khi ghi tên riêng tiếng Trung bằng chữ Latinh. Cách ghi trong danh mục vẫn cần theo hướng dẫn của trường; có thể giữ chữ Hán để giúp người đọc đối chiếu.</li>
            </ul>
            <div className="c-article-note">
              <strong>Không mặc định một hệ phiên âm cho mọi bài.</strong> Dùng cách ghi tên và tiêu đề mà hướng dẫn trích dẫn của trường yêu cầu. Nếu trường cho phép nhiều cách, chọn một cách, áp dụng đồng đều và nêu quy ước khi cần để người đọc tra được nguồn.
            </div>
          </section>

          <section>
            <h2>Dịch tiêu đề tài liệu</h2>
            <p>
              Nếu hướng dẫn trích dẫn của trường yêu cầu hoặc cho phép dịch tiêu đề, có thể đặt bản dịch trong ngoặc vuông sau tiêu đề gốc hoặc phần phiên âm. Ví dụ giữ chỗ:
            </p>
            <div className="c-article-example">
              <code>李明, 陈静 (2020). 对外汉语教学中的文化因素分析 [Phân tích yếu tố văn hóa trong giảng dạy tiếng Hán cho người nước ngoài]. Tạp chí Giảng dạy và Nghiên cứu Ngôn ngữ, 45(3), 12–20.</code>
            </div>
            <p>
              Khi cung cấp bản dịch, không cần dịch từng chữ máy móc; mục tiêu là giúp người đọc hiểu nội dung, đồng thời giữ đúng nghĩa học thuật của thuật ngữ chuyên ngành.
            </p>
          </section>

          <section>
            <h2>Sắp xếp danh mục tài liệu tham khảo</h2>
            <p>Khi luận văn có nguồn bằng nhiều ngôn ngữ, hướng dẫn của trường có thể yêu cầu chia danh mục theo ngôn ngữ hoặc xếp trong một danh mục chung. Chỉ dùng một trong các cách dưới đây nếu phù hợp mẫu chính thức:</p>
            <ol className="c-article-steps">
              <li>
                <strong>Tách riêng theo ngôn ngữ:</strong> Chia thành các nhóm ngôn ngữ nếu hướng dẫn của trường yêu cầu hoặc cho phép; thứ tự nhóm cần theo mẫu của đơn vị.
              </li>
              <li>
                <strong>Gộp chung một danh mục:</strong> Xếp theo quy tắc mà chuẩn trích dẫn đã chọn quy định; không tự suy ra thứ tự chữ cái cho tên chữ Hán nếu hướng dẫn không nói rõ.
              </li>
            </ol>
            <p>Dù chọn cách nào, cần áp dụng nhất quán từ đầu đến cuối danh mục và nêu rõ nguyên tắc sắp xếp.</p>
          </section>

          <section>
            <h2>Một số lưu ý khi trình bày</h2>
            <ul className="c-check-list">
              <li>Kiểm tra font chữ hỗ trợ Hán tự khi in ấn (thường dùng SimSun hoặc font Unicode chuẩn) để tránh lỗi hiển thị thành ô vuông.</li>
              <li>Với tài liệu dịch sang tiếng Việt đã xuất bản chính thức, ghi rõ tên dịch giả và năm xuất bản bản dịch, không chỉ ghi năm xuất bản bản gốc.</li>
              <li>Đối với các bài báo lấy từ CNKI hoặc cơ sở dữ liệu học thuật Trung Quốc, nên ghi thêm đường link hoặc mã DOI nếu có, giúp giảng viên đối chiếu nhanh.</li>
            </ul>
            <p>
              C-checker có thể hiển thị các đoạn tương đồng trong văn bản đã dẫn nguồn, nhưng không tự xác minh trích dẫn có hợp lệ hay tự loại trừ mọi trích dẫn. Hãy mở nguồn và kiểm tra định dạng theo yêu cầu của trường.
            </p>
          </section>

          <section>
            <h2>Nguồn tham khảo</h2>
            <p>
              Luật về ngôn ngữ nói và viết chuẩn của Trung Quốc mô tả Scheme for the Chinese Phonetic Alphabet là công cụ ghi âm và phiên tự bằng chữ La-tinh, đồng thời quy định việc dùng hệ này trong một số ngữ cảnh. Điều đó không thay thế quy định trình bày tài liệu tham khảo của trường bạn.
            </p>
            <ul className="c-guide-list">
              <li><a href="https://en.moe.gov.cn/Resources/Laws_and_Policies/201506/t20150626_191388.html" target="_blank" rel="noreferrer">Ministry of Education of the People’s Republic of China: Law on the Standard Spoken and Written Chinese Language</a></li>
            </ul>
          </section>
        </div>
      </div>
    </article>
  );
}
