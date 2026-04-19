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
    </div>
  );
}
