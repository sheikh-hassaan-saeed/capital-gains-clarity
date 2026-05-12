export type FilingStatus = 'single' | 'married_jointly' | 'married_separately' | 'head_of_household';

interface TaxBracket {
  min: number;
  max: number;
  rate: number;
}

const ORDINARY_BRACKETS_2026: Record<FilingStatus, TaxBracket[]> = {
  single: [
    { min: 0, max: 11600, rate: 0.10 },
    { min: 11600, max: 47150, rate: 0.12 },
    { min: 47150, max: 100525, rate: 0.22 },
    { min: 100525, max: 191950, rate: 0.24 },
    { min: 191950, max: 243725, rate: 0.32 },
    { min: 243725, max: 609350, rate: 0.35 },
    { min: 609350, max: Infinity, rate: 0.37 },
  ],
  married_jointly: [
    { min: 0, max: 23200, rate: 0.10 },
    { min: 23200, max: 94300, rate: 0.12 },
    { min: 94300, max: 201050, rate: 0.22 },
    { min: 201050, max: 383900, rate: 0.24 },
    { min: 383900, max: 487450, rate: 0.32 },
    { min: 487450, max: 731200, rate: 0.35 },
    { min: 731200, max: Infinity, rate: 0.37 },
  ],
  married_separately: [
    { min: 0, max: 11600, rate: 0.10 },
    { min: 11600, max: 47150, rate: 0.12 },
    { min: 47150, max: 100525, rate: 0.22 },
    { min: 100525, max: 191950, rate: 0.24 },
    { min: 191950, max: 243725, rate: 0.32 },
    { min: 243725, max: 365600, rate: 0.35 },
    { min: 365600, max: Infinity, rate: 0.37 },
  ],
  head_of_household: [
    { min: 0, max: 16550, rate: 0.10 },
    { min: 16550, max: 63100, rate: 0.12 },
    { min: 63100, max: 100500, rate: 0.22 },
    { min: 100500, max: 191950, rate: 0.24 },
    { min: 191950, max: 243700, rate: 0.32 },
    { min: 243700, max: 609350, rate: 0.35 },
    { min: 609350, max: Infinity, rate: 0.37 },
  ],
};

const LONG_TERM_THRESHOLDS_2026: Record<FilingStatus, { zeroMax: number; fifteenMax: number; niitThreshold: number }> = {
  single: { zeroMax: 49450, fifteenMax: 545500, niitThreshold: 200000 },
  married_jointly: { zeroMax: 98900, fifteenMax: 613700, niitThreshold: 250000 },
  married_separately: { zeroMax: 49450, fifteenMax: 306850, niitThreshold: 125000 },
  head_of_household: { zeroMax: 66250, fifteenMax: 578150, niitThreshold: 200000 },
};

const NJ_BRACKETS = [
  { min: 0, max: 20000, rate: 0.014 },
  { min: 20000, max: 35000, rate: 0.0175 },
  { min: 35000, max: 40000, rate: 0.035 },
  { min: 40000, max: 75000, rate: 0.05525 },
  { min: 75000, max: 500000, rate: 0.0637 },
  { min: 500000, max: 1000000, rate: 0.0897 },
  { min: 1000000, max: Infinity, rate: 0.1075 },
];

function calcOrdinaryTax(gain: number, income: number, status: FilingStatus): number {
  const brackets = ORDINARY_BRACKETS_2026[status];
  const totalIncome = income + gain;
  let taxWithGain = 0;
  let taxWithout = 0;

  for (const b of brackets) {
    taxWithGain += Math.max(0, Math.min(totalIncome, b.max) - b.min) * b.rate;
    taxWithout += Math.max(0, Math.min(income, b.max) - b.min) * b.rate;
  }

  return Math.max(0, taxWithGain - taxWithout);
}

const MN_BRACKETS = [
  { min: 0, max: 30000, rate: 0.0535 },
  { min: 30000, max: 98000, rate: 0.0680 },
  { min: 98000, max: 183000, rate: 0.0785 },
  { min: 183000, max: Infinity, rate: 0.0985 },
];

const VA_BRACKETS = [
  { min: 0, max: 3000, rate: 0.02 },
  { min: 3000, max: 5000, rate: 0.03 },
  { min: 5000, max: 17000, rate: 0.05 },
  { min: 17000, max: Infinity, rate: 0.0575 },
];

const NY_BRACKETS = [
  { min: 0, max: 8500, rate: 0.04 },
  { min: 8500, max: 11700, rate: 0.045 },
  { min: 11700, max: 13900, rate: 0.0525 },
  { min: 13900, max: 21400, rate: 0.0585 },
  { min: 21400, max: 80650, rate: 0.0625 },
  { min: 80650, max: 215400, rate: 0.0685 },
  { min: 215400, max: 1077550, rate: 0.0965 },
  { min: 1077550, max: 5000000, rate: 0.103 },
  { min: 5000000, max: Infinity, rate: 0.109 },
];

const PA_RATE = 0.0307;

const CA_BRACKETS = [
  { min: 0, max: 10412, rate: 0.01 },
  { min: 10412, max: 24684, rate: 0.02 },
  { min: 24684, max: 38959, rate: 0.04 },
  { min: 38959, max: 54081, rate: 0.06 },
  { min: 54081, max: 68350, rate: 0.08 },
  { min: 68350, max: 349137, rate: 0.093 },
  { min: 349137, max: 418961, rate: 0.103 },
  { min: 418961, max: 698271, rate: 0.113 },
  { min: 698271, max: Infinity, rate: 0.123 },
];

const IL_RATE = 0.0495;
const GA_RATE = 0.0549;
const NC_RATE = 0.045;
const AZ_RATE = 0.025;
const IN_RATE = 0.0305;

function calcStateTax(gain: number, income: number, state: string): number {
  if (['TX', 'FL', 'TN', 'NV', 'SD', 'WY'].includes(state)) return 0;
  if (state === 'PA') return gain * PA_RATE;
  if (state === 'IL') return gain * IL_RATE;
  if (state === 'GA') return gain * GA_RATE;
  if (state === 'NC') return gain * NC_RATE;
  if (state === 'AZ') return gain * AZ_RATE;
  if (state === 'IN') return gain * IN_RATE;
  
  // WA 7% on gains > $250k
  if (state === 'WA') return gain > 250000 ? (gain - 250000) * 0.07 : 0;
  
  let brackets: TaxBracket[] = [];
  if (state === 'NJ') brackets = NJ_BRACKETS;
  else if (state === 'NY') brackets = NY_BRACKETS;
  else if (state === 'CA') brackets = CA_BRACKETS;
  else if (state === 'MN') brackets = MN_BRACKETS;
  else if (state === 'VA') brackets = VA_BRACKETS;
  else return 0;

  const totalIncome = income + gain;
  let taxWithGain = 0;
  let taxWithout = 0;

  for (const b of brackets) {
    taxWithGain += Math.max(0, Math.min(totalIncome, b.max) - b.min) * b.rate;
    taxWithout += Math.max(0, Math.min(income, b.max) - b.min) * b.rate;
  }

  let finalStateTax = Math.max(0, taxWithGain - taxWithout);

  // MN 1% Surtax on net investment income over $1,000,000
  if (state === 'MN') {
    const gainOverMillion = Math.min(gain, Math.max(0, totalIncome - 1000000));
    finalStateTax += (gainOverMillion * 0.01);
  }

  return finalStateTax;
}

function calcLongTermTax(gain: number, income: number, status: FilingStatus): number {
  const thresholds = LONG_TERM_THRESHOLDS_2026[status];
  const totalIncome = income + gain;

  if (totalIncome <= thresholds.zeroMax) return 0;

  let tax = 0;
  const gainStart = income;
  const gainEnd = totalIncome;

  // Portion in 0% zone
  const zeroEnd = Math.max(gainStart, Math.min(gainEnd, thresholds.zeroMax));
  // Portion in 15% zone
  const fifteenStart = Math.max(gainStart, thresholds.zeroMax);
  const fifteenEnd = Math.min(gainEnd, thresholds.fifteenMax);
  if (fifteenEnd > fifteenStart) tax += (fifteenEnd - fifteenStart) * 0.15;
  // Portion in 20% zone
  const twentyStart = Math.max(gainStart, thresholds.fifteenMax);
  if (gainEnd > twentyStart) tax += (gainEnd - twentyStart) * 0.20;

  return Math.max(0, tax);
}

function calcNIIT(gain: number, income: number, status: FilingStatus): number {
  const threshold = LONG_TERM_THRESHOLDS_2026[status].niitThreshold;
  const magi = income + gain;
  if (magi <= threshold) return 0;
  // NIIT applies to the lesser of Net Investment Income (gain) or amount MAGI exceeds threshold
  const applicableAmount = Math.min(gain, magi - threshold);
  return applicableAmount * 0.038;
}

export interface TaxResult {
  grossGain: number;
  netGain: number;
  federalTax: number;
  stateTax: number;
  totalTax: number;
  netProfit: number;
  effectiveRate: number;
  scenarioNotes?: string[];
}

export type AssetScenario = 'standard' | 'inheritance' | 'real_estate' | 'crypto' | 'rsus';

export function calculateTax(
  purchasePrice: number,
  salePrice: number,
  sellingFees: number,
  annualIncome: number,
  filingStatus: FilingStatus,
  isLongTerm: boolean,
  state: string,
  scenario: AssetScenario = 'standard'
): TaxResult {
  let adjustedPurchasePrice = purchasePrice;
  let scenarioNotes: string[] = [];

  // Logic for Inheritance (Step-up in basis)
  if (scenario === 'inheritance') {
    adjustedPurchasePrice = salePrice; // Simplified: Basis becomes market value
    scenarioNotes.push("Inherited assets usually receive a 'step-up in basis' to fair market value at the date of death.");
  }

  const grossGain = salePrice - adjustedPurchasePrice;
  let netGain = salePrice - adjustedPurchasePrice - sellingFees;

  // Real Estate Section 121 Exclusion (NJ/Federal)
  if (scenario === 'real_estate' && isLongTerm) {
    const exclusion = filingStatus === 'married_jointly' ? 500000 : 250000;
    if (netGain > 0) {
      const exclusionApplied = Math.min(netGain, exclusion);
      netGain -= exclusionApplied;
      scenarioNotes.push(`Primary residence exclusion applied: -$${exclusionApplied.toLocaleString()}.`);
    }
  }

  if (netGain <= 0) {
    return { grossGain, netGain: Math.max(0, netGain), federalTax: 0, stateTax: 0, totalTax: 0, netProfit: netGain, effectiveRate: 0, scenarioNotes };
  }

  const federalBase = isLongTerm
    ? calcLongTermTax(netGain, annualIncome, filingStatus)
    : calcOrdinaryTax(netGain, annualIncome, filingStatus);
    
  const niitTax = calcNIIT(netGain, annualIncome, filingStatus);
  const federalTax = federalBase + niitTax;

  const stateTax = calcStateTax(netGain, annualIncome, state);
  const totalTax = federalTax + stateTax;
  const netProfit = netGain - totalTax;
  const effectiveRate = netGain > 0 ? (totalTax / netGain) * 100 : 0;

  return { grossGain, netGain, federalTax, stateTax, totalTax, netProfit, effectiveRate, scenarioNotes };
}
