import React from 'react';
import { Lightbulb, ArrowRight, FileSpreadsheet } from 'lucide-react';
import { useModel } from '../../context/ModelContext';

interface ContextualExcelBannerProps {
  onOpenExcelModal: () => void;
}

export const ContextualExcelBanner: React.FC<ContextualExcelBannerProps> = ({
  onOpenExcelModal,
}) => {
  const { state, results } = useModel();
  const sym = state.assumptions.currencySymbol;
  const isRunwayCritical = results.minRunway < 3.0;

  const formatCurrency = (val: number) =>
    `${sym} ${new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 }).format(val)}`;

  return (
    <div
      className={`rounded-[10px] bg-[var(--color-surface)] px-5 py-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4 transition-all ${
        isRunwayCritical
          ? 'border-l-[3px] border-[var(--color-negative)]'
          : 'border-l-[3px] border-[var(--color-accent)]'
      }`}
      style={{
        boxShadow: 'var(--shadow-sm)',
        backgroundColor: isRunwayCritical
          ? 'var(--anomaly-bg)'
          : 'var(--insight-bg)',
      }}
    >
      <div className="flex items-start gap-3 flex-1 min-w-0">
        <div className="mt-0.5 shrink-0">
          <Lightbulb
            className={`w-4 h-4 ${
              isRunwayCritical
                ? 'text-[var(--color-negative)]'
                : 'text-[var(--color-accent)]'
            }`}
          />
        </div>
        <div className="space-y-1 text-[13px] leading-relaxed">
          <div className="font-semibold text-[var(--color-primary)] tracking-tight flex flex-wrap items-center gap-x-2 gap-y-1">
            <span>
              Want to save this forecast, add role-by-role hires, or share with partners/investors?
            </span>
            <span className="text-[11px] font-mono font-medium text-[var(--color-muted)]">
              (Peak Cash Deficit: {formatCurrency(results.maxFundingGap)} · Min Runway:{' '}
              <span className={isRunwayCritical ? 'text-[var(--color-negative)] font-semibold' : ''}>
                {results.minRunway >= 99 ? 'Self-Sustaining' : `${results.minRunway.toFixed(1)} mo`}
              </span>
              )
            </span>
          </div>
          <p className="text-[var(--color-body-text)] opacity-85 text-[12.5px]">
            This browser demo runs fast top-line checks. Grab the unlocked 7-tab Microsoft Excel
            Workbook (.xlsx) to customize monthly payroll rosters, track actuals vs. budget, and
            edit every formula offline—Free / Pay What You Want ($0+).
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3 shrink-0 lg:pl-4">
        <button
          onClick={onOpenExcelModal}
          className="text-[12px] font-medium text-[var(--color-muted)] hover:text-[var(--color-primary)] underline underline-offset-2 transition-colors"
        >
          Compare Web vs. Excel
        </button>
        <a
          href="https://theseusworkshop.com/l/rdeccv?utm_source=web_demo&utm_medium=contextual_banner"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-3.5 py-2 text-[12.5px] font-semibold text-[var(--color-accent)] bg-white rounded-[6px] hover:bg-[var(--color-accent)] hover:text-white transition-all shadow-xs"
        >
          <FileSpreadsheet className="w-3.5 h-3.5" />
          <span>Get the Full Excel Workbook (.xlsx)</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </a>
      </div>
    </div>
  );
};
