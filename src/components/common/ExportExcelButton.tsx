import React, { useState, useRef, useEffect } from 'react';
import { FileSpreadsheet, ArrowRight, X } from 'lucide-react';

interface ExportExcelButtonProps {
  className?: string;
}

const EXCEL_EXPORT_BTN_URL =
  'https://theseusworkshop.com/l/rdeccv?utm_source=github_pages&utm_medium=web_demo_export_btn';

export const ExportExcelButton: React.FC<ExportExcelButtonProps> = ({ className = '' }) => {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  return (
    <div ref={containerRef} className={`relative inline-block ${className}`}>
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[6px] text-[12px] font-medium border transition-all active:scale-[0.97] ${
          isOpen
            ? 'border-[var(--color-accent)] bg-[rgba(34,81,255,0.06)] text-[var(--color-accent)]'
            : 'border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-primary)] hover:bg-[rgba(5,28,44,0.03)]'
        }`}
      >
        <FileSpreadsheet className="w-3.5 h-3.5 text-[var(--color-accent)] shrink-0" />
        <span>Export to Excel (.xlsx)</span>
      </button>

      {isOpen && (
        <div
          role="dialog"
          aria-label="Export to Excel workbook"
          className="absolute right-0 top-[calc(100%+8px)] z-30 w-[340px] sm:w-[380px] bg-[var(--color-surface)] rounded-[12px] shadow-[var(--shadow-lg)] border border-[var(--color-border)] p-5 text-left animate-fade-up"
        >
          <div className="flex items-start justify-between gap-3 mb-2.5">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-[6px] bg-[rgba(34,81,255,0.08)] flex items-center justify-center text-[var(--color-accent)] shrink-0">
                <FileSpreadsheet className="w-3.5 h-3.5" />
              </div>
              <h4 className="font-heading text-[16px] font-semibold text-[var(--color-primary)] tracking-[-0.02em]">
                Complete 60-Month Excel Workbook
              </h4>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="p-1 rounded-[6px] text-[var(--color-muted)] hover:text-[var(--color-primary)] hover:bg-[rgba(5,28,44,0.04)] transition-colors"
              aria-label="Close export card"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>

          <p className="text-[12.5px] text-[var(--color-body-text)] opacity-90 leading-relaxed mb-4">
            This browser version is designed for rapid parameter testing. The complete 7-sheet
            linked dynamic-formula workbook (including 3-scenario switching and European employer
            social tax calculations) is packaged as a free, continuously updated .xlsx download.
          </p>

          <div className="flex flex-col gap-2">
            <a
              href={EXCEL_EXPORT_BTN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-[8px] bg-[var(--color-accent)] text-white text-[12.5px] font-semibold hover:brightness-110 active:scale-[0.98] transition-all shadow-sm"
            >
              <span>Download Free Excel (.xlsx)</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="w-full px-3.5 py-1.5 rounded-[8px] text-[12px] font-medium text-[var(--color-muted)] hover:text-[var(--color-primary)] hover:bg-[rgba(5,28,44,0.04)] transition-colors"
            >
              Continue Testing in Browser
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
