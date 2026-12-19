import { useState } from 'react';
import { JobResult } from '../lib/api';
import { api } from '../lib/api';
import { DocumentMatchView } from './DocumentMatchView';

interface AnalysisResultsProps {
  result: JobResult;
  fileName: string;
  onReset: () => void;
}

// Tạm ẩn chế độ xem kỹ thuật; giữ nguyên phần triển khai để có thể bật lại sau.
const SHOW_DETAILED_SOURCES = false;

// Escape HTML special chars so attacker-controlled text renders as text, never markup.
function escapeHtml(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * Backend returns `highlighted` as raw HTML built from the user's own text
 * (e.g. `text <mark>token</mark> text`), and it does NOT escape the rest of the
 * content. We cannot trust it, so we rebuild the string: only `<mark>…</mark>`
 * survives, everything else (including any injected <script>/<img>) is escaped.
 */
function sanitizeHighlighted(html: string): string {
  if (!html) return '';
  return html
    .split(/<\/mark>/i)
    .map((part) => {
      const openIdx = part.lastIndexOf('<mark>');
      if (openIdx === -1) return escapeHtml(part);
      const before = escapeHtml(part.slice(0, openIdx));
      const inner = escapeHtml(part.slice(openIdx + '<mark>'.length));
      return `${before}<mark>${inner}</mark>`;
    })
    .join('');
}

const VERDICT_CONFIG = {
  HIGH: {
    label: 'CAO — Điểm tương đồng cao, cần kiểm tra nguồn',
    color: 'var(--c-red)',
    bg: 'rgba(224, 87, 87, 0.10)',
    border: 'rgba(224, 87, 87, 0.40)',
    icon: '🔴',
  },
  MEDIUM: {
    label: 'TRUNG BÌNH — Có kết quả cần xem lại',
    color: '#e8a838',
    bg: 'rgba(232, 168, 56, 0.10)',
    border: 'rgba(232, 168, 56, 0.40)',
    icon: '🟡',
  },
  LOW: {
    label: 'THẤP — Không tìm thấy ứng viên vượt ngưỡng',
    color: 'var(--c-green)',
    bg: 'rgba(68, 201, 138, 0.10)',
    border: 'rgba(68, 201, 138, 0.40)',
    icon: '🟢',
  },
};

function ScoreBar({ score }: { score: number }) {
  const color =
    score >= 0.7 ? 'var(--c-red)' : score >= 0.45 ? '#e8a838' : 'var(--c-green)';
  return (
    <div className="c-score-bar-track">
      <div
        className="c-score-bar-fill"
        style={{ width: `${Math.round(score * 100)}%`, background: color }}
      />
    </div>
  );
}

function ScorePill({ label, value, highlight }: { label: string; value: number; highlight?: boolean }) {
  return (
    <div className={`c-score-pill ${highlight ? 'c-score-pill--highlight' : ''}`}>
      <span className="c-score-pill-label">{label}</span>
      <strong className="c-score-pill-value">{value.toFixed(3)}</strong>
    </div>
  );
}

export function AnalysisResults({ result, fileName, onReset }: AnalysisResultsProps) {
  const hasDocumentView = Boolean(result.original_text && result.report_items.some((item) => item.matched_ranges?.length));
  const [resultView, setResultView] = useState<'document' | 'sources'>(hasDocumentView ? 'document' : 'sources');
  const [summaryExpanded, setSummaryExpanded] = useState(false);
  const avgScore = result.avg_score !== undefined
    ? result.avg_score
    : (() => {
        const sentenceMaxScores: Record<string, number> = {};
        result.report_items.forEach((item) => {
          const s = item.sentence;
          if (s) {
            sentenceMaxScores[s] = Math.max(sentenceMaxScores[s] || 0, item.final_score);
          }
        });
        const numSentences = result.sentences_checked || Object.keys(sentenceMaxScores).length;
        return numSentences > 0
          ? Object.values(sentenceMaxScores).reduce((a, b) => a + b, 0) / numSentences
          : 0;
      })();

  // Nhãn mức điểm kỹ thuật dựa trên điểm trung bình từng câu và điểm cao nhất.
  const calculatedVerdict = (() => {
    if (avgScore >= 0.20 || (avgScore >= 0.15 && (result.max_score ?? 0) > 0.70)) return 'HIGH';
    if (avgScore >= 0.10 || (result.max_score ?? 0) >= 0.50) return 'MEDIUM';
    return 'LOW';
  })();

  const currentVerdict = result.verdict || calculatedVerdict;
  const vc = VERDICT_CONFIG[currentVerdict] || VERDICT_CONFIG.LOW;

  const formatRuntime = (s: number) => {
    const m = Math.floor(s / 60);
    const sec = (s % 60).toFixed(1);
    return m > 0 ? `${m}m ${sec}s` : `${sec}s`;
  };

  return (
    <div className="c-results">
      <button
        type="button"
        className="c-result-summary-toggle"
        aria-expanded={summaryExpanded}
        onClick={() => setSummaryExpanded((expanded) => !expanded)}
      >
        <span className="c-result-summary-toggle-main">
          <span className="c-result-summary-dot" style={{ background: vc.color }} />
          <span><strong>{vc.label.split('—')[0].trim()}</strong> · {(avgScore * 100).toFixed(1)}% trùng lặp cả bài</span>
        </span>
        <span className="c-result-summary-toggle-action">
          {summaryExpanded ? 'Ẩn chi tiết' : 'Chi tiết & xuất báo cáo'}
          <span aria-hidden="true">{summaryExpanded ? '↑' : '↓'}</span>
        </span>
      </button>

      {summaryExpanded && (
        <div className="c-result-summary-details">
      {/* ── Verdict Banner ── */}
      <div
        className="c-verdict-banner"
        style={{ background: vc.bg, borderColor: vc.border, color: vc.color }}
      >
        <div className="c-verdict-icon">{vc.icon}</div>
        <div>
          <div className="c-verdict-label">Mức cảnh báo kỹ thuật</div>
          <div className="c-verdict-text">{vc.label}</div>
        </div>
        <div className="c-verdict-score">
          <div className="c-verdict-score-num" style={{ color: vc.color }}>
            {(avgScore * 100).toFixed(1)}%
          </div>
          <div className="c-verdict-score-label">Điểm trung bình toàn bài</div>
        </div>
      </div>

      {/* ── Summary Stats ── */}
      <div className="c-stats-grid">
        <div className="c-stat-card">
          <div className="c-stat-card-value">{result.sentences_checked}</div>
          <div className="c-stat-card-label">Câu đã kiểm tra</div>
        </div>
        <div className="c-stat-card">
          <div className="c-stat-card-value" style={{ color: result.matches_found > 0 ? 'var(--c-red)' : 'var(--c-green)' }}>
            {result.matches_found}
          </div>
          <div className="c-stat-card-label">Đoạn nghi ngờ</div>
        </div>
        <div className="c-stat-card">
          <div className="c-stat-card-value" style={{ color: (result.max_score ?? 0) >= 0.7 ? 'var(--c-red)' : (result.max_score ?? 0) >= 0.45 ? '#e8a838' : 'var(--c-green)' }}>
            {((result.max_score ?? 0) * 100).toFixed(0)}%
          </div>
          <div className="c-stat-card-label">Đoạn trùng lặp cao nhất</div>
        </div>
        <div className="c-stat-card">
          <div className="c-stat-card-value">{formatRuntime(result.runtime)}</div>
          <div className="c-stat-card-label">Thời gian</div>
        </div>
        {result.text_length ? (
          <div className="c-stat-card">
            <div className="c-stat-card-value">{result.text_length.toLocaleString()}</div>
            <div className="c-stat-card-label">Số ký tự</div>
          </div>
        ) : null}
      </div>

      {/* ── Action buttons ── */}
      <div className="c-result-actions">
        <button
          className="c-btn c-btn--primary"
          onClick={() => window.open(api.reportUrl(result.job_id), '_blank')}
        >
          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" width="15" height="15">
            <path d="M10 2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2z" />
            <line x1="6" y1="6" x2="10" y2="6" />
            <line x1="6" y1="9" x2="9" y2="9" />
          </svg>
          Xem báo cáo HTML
        </button>
        <button
          className="c-btn c-btn--primary"
          style={{ background: 'linear-gradient(135deg, var(--c-accent2, #d97706), #f59e0b)', boxShadow: '0 2px 10px rgba(217, 119, 6, 0.25)' }}
          onClick={() => {
            const reportUrl = api.reportUrl(result.job_id);
            window.open(`${reportUrl}${reportUrl.includes('?') ? '&' : '?'}print=true`, '_blank');
          }}
        >
          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" width="15" height="15">
            <path d="M4 4h8v-2h-8v2zM4 12h8v2h-8v-2zm-2-6h12v6h-2v-2h-8v2h-2v-6z" />
          </svg>
          Xuất báo cáo PDF
        </button>
        <button className="c-btn c-btn--ghost" onClick={onReset}>
          Kiểm tra mới
        </button>
      </div>
        </div>
      )}

      {SHOW_DETAILED_SOURCES && result.report_items.length > 0 && (
        <div className="c-result-view-tabs">
          <div className="c-result-view-tab-buttons" role="tablist" aria-label="Chế độ xem kết quả">
            <button type="button" role="tab" aria-selected={resultView === 'document'} disabled={!hasDocumentView} className={resultView === 'document' ? 'is-active' : ''} onClick={() => setResultView('document')}>Toàn văn đã đánh dấu</button>
            {SHOW_DETAILED_SOURCES && (
              <button type="button" role="tab" aria-selected={resultView === 'sources'} className={resultView === 'sources' ? 'is-active' : ''} onClick={() => setResultView('sources')}>Nguồn chi tiết</button>
            )}
          </div>
          <div className="c-result-view-actions">
            <button type="button" onClick={() => window.open(api.reportUrl(result.job_id), '_blank')}>Báo cáo HTML</button>
            <button type="button" onClick={() => {
              const reportUrl = api.reportUrl(result.job_id);
              window.open(`${reportUrl}${reportUrl.includes('?') ? '&' : '?'}print=true`, '_blank');
            }}>Xuất PDF</button>
            <button type="button" onClick={onReset}>Kiểm tra mới</button>
          </div>
        </div>
      )}

      {resultView === 'document' && hasDocumentView ? <DocumentMatchView result={result} fileName={fileName} onReset={onReset} /> : null}

      {result.report_items.length === 0 ? (
        <div className="c-no-matches">
          <div className="c-no-matches-icon">✅</div>
          <h3>Không tìm thấy nguồn vượt ngưỡng</h3>
          <p>Không tìm thấy nguồn nào có nội dung tương đồng đáng kể.</p>
        </div>
      ) : null}

      {!hasDocumentView && !SHOW_DETAILED_SOURCES && result.report_items.length > 0 ? (
        <div className="c-no-matches">
          <h3>Chưa có chế độ toàn văn</h3>
          <p>Tài liệu cũ này cần được kiểm tra lại để hiển thị các vị trí trùng lặp trực tiếp trong toàn văn.</p>
        </div>
      ) : null}

      {/* ── Match Cards ── */}
      {SHOW_DETAILED_SOURCES && resultView === 'sources' && (result.report_items.length === 0 ? (
        <div className="c-no-matches">
          <div className="c-no-matches-icon">✅</div>
          <h3>Không tìm thấy nguồn vượt ngưỡng</h3>
          <p>Không tìm thấy nguồn nào có nội dung tương đồng đáng kể.</p>
        </div>
      ) : (
        <div className="c-matches-section">
          <div className="c-section-heading">
            <span className="c-section-badge">{result.report_items.length}</span>
            Đoạn văn nghi ngờ
          </div>

          {result.report_items.map((item, idx) => (
            <div className="c-match-card" key={idx} id={`match-${idx + 1}`}>
              {/* Card header */}
              <div className="c-match-header">
                <span className="c-match-num">#{idx + 1}</span>
                <div className="c-match-title-block">
                  <div className="c-match-title">{item.title || '(Không có tiêu đề)'}</div>
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="c-match-url"
                  >
                    <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5" width="10" height="10">
                      <path d="M5 2H2v8h8V7M7 1h4v4M9 3 5 7" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    {item.url.length > 70 ? item.url.slice(0, 70) + '…' : item.url}
                  </a>
                </div>
                <div
                  className="c-match-final-score"
                  style={{
                    color: item.final_score >= 0.7 ? 'var(--c-red)' : item.final_score >= 0.45 ? '#e8a838' : 'var(--c-green)',
                  }}
                >
                  {((item.final_score ?? 0) * 100).toFixed(0)}%
                </div>
              </div>

              {/* Score bar */}
              <ScoreBar score={item.final_score} />

              {/* Score pills */}
              <div className="c-score-pills">
                <ScorePill label="LCS" value={item.lcs_score} />
                <ScorePill label="N-gram" value={item.ngram_score} />
                <ScorePill label="Semantic" value={item.semantic_score} />
                <ScorePill label="Contiguous" value={item.contiguous_score} />
                <ScorePill label="Final" value={item.final_score} highlight />
              </div>

              {/* Sentence */}
              <div className="c-detail-block">
                <div className="c-detail-label">📝 Câu gốc</div>
                <div className="c-detail-content c-sentence-orig">{item.sentence}</div>
              </div>

              {/* Highlighted tokens */}
              {item.highlighted && (
                <div className="c-detail-block">
                  <div className="c-detail-label">🔆 Từ khớp (highlight)</div>
                  <div
                    className="c-detail-content c-highlighted"
                    dangerouslySetInnerHTML={{ __html: sanitizeHighlighted(item.highlighted) }}
                  />
                </div>
              )}

              {/* Matched tokens */}
              {item.matched_tokens.length > 0 && (
                <div className="c-detail-block">
                  <div className="c-detail-label">🔗 Tokens trùng</div>
                  <div className="c-token-list">
                    {item.matched_tokens.map((t, i) => (
                      <span key={i} className="c-token">{t}</span>
                    ))}
                  </div>
                </div>
              )}

              {/* Snippet */}
              {(item.snippet || item.body) && (
                <div className="c-detail-block">
                  <div className="c-detail-label">📄 Đoạn trích từ nguồn</div>
                  <div className="c-detail-content c-snippet">
                    {item.snippet || item.body}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
