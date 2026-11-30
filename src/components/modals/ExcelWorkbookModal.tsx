import React from 'react';
import { X, Check, Globe, FileSpreadsheet, ArrowUpRight, ShieldCheck } from 'lucide-react';

interface ExcelWorkbookModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ExcelWorkbookModal: React.FC<ExcelWorkbookModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const webFeatures = [
    '60-second rapid stress-testing directly in your browser',
    'Instant adjustments to core macro & unit economics drivers',
    'Zero installation, zero account registration required',
  ];

  const excelFeatures = [
    'Complete 60-month monthly P&L and Cash Flow statements',
    'Role-by-role hiring & statutory employer social taxes across R&D, S&M, and G&A',
    '100% unlocked dynamic formulas, zero black boxes — investor Data Room ready',
    'Includes lifetime free version updates & offline actuals vs. budget tracking',
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[rgba(5,28,44,0.45)] backdrop-blur-sm animate-fade-up"
      onClick={onClose}
    >
      <div
        className="bg-[var(--color-surface)] w-full max-w-2xl rounded-[14px] overflow-hidden flex flex-col max-h-[90vh]"
        style={{ boxShadow: 'var(--shadow-lg)' }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-4 border-b border-[var(--color-border)] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-[8px] bg-[rgba(34,81,255,0.08)] flex items-center justify-center">
              <FileSpreadsheet className="w-4 h-4 text-[var(--color-accent)]" />
            </div>
            <div>
              <h3 className="font-heading text-[20px] font-semibold text-[var(--color-primary)] leading-tight">
                Get the Editable Excel Workbook (.xlsx)
              </h3>
              <p className="text-[11.5px] text-[var(--color-muted)]">
                Transparent comparison between this free Web Simulator and the Full 7-Tab Excel Template
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-[6px] text-[var(--color-muted)] hover:text-[var(--color-primary)] hover:bg-[rgba(5,28,44,0.04)] transition-colors"
            aria-label="Close modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Comparison Grid */}
        <div className="p-6 overflow-y-auto grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Left Column: Web Simulator */}
          <div className="p-5 rounded-[10px] bg-[var(--color-bg)] flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Globe className="w-4 h-4 text-[var(--color-muted)]" />
                  <h4 className="font-heading text-[16px] font-semibold text-[var(--color-primary)]">
                    Web Simulator
                  </h4>
                </div>
                <span className="status-pill bg-[rgba(5,28,44,0.07)] text-[var(--color-muted)]">
                  Current View
                </span>
              </div>
              <p className="text-[12px] text-[var(--color-muted)] leading-relaxed">
                Built for fast top-line validation and instant scenario checks in your browser.
              </p>
              <ul className="space-y-2.5 pt-2">
                {webFeatures.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-[12.5px] text-[var(--color-body-text)]">
                    <Check className="w-4 h-4 text-[var(--color-muted)] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="pt-3 border-t border-[var(--color-border)] text-[11px] text-[var(--color-muted)]">
              Local browser storage only · No Excel formula file export
            </div>
          </div>

          {/* Right Column: Full 7-Tab Excel Workbook */}
          <div
            className="p-5 rounded-[10px] bg-white border-l-[3px] border-[var(--color-accent)] flex flex-col justify-between space-y-4"
            style={{ boxShadow: 'var(--shadow-md)' }}
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <FileSpreadsheet className="w-4 h-4 text-[var(--color-accent)]" />
                  <h4 className="font-heading text-[16px] font-bold text-[var(--color-primary)]">
                    Full 7-Tab Excel Workbook
                  </h4>
                </div>
                <span className="status-pill bg-[rgba(34,81,255,0.1)] text-[var(--color-accent)] font-semibold">
                  Free / $0+
                </span>
              </div>
              <p className="text-[12px] text-[var(--color-muted)] leading-relaxed">
                Institutional-grade Microsoft Excel (.xlsx) model for offline FP&amp;A, board meetings, and VC due diligence.
              </p>
              <ul className="space-y-2.5 pt-2">
                {excelFeatures.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-[12.5px] text-[var(--color-primary)] font-medium">
                    <Check className="w-4 h-4 text-[var(--color-accent)] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="pt-3 border-t border-[var(--color-border)] flex items-center gap-1.5 text-[11px] text-[var(--color-muted)]">
              <ShieldCheck className="w-3.5 h-3.5 text-[var(--color-accent)] shrink-0" />
              <span>Pay What You Want ($0 minimum) · Instant .xlsx download</span>
            </div>
          </div>
        </div>

        {/* Footer CTA */}
        <div className="px-6 py-4 border-t border-[var(--color-border)] bg-[rgba(5,28,44,0.02)] flex flex-col sm:flex-row items-center justify-between gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 text-[12.5px] font-medium text-[var(--color-muted)] hover:text-[var(--color-primary)] transition-colors"
          >
            Continue Using Web Simulator
          </button>
          <a
            href="https://theseusworkshop.com/l/rdeccv?utm_source=web_demo&utm_medium=excel_modal"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 text-[13px] font-semibold text-white bg-[var(--color-accent)] hover:brightness-110 active:scale-[0.98] rounded-[8px] shadow-sm transition-all"
          >
            <span>Download Free on Theseus Workshop ($0 / PWYW)</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </div>
  );
};
