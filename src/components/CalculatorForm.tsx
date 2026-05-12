import { DollarSign, TrendingUp, TrendingDown, Receipt } from 'lucide-react';
import type { FilingStatus } from '@/lib/taxCalculator';

interface Props {
  purchasePrice: string;
  salePrice: string;
  sellingFees: string;
  annualIncome: string;
  filingStatus: FilingStatus;
  isLongTerm: boolean;
  state: string;
  assetClass: string;
  onUpdate: (field: string, value: string | boolean) => void;
}

const states = [
  { value: 'NJ', label: 'New Jersey (NJ)' },
  { value: 'NY', label: 'New York (NY)' },
  { value: 'CA', label: 'California (CA)' },
  { value: 'TX', label: 'Texas (TX)' },
  { value: 'FL', label: 'Florida (FL)' },
  { value: 'PA', label: 'Pennsylvania (PA)' },
  { value: 'IL', label: 'Illinois (IL)' },
  { value: 'GA', label: 'Georgia (GA)' },
  { value: 'NC', label: 'North Carolina (NC)' },
  { value: 'WA', label: 'Washington (WA)' },
  { value: 'AZ', label: 'Arizona (AZ)' },
  { value: 'MA', label: 'Massachusetts (MA)' },
  { value: 'TN', label: 'Tennessee (TN)' },
  { value: 'IN', label: 'Indiana (IN)' },
  { value: 'VA', label: 'Virginia (VA)' },
  { value: 'MN', label: 'Minnesota (MN)' },
];

const filingOptions: { value: FilingStatus; label: string }[] = [
  { value: 'single', label: 'Single' },
  { value: 'married_jointly', label: 'Married Filing Jointly' },
  { value: 'married_separately', label: 'Married Filing Separately' },
  { value: 'head_of_household', label: 'Head of Household' },
];

function CurrencyInput({ label, value, onChange, icon: Icon }: {
  label: string; value: string; onChange: (v: string) => void; icon: React.ElementType;
}) {
  return (
    <div className="space-y-1.5">
      <label className="text-sm font-medium text-muted-foreground">{label}</label>
      <div className="relative">
        <div className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
          <Icon size={16} />
        </div>
        <input
          type="text"
          inputMode="decimal"
          value={value}
          onChange={e => {
            const v = e.target.value.replace(/[^0-9.]/g, '');
            onChange(v);
          }}
          placeholder="0.00"
          className="w-full rounded-lg border border-input bg-background py-2.5 pl-9 pr-3 text-sm font-mono transition-colors focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
        />
      </div>
    </div>
  );
}

const scenarioOptions = [
  { value: 'standard', label: 'Standard (Stocks & Assets)' },
  { value: 'real_estate', label: 'Primary Residence (Home Sale)' },
  { value: 'inheritance', label: 'Inherited Property / Assets' },
  { value: 'crypto', label: 'Cryptocurrency / Digital Assets' },
  { value: 'rsus', label: 'RSUs / Employee Stock Options' },
];

export default function CalculatorForm({ purchasePrice, salePrice, sellingFees, annualIncome, filingStatus, isLongTerm, state, assetClass, onUpdate }: Props) {
  const isStocks = assetClass === 'Stocks & Crypto';
  const buyLabel = isStocks ? 'Cost Basis' : 'Purchase Price';
  const sellLabel = isStocks ? 'Sale Proceeds' : 'Sale Price';

  return (
    <div className="space-y-6">
      {/* State & Asset Class */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label className="text-sm font-medium text-muted-foreground whitespace-nowrap">Select Your State</label>
          <select
            value={state}
            onChange={e => onUpdate('state', e.target.value)}
            className="w-full rounded-lg border border-input bg-background px-3 py-2.5 text-sm transition-colors focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          >
            {states.map(s => <option key={s.value} value={s.value}>{s.label}</option>)}
          </select>
        </div>
        <div className="space-y-1.5">
          <label className="text-sm font-medium text-muted-foreground whitespace-nowrap">Asset Class</label>
          <div className="flex rounded-lg border border-input p-1 bg-muted/50 min-h-[42px] h-fit">
            {['Stocks & Crypto', 'Real Estate'].map(ac => (
              <button
                key={ac}
                type="button"
                onClick={() => onUpdate('assetClass', ac)}
                className={`flex-1 rounded-md px-1.5 py-1 text-xs sm:text-sm font-medium transition-colors ${assetClass === ac ? 'bg-background shadow text-foreground' : 'text-muted-foreground hover:text-foreground'}`}
              >
                {ac}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Scenario Selection */}
      <div className="space-y-1.5">
        <label className="text-sm font-medium text-muted-foreground">Detailed Scenario</label>
        <select
          value={(onUpdate as any).scenario || 'standard'}
          onChange={e => onUpdate('scenario', e.target.value)}
          className="w-full rounded-lg border border-input bg-background px-3 py-2.5 text-sm transition-colors focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary font-medium"
        >
          {scenarioOptions.map(o => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <CurrencyInput label={buyLabel} value={purchasePrice} onChange={v => onUpdate('purchasePrice', v)} icon={TrendingDown} />
        <CurrencyInput label={sellLabel} value={salePrice} onChange={v => onUpdate('salePrice', v)} icon={TrendingUp} />
        <CurrencyInput label="Selling Fees" value={sellingFees} onChange={v => onUpdate('sellingFees', v)} icon={Receipt} />
        <CurrencyInput label="Annual Taxable Income" value={annualIncome} onChange={v => onUpdate('annualIncome', v)} icon={DollarSign} />
      </div>

      {/* Holding Period */}
      <div className="space-y-2">
        <label className="text-sm font-medium text-muted-foreground">How long did you hold this asset?</label>
        <div className="flex flex-col sm:flex-row gap-4">
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="radio" name="holding" checked={!isLongTerm} onChange={() => onUpdate('isLongTerm', false)} className="accent-primary h-4 w-4" />
            <span className="text-sm">Less than 1 year (Short-Term)</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="radio" name="holding" checked={isLongTerm} onChange={() => onUpdate('isLongTerm', true)} className="accent-primary h-4 w-4" />
            <span className="text-sm">More than 1 year (Long-Term)</span>
          </label>
        </div>
      </div>

      {/* Filing Status */}
      <div className="space-y-1.5">
        <label className="text-sm font-medium text-muted-foreground">Filing Status</label>
        <select
          value={filingStatus}
          onChange={e => onUpdate('filingStatus', e.target.value)}
          className="w-full rounded-lg border border-input bg-background px-3 py-2.5 text-sm transition-colors focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
        >
          {filingOptions.map(o => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>
      </div>

    </div>
  );
}

function ToggleSwitch({ label, checked, onChange, onLabel, offLabel }: {
  label: string; checked: boolean; onChange: (v: boolean) => void; onLabel: string; offLabel: string;
}) {
  return (
    <div className="flex items-center gap-3">
      <span className="text-sm font-medium text-muted-foreground">{label}:</span>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent transition-colors ${checked ? 'bg-primary' : 'bg-muted'}`}
      >
        <span className={`pointer-events-none block h-4 w-4 rounded-full bg-card shadow-sm transition-transform ${checked ? 'translate-x-5' : 'translate-x-1'}`} />
      </button>
      <span className="text-xs font-medium text-muted-foreground">{checked ? onLabel : offLabel}</span>
    </div>
  );
}
