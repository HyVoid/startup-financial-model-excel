import React from 'react';
import { ArrowLeft, Download, Menu, X } from 'lucide-react';

interface TopCtaBarProps {
  isMobileMenuOpen: boolean;
  onToggleMobileMenu: () => void;
}

const EXCEL_HEADER_URL =
  'https://theseusworkshop.com/l/rdeccv?utm_source=github_pages&utm_medium=web_demo_header';
const GITHUB_GUIDE_URL = 'https://github.com/HyVoid/startup-financial-model-excel';

export const TopCtaBar: React.FC<TopCtaBarProps> = ({
  isMobileMenuOpen,
  onToggleMobileMenu,
}) => {
  return (
    <header className="sticky top-0 z-30 h-[56px] w-full bg-[var(--nav-bg)] border-b border-[var(--nav-border)] shadow-[var(--shadow-nav)] select-none">
      <div className="h-full max-w-[1400px] mx-auto px-4 sm:px-10 flex items-center justify-between gap-3">
        {/* Left: Mobile drawer toggle + Brand + Lightweight GitHub Guide Link */}
        <div className="flex items-center gap-3 sm:gap-4 min-w-0">
          <button
            type="button"
            onClick={onToggleMobileMenu}
            className="lg:hidden p-1.5 rounded-[6px] text-[var(--color-primary)] hover:bg-[rgba(5,28,44,0.05)] transition-colors shrink-0"
            aria-label="Toggle navigation menu"
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          <span className="font-heading font-bold text-[16px] text-[var(--color-primary)] tracking-[-0.02em] whitespace-nowrap">
            Theseus Workshop
          </span>

          <span
            className="hidden sm:inline-block h-3.5 w-px bg-[var(--color-border)] shrink-0"
            aria-hidden="true"
          />

          <a
            href={GITHUB_GUIDE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 text-[12px] font-medium text-[var(--color-muted)] hover:text-[var(--color-primary)] transition-colors whitespace-nowrap"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Read the Guide on GitHub</span>
          </a>
        </div>

        {/* Right: Single Highlighted Primary CTA */}
        <div className="flex items-center shrink-0">
          <a
            href={EXCEL_HEADER_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-[8px] bg-[var(--color-accent)] text-white text-[12px] sm:text-[12.5px] font-semibold tracking-tight hover:brightness-110 active:scale-[0.98] transition-all shadow-sm whitespace-nowrap"
          >
            <Download className="w-3.5 h-3.5 shrink-0" />
            <span className="hidden xs:inline sm:inline">
              Get Full 60-Month Excel (.xlsx) — Free
            </span>
            <span className="sm:hidden">Get Excel (.xlsx) — Free</span>
          </a>
        </div>
      </div>
    </header>
  );
};
