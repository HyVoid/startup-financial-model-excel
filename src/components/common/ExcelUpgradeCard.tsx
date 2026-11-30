import React from 'react';
import { FileSpreadsheet, ArrowRight } from 'lucide-react';

interface ExcelUpgradeCardProps {
  className?: string;
}

const EXCEL_RESULT_CARD_URL =
  'https://theseusworkshop.com/l/rdeccv?utm_source=github_pages&utm_medium=web_demo_result_card';

export const ExcelUpgradeCard: React.FC<ExcelUpgradeCardProps> = ({ className = '' }) => {
  return (
    <section
      aria-label="Download complete Excel workbook"
      className={`model-card p-5 sm:p-6 border-l-[3px] border-[var(--color-accent)] bg-[var(--color-surface)] flex flex-col lg:flex-row lg:items-center justify-between gap-5 ${className}`}
      style={{
        backgroundImage:
          'linear-gradient(90deg, rgba(34, 81, 255, 0.035) 0%, rgba(255, 255, 255, 0) 45%)',
      }}
    >
      <div className="flex items-start gap-3.5 max-w-3xl">
        <div className="w-9 h-9 rounded-[8px] bg-[rgba(34,81,255,0.08)] flex items-center justify-center text-[var(--color-accent)] shrink-0 mt-0.5">
          <FileSpreadsheet className="w-4 h-4" />
        </div>
        <div className="space-y-1">
          <h3 className="font-heading text-[18px] font-semibold text-[var(--color-primary)] tracking-[-0.02em] leading-snug">
            Want to save these numbers &amp; build a real hiring plan?
          </h3>
          <p className="text-[13px] text-[var(--color-body-text)] opacity-85 leading-relaxed">
            This web simulator is great for fast what-if tests. Download the complete, unlocked
            60-month Excel workbook to add role-by-role hires, track monthly actuals vs. budget, and
            share an auditable spreadsheet with co-founders or investors.
          </p>
        </div>
      </div>

      <div className="shrink-0">
        <a
          href={EXCEL_RESULT_CARD_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-[8px] bg-[var(--color-accent)] text-white text-[12.5px] font-semibold hover:brightness-110 active:scale-[0.98] transition-all shadow-sm whitespace-nowrap"
        >
          <span>Download Excel Workbook (.xlsx) — Free / Pay What You Want</span>
          <ArrowRight className="w-3.5 h-3.5 shrink-0" />
        </a>
      </div>
    </section>
  );
};
