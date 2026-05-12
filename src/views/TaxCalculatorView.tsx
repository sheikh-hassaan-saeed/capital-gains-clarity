"use client";

import { useState, useMemo } from 'react';
import CalculatorForm from '@/components/CalculatorForm';
import ResultsPanel from '@/components/ResultsPanel';
import ToolsGrid from '@/components/tools/ToolsGrid';
import { calculateTax, type FilingStatus } from '@/lib/taxCalculator';

interface TaxCalculatorViewProps {
  defaultState?: string;
  defaultAssetClass?: string;
}

export default function TaxCalculatorView({ 
  defaultState = 'NJ', 
  defaultAssetClass = 'Stocks & Crypto' 
}: TaxCalculatorViewProps) {
  const [fields, setFields] = useState({
    purchasePrice: '',
    salePrice: '',
    sellingFees: '',
    annualIncome: '',
    filingStatus: 'single' as FilingStatus,
    isLongTerm: true,
    state: defaultState,
    assetClass: defaultAssetClass,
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
    <div>
      <div className="mx-auto max-w-5xl px-4 py-10">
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
      </div>
      <ToolsGrid />
    </div>
  );
}
