import { useState, useMemo } from 'react';
import CalculatorForm from '@/components/CalculatorForm';
import ResultsPanel from '@/components/ResultsPanel';
import ArticleSection from '@/components/ArticleSection';
import CTABanner from '@/components/CTABanner';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import { calculateTax, type FilingStatus } from '@/lib/taxCalculator';

export default function Index() {
  const [fields, setFields] = useState({
    purchasePrice: '',
    salePrice: '',
    sellingFees: '',
    annualIncome: '',
    filingStatus: 'single' as FilingStatus,
    isLongTerm: true,
    state: 'NJ',
    assetClass: 'Stocks & Crypto',
  });

  const update = (field: string, value: string | boolean) =>
    setFields(prev => ({ ...prev, [field]: value }));

  const result = useMemo(() => {
    const p = parseFloat(fields.purchasePrice) || 0;
    const s = parseFloat(fields.salePrice) || 0;
    const f = parseFloat(fields.sellingFees) || 0;
    const i = parseFloat(fields.annualIncome) || 0;
    return calculateTax(p, s, f, i, fields.filingStatus, fields.isLongTerm, fields.state);
  }, [fields]);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div id="home" className="absolute top-0"></div>
      <Header />

      {/* Calculator */}
      <main className="mx-auto max-w-5xl px-4 py-10">
        
        {/* Dynamic SEO Block top */}
        <div className="mb-8 text-center">
          {fields.state === 'MN' && (
            <h2 className="text-xl font-semibold text-primary mb-2">Minnesota Capital Gains Tax Guide 2026</h2>
          )}
          {fields.assetClass === 'Stocks & Crypto' && (
            <h2 className="text-lg font-medium text-muted-foreground">Professional Stock Capital Gains Tax Calculator</h2>
          )}
        </div>

        <div className="grid gap-8 lg:grid-cols-5">
          <div className="rounded-xl border border-border bg-card p-6 shadow-sm lg:col-span-3">
            <h2 className="mb-5 text-base font-semibold text-foreground">Enter Your Details</h2>
            <CalculatorForm {...fields} onUpdate={update} />
          </div>
          <div className="rounded-xl border border-border bg-card p-6 shadow-sm lg:col-span-2 animate-fade-in">
            <h2 className="mb-5 text-base font-semibold text-foreground">Live Results</h2>
            <ResultsPanel result={result} state={fields.state} isLongTerm={fields.isLongTerm} />
          </div>
        </div>
      </main>

      <ArticleSection />
      <CTABanner />
      <Footer />
    </div>
  );
}
