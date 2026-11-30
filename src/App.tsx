import React, { useState } from 'react';
import { ModelProvider, useModel } from './context/ModelContext';
import { Sidebar } from './components/Sidebar';
import { TopHeader } from './components/TopHeader';
import { DashboardSheet } from './components/sheets/DashboardSheet';
import { AssumptionsSheet } from './components/sheets/AssumptionsSheet';
import { GrowthSheet } from './components/sheets/GrowthSheet';
import { RevenueSheet } from './components/sheets/RevenueSheet';
import { TeamSheet } from './components/sheets/TeamSheet';
import { FinancialsSheet } from './components/sheets/FinancialsSheet';
import { FundingSheet } from './components/sheets/FundingSheet';
import { CsvImportModal } from './components/modals/CsvImportModal';
import { ExcelWorkbookModal } from './components/modals/ExcelWorkbookModal';
import { HardDrive } from 'lucide-react';

const AppContent: React.FC = () => {
  const { activeTab } = useModel();
  const [isCsvModalOpen, setIsCsvModalOpen] = useState(false);
  const [isExcelModalOpen, setIsExcelModalOpen] = useState(false);

  return (
    <div className="min-h-screen flex bg-[var(--color-bg)] text-[var(--color-body-text)]">
      {/* Pinned Left Sidebar */}
      <Sidebar
        onOpenCsvModal={() => setIsCsvModalOpen(true)}
        onOpenExcelModal={() => setIsExcelModalOpen(true)}
      />

      {/* Main Content Wrapper */}
      <div className="flex-1 min-w-0 flex flex-col min-h-screen">
        {/* Layer 1: Sticky Top Header */}
        <TopHeader onOpenExcelModal={() => setIsExcelModalOpen(true)} />

        {/* Main Content Area: Centered, max-width 1400px, 40px (px-10) horizontal padding */}
        <main className="flex-1 w-full max-w-[1400px] mx-auto px-6 sm:px-10 py-8">
          {activeTab === '07_Dashboard' && (
            <DashboardSheet onOpenExcelModal={() => setIsExcelModalOpen(true)} />
          )}
          {activeTab === '01_Assumptions' && <AssumptionsSheet />}
          {activeTab === '02_Growth' && <GrowthSheet />}
          {activeTab === '03_Revenue' && <RevenueSheet />}
          {activeTab === '04_Team' && <TeamSheet />}
          {activeTab === '05_Financials' && (
            <FinancialsSheet onOpenExcelModal={() => setIsExcelModalOpen(true)} />
          )}
          {activeTab === '06_Funding' && <FundingSheet />}
        </main>

        {/* Layer 4: Footer Brand, Cross-Category Matrix & Local Privacy Notice */}
        <footer className="w-full border-t border-[var(--color-border)] bg-[var(--color-surface)] py-5 mt-auto">
          <div className="max-w-[1400px] mx-auto px-6 sm:px-10 space-y-3">
            {/* Brand & Cross-Sell Matrix */}
            <div className="flex flex-col gap-1.5 text-[12px] text-[var(--color-body-text)]">
              <div>
                Built by{' '}
                <a
                  href="https://theseusworkshop.com?utm_source=web_demo&utm_medium=footer"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[var(--color-primary)] hover:text-[var(--color-accent)] transition-colors"
                >
                  Theseus Workshop
                </a>{' '}
                — Simple, cost-friendly Excel decision toolkits for SMBs. Stop paying monthly SaaS fees for basic financial clarity.
              </div>
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11.5px] text-[var(--color-muted)]">
                <span className="font-medium text-[var(--color-primary)]">Also explore:</span>
                <a
                  href="https://github.com/HyVoid/rolling-cashflow-forecast"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[var(--color-accent)] hover:underline transition-colors"
                >
                  Rolling Cashflow Forecast
                </a>
                <span>·</span>
                <a
                  href="https://github.com/HyVoid/3-statement-financial-model-excel"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[var(--color-accent)] hover:underline transition-colors"
                >
                  3-Statement Financial Model
                </a>
                <span>·</span>
                <a
                  href="https://github.com/HyVoid/saas-finance-mrr-burn-rate-excel"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[var(--color-accent)] hover:underline transition-colors"
                >
                  SaaS Burn Rate Tracker
                </a>
                <span>·</span>
                <a
                  href="https://theseusworkshop.com?utm_source=web_demo&utm_medium=footer_cross_sell"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-[var(--color-accent)] hover:underline transition-colors"
                >
                  Construction &amp; E-Commerce Toolkits →
                </a>
              </div>
            </div>

            {/* Privacy & Client-Side Storage Notice */}
            <div className="pt-3 border-t border-[var(--color-border)] flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-[var(--color-muted)]">
              <div className="flex items-center gap-1.5">
                <HardDrive className="w-3.5 h-3.5 text-[var(--color-accent)] shrink-0" />
                <span>
                  All model data is stored locally in your browser's localStorage. No user financial data is transmitted to or retained on any server.
                </span>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <span>Theseus Workshop · Startup Financial Model &amp; Unit Economics</span>
                <span>·</span>
                <span>All calculations running client-side</span>
              </div>
            </div>
          </div>
        </footer>
      </div>

      {/* Bulk CSV & Data Tools Modal */}
      <CsvImportModal isOpen={isCsvModalOpen} onClose={() => setIsCsvModalOpen(false)} />

      {/* Layer 3: Editable Excel Workbook Comparison Modal */}
      <ExcelWorkbookModal isOpen={isExcelModalOpen} onClose={() => setIsExcelModalOpen(false)} />
    </div>
  );
};

export default function App() {
  return (
    <ModelProvider>
      <AppContent />
    </ModelProvider>
  );
}
