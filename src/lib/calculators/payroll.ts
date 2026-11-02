import { stateIncomeTax, STATES_TAXING_HSA, StateFilingStatus } from "./state-tax";

/**
 * 2026 federal payroll parameters.
 * - Brackets and standard deductions: IRS Revenue Procedure 2025-32.
 * - Social Security wage base ($184,500): Social Security Administration.
 * - 401(k) elective deferral limit ($24,500) and HSA family limit ($8,750): IRS.
 */
export const TAX_YEAR = 2026;
export const SOCIAL_SECURITY_RATE = 0.062;
export const SOCIAL_SECURITY_WAGE_BASE = 184500;
export const MEDICARE_RATE = 0.0145;
export const ADDITIONAL_MEDICARE_RATE = 0.009;
/** Employers start withholding the additional Medicare tax on wages above this, regardless of filing status. */
export const ADDITIONAL_MEDICARE_THRESHOLD = 200000;
export const LIMIT_401K = 24500;
export const LIMIT_HSA_FAMILY = 8750;

export type FilingStatus = StateFilingStatus;

/** [taxable income above which the rate applies, rate]. */
type Bracket = [number, number];

export const FEDERAL_BRACKETS: Record<FilingStatus, Bracket[]> = {
  single: [[0, 0.1], [12400, 0.12], [50400, 0.22], [105700, 0.24], [201775, 0.32], [256225, 0.35], [640600, 0.37]],
  married: [[0, 0.1], [24800, 0.12], [100800, 0.22], [211400, 0.24], [403550, 0.32], [512450, 0.35], [768700, 0.37]],
  head: [[0, 0.1], [17700, 0.12], [67450, 0.22], [105700, 0.24], [201750, 0.32], [256200, 0.35], [640600, 0.37]],
};

export const STANDARD_DEDUCTION: Record<FilingStatus, number> = { single: 16100, married: 32200, head: 24150 };

export const FILING_LABELS: Record<FilingStatus, string> = { single: "Single", married: "Married filing jointly", head: "Head of household" };

export type PayFrequency = "weekly" | "biweekly" | "semimonthly" | "monthly";
export const PERIODS_PER_YEAR: Record<PayFrequency, number> = { weekly: 52, biweekly: 26, semimonthly: 24, monthly: 12 };
export const FREQUENCY_LABELS: Record<PayFrequency, string> = { weekly: "Weekly", biweekly: "Every two weeks", semimonthly: "Twice a month", monthly: "Monthly" };

export function federalIncomeTax(taxableIncome: number, filing: FilingStatus): number {
  const brackets = FEDERAL_BRACKETS[filing];
  let tax = 0;
  for (let i = 0; i < brackets.length; i++) {
    const lower = brackets[i][0];
    const upper = i + 1 < brackets.length ? brackets[i + 1][0] : Infinity;
    if (taxableIncome > lower) tax += (Math.min(taxableIncome, upper) - lower) * brackets[i][1];
  }
  return tax;
}

export function marginalFederalRate(taxableIncome: number, filing: FilingStatus): number {
  const brackets = FEDERAL_BRACKETS[filing];
  let rate = brackets[0][1];
  for (const [lower, r] of brackets) if (taxableIncome > lower) rate = r;
  return rate;
}

export interface PaycheckInput {
  payType: "salary" | "hourly";
  /** Annual salary, or hourly rate. */
  amount: number;
  hoursPerWeek: number;
  frequency: PayFrequency;
  filingStatus: FilingStatus;
  state: string;
  /** Traditional 401(k) contribution as a percent of gross pay. */
  k401Percent: number;
  /** HSA contribution through payroll, per paycheck. */
  hsaPerPaycheck: number;
  /** Other after-tax deductions, per paycheck. */
  postTaxPerPaycheck: number;
}

export interface Breakdown {
  gross: number;
  k401: number;
  hsa: number;
  federal: number;
  socialSecurity: number;
  medicare: number;
  state: number;
  postTax: number;
  net: number;
}

export interface PaycheckResult {
  annual: Breakdown;
  perPaycheck: Breakdown;
  monthly: Breakdown;
  periods: number;
  /** All income and payroll taxes as a share of gross pay. */
  effectiveTaxRate: number;
  marginalFederalRate: number;
  federalTaxableIncome: number;
  /** Notes about inputs that were capped at the legal limit. */
  notes: string[];
}

const scale = (b: Breakdown, f: number): Breakdown => ({
  gross: b.gross * f,
  k401: b.k401 * f,
  hsa: b.hsa * f,
  federal: b.federal * f,
  socialSecurity: b.socialSecurity * f,
  medicare: b.medicare * f,
  state: b.state * f,
  postTax: b.postTax * f,
  net: b.net * f,
});

export function calculatePaycheck(input: PaycheckInput): PaycheckResult {
  const periods = PERIODS_PER_YEAR[input.frequency];
  const notes: string[] = [];

  const grossAnnual = input.payType === "salary" ? input.amount : input.amount * input.hoursPerWeek * 52;

  let k401 = grossAnnual * (Math.max(0, input.k401Percent) / 100);
  if (k401 > LIMIT_401K) {
    k401 = LIMIT_401K;
    notes.push(`401(k) contributions are capped at the 2026 limit of $${LIMIT_401K.toLocaleString("en-US")}.`);
  }
  let hsa = Math.max(0, input.hsaPerPaycheck) * periods;
  if (hsa > LIMIT_HSA_FAMILY) {
    hsa = LIMIT_HSA_FAMILY;
    notes.push(`HSA contributions are capped at the 2026 family limit of $${LIMIT_HSA_FAMILY.toLocaleString("en-US")}.`);
  }
  const postTax = Math.max(0, input.postTaxPerPaycheck) * periods;

  // Traditional 401(k) reduces income tax wages but not Social Security or Medicare wages.
  // An HSA through payroll reduces income tax wages and FICA wages.
  const federalTaxableIncome = Math.max(0, grossAnnual - k401 - hsa - STANDARD_DEDUCTION[input.filingStatus]);
  const federal = federalIncomeTax(federalTaxableIncome, input.filingStatus);

  const ficaWages = Math.max(0, grossAnnual - hsa);
  const socialSecurity = Math.min(ficaWages, SOCIAL_SECURITY_WAGE_BASE) * SOCIAL_SECURITY_RATE;
  const medicare = ficaWages * MEDICARE_RATE + Math.max(0, ficaWages - ADDITIONAL_MEDICARE_THRESHOLD) * ADDITIONAL_MEDICARE_RATE;

  const stateWages = Math.max(0, grossAnnual - k401 - (STATES_TAXING_HSA.has(input.state) ? 0 : hsa));
  const state = stateIncomeTax(input.state, input.filingStatus, stateWages);

  const annual: Breakdown = {
    gross: grossAnnual,
    k401,
    hsa,
    federal,
    socialSecurity,
    medicare,
    state,
    postTax,
    net: grossAnnual - k401 - hsa - federal - socialSecurity - medicare - state - postTax,
  };

  const taxes = federal + socialSecurity + medicare + state;
  return {
    annual,
    perPaycheck: scale(annual, 1 / periods),
    monthly: scale(annual, 1 / 12),
    periods,
    effectiveTaxRate: grossAnnual > 0 ? taxes / grossAnnual : 0,
    marginalFederalRate: marginalFederalRate(federalTaxableIncome, input.filingStatus),
    federalTaxableIncome,
    notes,
  };
}

// ---------------------------------------------------------------------------
// Supplemental wages (bonus, PTO payout): the flat 22% federal withholding method
// ---------------------------------------------------------------------------

export const SUPPLEMENTAL_RATE = 0.22;

export interface SupplementalResult {
  gross: number;
  federalWithholding: number;
  socialSecurity: number;
  medicare: number;
  net: number;
}

/** Federal withholding on a one-time payment using the 22% flat method, plus FICA. State tax is not included. */
export function supplementalPayout(gross: number): SupplementalResult {
  const federalWithholding = gross * SUPPLEMENTAL_RATE;
  const socialSecurity = gross * SOCIAL_SECURITY_RATE;
  const medicare = gross * MEDICARE_RATE;
  return { gross, federalWithholding, socialSecurity, medicare, net: gross - federalWithholding - socialSecurity - medicare };
}
