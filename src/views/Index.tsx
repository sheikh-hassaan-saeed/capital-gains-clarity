"use client";

import { useState, useMemo } from 'react';
import CalculatorForm from '@/components/CalculatorForm';
import ResultsPanel from '@/components/ResultsPanel';
import ArticleSection from '@/components/ArticleSection';
import CTABanner from '@/components/CTABanner';
import ToolsGrid from '@/components/tools/ToolsGrid';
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
    <div className="bg-background">
      <main className="mx-auto max-w-5xl px-4 py-10">

        {/* Dynamic SEO Block top */}
        <div className="mb-8 text-center">
          {fields.state === 'NJ' ? (
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4 tracking-tight">NJ Capital Gains Tax Calculator 2026</h1>
          ) : (
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4 tracking-tight">{fields.state} Capital Gains Tax Calculator 2026</h1>
          )}
          {fields.assetClass === 'Stocks & Crypto' && (
            <p className="text-lg font-medium text-muted-foreground">Professional Stock Capital Gains Tax Calculator</p>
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

      <section className="mx-auto max-w-5xl px-4 py-16">
        <h2 className="text-3xl font-bold text-foreground mb-6">SaaS Unit Economics & Financial Calculators</h2>
        <div className="bg-card border border-border rounded-3xl p-8 shadow-sm">
          <p className="text-lg text-muted-foreground leading-relaxed">
            Master your SaaS growth with 2026's most accurate financial utilities. Whether you are prepping for a Series A or optimizing your marketing spend, our SaaS unit economics calculators provide the data you need. Calculate your <a href="/tools/saas-calculator" className="text-primary font-semibold hover:underline">LTV CAC ratio</a>, track your churn rate, and determine your CAC payback period in seconds. We help you move beyond "growth at all costs" toward sustainable, profitable scale.
          </p>
        </div>
      </section>
      <ArticleSection />
      <ToolsGrid />
      <CTABanner />
    </div>
  );
}
