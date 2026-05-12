import { ArrowDownRight, ArrowUpRight, Landmark, Building2, PiggyBank, Percent } from 'lucide-react';
import type { TaxResult } from '@/lib/taxCalculator';

function fmt(n: number) {
  return n.toLocaleString('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 2 });
}

interface Props {
  result: TaxResult;
  state: string;
  isLongTerm: boolean;
}

export default function ResultsPanel({ result, state, isLongTerm }: Props) {
  const rows = [
    { label: 'Gross Gain', value: result.grossGain, icon: ArrowUpRight, color: result.grossGain >= 0 ? 'text-primary' : 'text-destructive' },
    { label: 'Net Gain (after fees)', value: result.netGain, icon: ArrowDownRight, color: result.netGain >= 0 ? 'text-primary' : 'text-destructive' },
    { label: 'Federal Tax', value: result.federalTax, icon: Landmark, color: 'text-foreground' },
    ...(state !== 'TX' ? [{ label: `${state} State Tax`, value: result.stateTax, icon: Building2, color: 'text-foreground' }] : []),
    { label: 'Effective Tax Rate', value: result.effectiveRate, icon: Percent, color: 'text-muted-foreground', isPercent: true },
  ];

  return (
    <div className="space-y-4">
      {/* Hero number */}
      <div className="rounded-xl bg-accent p-5 text-center">
        <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Estimated Net Profit</p>
        <p className={`mt-1 font-mono text-3xl font-extrabold ${result.netProfit >= 0 ? 'text-primary' : 'text-destructive'}`}>
          {fmt(result.netProfit)}
        </p>
        <p className="mt-3 text-[11px] sm:text-xs font-medium text-muted-foreground">
          Your {isLongTerm ? 'Long-Term' : 'Short-Term'} Capital Gains Tax estimate is dynamically calculated based on federal and state rules.
        </p>
      </div>

      {/* Breakdown */}
      <div className="space-y-2">
        <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Result Breakdown</p>
        <div className="divide-y divide-border rounded-xl border border-border">
          {rows.map(r => {
            const Icon = r.icon;
            return (
              <div key={r.label} className="flex items-center justify-between px-4 py-3">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Icon size={15} />
                  <span>{r.label}</span>
                </div>
                <span className={`font-mono text-sm font-semibold ${r.color}`}>
                  {(r as any).isPercent ? `${result.effectiveRate.toFixed(1)}%` : fmt(r.value)}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Strategic Recommendations - The Tool Moat */}
      <div className="mt-8 rounded-2xl bg-indigo-50 border border-indigo-100 p-6 space-y-4 shadow-sm animate-fade-in">
        <div className="flex items-center gap-2 text-indigo-900 font-bold text-sm">
          <PiggyBank size={18} />
          <span>Tax Optimization Strategy</span>
        </div>
        
        <ul className="space-y-3">
          {result.netGain > 3000 && !isLongTerm && (
            <li className="text-xs text-indigo-800 leading-relaxed bg-white/50 p-3 rounded-lg border border-indigo-100/50">
              <span className="font-bold block mb-1">💡 HODL for Long-Term Rates:</span>
              Your current short-term gains are taxed at ordinary income rates. Holding for 1 year could reduce your federal rate to 0%, 15%, or 20%.
            </li>
          )}
          {result.stateTax > 5000 && (
            <li className="text-xs text-indigo-800 leading-relaxed bg-white/50 p-3 rounded-lg border border-indigo-100/50">
              <span className="font-bold block mb-1">🏠 Residency Strategy:</span>
              Your state tax liability is significant. If you are planning a move to a tax-free state like TX or FL, consider the timing of your asset sale.
            </li>
          )}
          {result.netGain > 50000 && (
            <li className="text-xs text-indigo-800 leading-relaxed bg-white/50 p-3 rounded-lg border border-indigo-100/50">
              <span className="font-bold block mb-1">📉 Tax-Loss Harvesting:</span>
              You have over $50k in gains. Review your portfolio for underperforming assets to sell before year-end to offset these liabilities.
            </li>
          )}
          <li className="text-xs text-indigo-800 leading-relaxed opacity-75">
            This report is for educational purposes. Consult a CPA for personalized advice.
          </li>
        </ul>

        <div className="pt-2 flex gap-2">
          <button 
            onClick={() => window.print()}
            className="flex-1 px-4 py-2 bg-white text-indigo-600 rounded-lg text-xs font-bold border border-indigo-100 hover:bg-indigo-50 transition-colors flex items-center justify-center gap-2"
          >
            Print PDF Report
          </button>
        </div>
      </div>
    </div>
  );
}

