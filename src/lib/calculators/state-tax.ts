/**
 * State income tax on wages, single-filer parameters for 2026.
 *
 * Source: Tax Foundation, "State Individual Income Tax Rates and Brackets,
 * 2026" (as of January 1, 2026): rates, bracket thresholds, standard
 * deductions, and personal exemptions or credits.
 *
 * This is an ESTIMATE, not a withholding table. Deliberately not modelled:
 * local taxes (NYC, Maryland counties, Ohio and Pennsylvania cities, etc.),
 * state disability and paid-leave payroll taxes (CA, NJ, NY, WA, MA...),
 * itemized deductions, dependents, and most credits. Married filing jointly
 * doubles the thresholds, standard deduction, and exemption, which many but not
 * all states do; head of household uses the single parameters.
 */

/** [income above which the rate applies, rate]. */
type Bracket = [number, number];

export interface StateRule {
  name: string;
  kind: "none" | "flat" | "graduated";
  rate?: number;
  brackets?: Bracket[];
  stdDeduction?: number;
  /** Personal exemption, subtracted from income. */
  exemption?: number;
  /** Personal credit, subtracted from the tax. */
  credit?: number;
  /** Exemption shrinks to zero between these two income levels. */
  exemptionPhaseOut?: [number, number];
  /** Credit shrinks by `rate` of income above `start`. */
  creditPhaseOut?: { start: number; rate: number };
}

const none = (name: string): StateRule => ({ name, kind: "none" });
const flat = (name: string, rate: number, extra: Partial<StateRule> = {}): StateRule => ({ name, kind: "flat", rate, ...extra });
const grad = (name: string, brackets: Bracket[], extra: Partial<StateRule> = {}): StateRule => ({ name, kind: "graduated", brackets, ...extra });

export const STATE_TAX: Record<string, StateRule> = {
  AL: grad("Alabama", [[0, 0.02], [500, 0.04], [3000, 0.05]], { stdDeduction: 3000, exemption: 1500 }),
  AK: none("Alaska"),
  AZ: flat("Arizona", 0.025, { stdDeduction: 8350 }),
  AR: grad("Arkansas", [[0, 0.02], [4600, 0.039]], { stdDeduction: 2470, credit: 29 }),
  CA: grad("California", [[0, 0.01], [11079, 0.02], [26264, 0.04], [41452, 0.06], [57542, 0.08], [72724, 0.093], [371479, 0.103], [445771, 0.113], [742953, 0.123], [1000000, 0.133]], { stdDeduction: 5540, credit: 153 }),
  CO: flat("Colorado", 0.044, { stdDeduction: 16100 }),
  CT: grad("Connecticut", [[0, 0.02], [10000, 0.045], [50000, 0.055], [100000, 0.06], [200000, 0.065], [250000, 0.069], [500000, 0.0699]], { exemption: 15000, exemptionPhaseOut: [30000, 45000] }),
  DE: grad("Delaware", [[0, 0], [2000, 0.022], [5000, 0.039], [10000, 0.048], [20000, 0.052], [25000, 0.0555], [60000, 0.066]], { stdDeduction: 3250, credit: 110 }),
  DC: grad("District of Columbia", [[0, 0.04], [10000, 0.06], [40000, 0.065], [60000, 0.085], [250000, 0.0925], [500000, 0.0975], [1000000, 0.1075]], { stdDeduction: 16100 }),
  FL: none("Florida"),
  GA: flat("Georgia", 0.0519, { stdDeduction: 12000 }),
  HI: grad("Hawaii", [[0, 0.014], [9600, 0.032], [14400, 0.055], [19200, 0.064], [24000, 0.068], [36000, 0.072], [48000, 0.076], [125000, 0.079], [175000, 0.0825], [225000, 0.09], [275000, 0.1], [325000, 0.11]], { stdDeduction: 4400, exemption: 1144 }),
  ID: flat("Idaho", 0.053, { stdDeduction: 16100 }),
  IL: flat("Illinois", 0.0495, { exemption: 2925 }),
  IN: flat("Indiana", 0.0295, { exemption: 1000 }),
  IA: flat("Iowa", 0.038, { stdDeduction: 16100, credit: 40 }),
  KS: grad("Kansas", [[0, 0.052], [23000, 0.0558]], { stdDeduction: 3605, exemption: 9160 }),
  KY: flat("Kentucky", 0.035, { stdDeduction: 3360 }),
  LA: flat("Louisiana", 0.03, { stdDeduction: 12875 }),
  ME: grad("Maine", [[0, 0.058], [27399, 0.0675], [64849, 0.0715]], { stdDeduction: 8350, exemption: 5300 }),
  MD: grad("Maryland", [[0, 0.02], [1000, 0.03], [2000, 0.04], [3000, 0.0475], [100000, 0.05], [125000, 0.0525], [150000, 0.055], [250000, 0.0575], [500000, 0.0625], [1000000, 0.065]], { stdDeduction: 3350, exemption: 3200 }),
  MA: grad("Massachusetts", [[0, 0.05], [1083150, 0.09]], { exemption: 4400 }),
  MI: flat("Michigan", 0.0425, { exemption: 5900 }),
  MN: grad("Minnesota", [[0, 0.0535], [33310, 0.068], [109430, 0.0785], [203150, 0.0985]], { stdDeduction: 15300 }),
  MS: flat("Mississippi", 0.04, { stdDeduction: 2300, exemption: 6000 }),
  MO: grad("Missouri", [[0, 0], [1348, 0.02], [2696, 0.025], [4044, 0.03], [5392, 0.035], [6740, 0.04], [8088, 0.045], [9436, 0.047]], { stdDeduction: 16100 }),
  MT: grad("Montana", [[0, 0.047], [47500, 0.0565]], { stdDeduction: 16100 }),
  NE: grad("Nebraska", [[0, 0.0246], [4130, 0.0351], [24760, 0.0455]], { stdDeduction: 8850, credit: 176 }),
  NV: none("Nevada"),
  NH: none("New Hampshire"),
  NJ: grad("New Jersey", [[0, 0.014], [20000, 0.0175], [35000, 0.035], [40000, 0.0553], [75000, 0.0637], [500000, 0.0897], [1000000, 0.1075]], { exemption: 1000 }),
  NM: grad("New Mexico", [[0, 0.015], [5500, 0.032], [16500, 0.043], [33500, 0.047], [66500, 0.049], [210000, 0.059]], { stdDeduction: 16100 }),
  NY: grad("New York", [[0, 0.039], [8500, 0.044], [11700, 0.0515], [13900, 0.054], [80650, 0.059], [215400, 0.0685], [1077550, 0.0965], [5000000, 0.103], [25000000, 0.109]], { stdDeduction: 8000 }),
  NC: flat("North Carolina", 0.0399, { stdDeduction: 12750 }),
  ND: grad("North Dakota", [[0, 0], [48475, 0.0195], [244825, 0.025]], { stdDeduction: 16100 }),
  OH: grad("Ohio", [[0, 0], [26050, 0.0275]], { exemption: 2400 }),
  OK: grad("Oklahoma", [[0, 0], [3750, 0.025], [4900, 0.035], [7200, 0.045]], { stdDeduction: 6350, exemption: 1000 }),
  OR: grad("Oregon", [[0, 0.0475], [4550, 0.0675], [11400, 0.0875], [125000, 0.099]], { stdDeduction: 2910, credit: 256 }),
  PA: flat("Pennsylvania", 0.0307),
  RI: grad("Rhode Island", [[0, 0.0375], [82050, 0.0475], [186450, 0.0599]], { stdDeduction: 11200, exemption: 5250 }),
  SC: grad("South Carolina", [[0, 0], [3640, 0.03], [18230, 0.06]], { stdDeduction: 8350 }),
  SD: none("South Dakota"),
  TN: none("Tennessee"),
  TX: none("Texas"),
  UT: flat("Utah", 0.045, { credit: 966, creditPhaseOut: { start: 18000, rate: 0.013 } }),
  VT: grad("Vermont", [[0, 0.0335], [49400, 0.066], [119700, 0.076], [249700, 0.0875]], { stdDeduction: 7650, exemption: 5300 }),
  VA: grad("Virginia", [[0, 0.02], [3000, 0.03], [5000, 0.05], [17000, 0.0575]], { stdDeduction: 8750, exemption: 930 }),
  // Washington taxes capital gains only; wages are untaxed.
  WA: none("Washington"),
  WV: grad("West Virginia", [[0, 0.0222], [10000, 0.0296], [25000, 0.0333], [40000, 0.0444], [60000, 0.0482]], { exemption: 2000 }),
  WI: grad("Wisconsin", [[0, 0.035], [15110, 0.044], [51950, 0.053], [332720, 0.0765]], { stdDeduction: 13960, exemption: 700 }),
  WY: none("Wyoming"),
};

/** States where an HSA payroll contribution is still taxed by the state. */
export const STATES_TAXING_HSA = new Set(["CA", "NJ"]);

export const STATE_LIST: { code: string; name: string }[] = Object.entries(STATE_TAX)
  .map(([code, r]) => ({ code, name: r.name }))
  .sort((a, b) => a.name.localeCompare(b.name));

export type StateFilingStatus = "single" | "married" | "head";

export function stateIncomeTax(code: string, filing: StateFilingStatus, wages: number): number {
  const rule = STATE_TAX[code];
  if (!rule || rule.kind === "none" || wages <= 0) return 0;
  const k = filing === "married" ? 2 : 1;

  let exemption = (rule.exemption ?? 0) * k;
  if (rule.exemptionPhaseOut && exemption > 0) {
    const [start, end] = [rule.exemptionPhaseOut[0] * k, rule.exemptionPhaseOut[1] * k];
    exemption = wages <= start ? exemption : wages >= end ? 0 : exemption * (1 - (wages - start) / (end - start));
  }
  const taxable = Math.max(0, wages - (rule.stdDeduction ?? 0) * k - exemption);

  let tax = 0;
  if (rule.kind === "flat") {
    tax = taxable * (rule.rate ?? 0);
  } else {
    const brackets = rule.brackets ?? [];
    for (let i = 0; i < brackets.length; i++) {
      const lower = brackets[i][0] * k;
      const upper = i + 1 < brackets.length ? brackets[i + 1][0] * k : Infinity;
      if (taxable > lower) tax += (Math.min(taxable, upper) - lower) * brackets[i][1];
    }
  }

  let credit = (rule.credit ?? 0) * k;
  if (rule.creditPhaseOut) credit = Math.max(0, credit - Math.max(0, wages - rule.creditPhaseOut.start * k) * rule.creditPhaseOut.rate);
  return Math.max(0, tax - credit);
}
