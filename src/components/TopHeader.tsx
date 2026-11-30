import React from 'react';
import { Github, FileSpreadsheet, ExternalLink } from 'lucide-react';

interface TopHeaderProps {
  onOpenExcelModal: () => void;
}

export const TopHeader: React.FC<TopHeaderProps> = ({ onOpenExcelModal }) => {
  return (
    <header className="sticky top-0 z-30 h-[56px] w-full bg-[var(--nav-bg)] border-b border-[var(--nav-border)] px-6 sm:px-10 max-lg:pl-16 flex items-center justify-between gap-4 select-none">
      {/* Left: Product title + lightweight brand link */}
      <div className="flex items-center gap-2.5 min-w-0">
        <span className="font-heading font-semibold text-[16px] text-[var(--color-primary)] tracking-tight truncate">
          Startup Financial Simulator
        </span>
        <a
          href="https://theseusworkshop.com?utm_source=web_demo&utm_medium=top_header_brand"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden sm:inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-medium text-[var(--color-muted)] bg-[rgba(5,28,44,0.04)] hover:bg-[rgba(5,28,44,0.08)] hover:text-[var(--color-primary)] transition-colors shrink-0"
          title="Visit Theseus Workshop Storefront"
        >
          <span>by Theseus Workshop</span>
          <ExternalLink className="w-2.5 h-2.5 opacity-70" />
        </a>
      </div>

      {/* Right: Action & Conversion CTA Group */}
      <div className="flex items-center gap-2.5 shrink-0">
        <a
          href="https://github.com/HyVoid/startup-financial-model-excel"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 text-[12px] font-medium text-[var(--color-primary)] bg-white border border-[var(--color-border)] rounded-[6px] hover:bg-[rgba(5,28,44,0.03)] transition-colors"
        >
          <Github className="w-3.5 h-3.5 text-[var(--color-muted)]" />
          <span>GitHub &amp; Methodology</span>
        </a>

        <button
          onClick={onOpenExcelModal}
          className="hidden xl:inline-flex items-center gap-1.5 px-3 py-1.5 text-[12px] font-medium text-[var(--color-primary)] bg-[rgba(5,28,44,0.04)] hover:bg-[rgba(5,28,44,0.08)] rounded-[6px] transition-colors"
          title="Compare Web Simulator vs. Full 7-Tab Excel Workbook"
        >
          <FileSpreadsheet className="w-3.5 h-3.5 text-[var(--color-accent)]" />
          <span>Get Editable Excel (.xlsx)</span>
        </button>

        <a
          href="https://theseusworkshop.com/l/rdeccv?utm_source=web_demo&utm_medium=top_header"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-[12px] font-semibold text-white bg-[var(--color-accent)] hover:brightness-110 active:scale-[0.98] rounded-[6px] shadow-xs transition-all"
        >
          <FileSpreadsheet className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Download Full Excel (.xlsx) — Free / $0+</span>
          <span className="sm:hidden">Full Excel ($0+)</span>
        </a>
      </div>
    </header>
  );
};
