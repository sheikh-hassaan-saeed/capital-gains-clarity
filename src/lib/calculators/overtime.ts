import { round2 } from "./money";

// ---------------------------------------------------------------------------
// Federal (FLSA) overtime at a single rate
// ---------------------------------------------------------------------------

export interface OvertimeResult {
  regularHours: number;
  overtimeHours: number;
  overtimeRate: number;
  regularPay: number;
  overtimePay: number;
  totalPay: number;
}

/** Overtime over a weekly threshold (40 under the FLSA) at a multiplier of the regular rate. */
export function overtimeAtRate(rate: number, totalHours: number, threshold = 40, multiplier = 1.5): OvertimeResult {
  const regularHours = Math.min(totalHours, threshold);
  const overtimeHours = Math.max(0, totalHours - threshold);
  const overtimeRate = rate * multiplier;
  const regularPay = regularHours * rate;
  const overtimePay = overtimeHours * overtimeRate;
  return { regularHours, overtimeHours, overtimeRate, regularPay, overtimePay, totalPay: regularPay + overtimePay };
}

// ---------------------------------------------------------------------------
// Weighted ("blended rate") overtime: FLSA regular rate across several jobs
// ---------------------------------------------------------------------------

export interface JobEntry {
  hours: number;
  rate: number;
}

export interface WeightedOvertimeResult {
  totalHours: number;
  overtimeHours: number;
  straightTimePay: number;
  regularRate: number;
  premiumRate: number;
  premiumPay: number;
  totalPay: number;
}

/**
 * The FLSA regular rate is total straight-time earnings divided by total hours.
 * Straight time for every hour is already paid, so overtime hours earn only the
 * extra half-time premium. Intermediate values are rounded to the cent, as
 * payroll systems commonly do, so a result matches a printed pay stub.
 */
export function weightedOvertime(jobs: JobEntry[], bonus = 0, threshold = 40): WeightedOvertimeResult {
  const totalHours = jobs.reduce((s, j) => s + j.hours, 0);
  const straightTimePay = round2(jobs.reduce((s, j) => s + j.hours * j.rate, 0) + bonus);
  const regularRate = totalHours > 0 ? round2(straightTimePay / totalHours) : 0;
  const overtimeHours = Math.max(0, totalHours - threshold);
  const premiumRate = round2(regularRate * 0.5);
  const premiumPay = round2(premiumRate * overtimeHours);
  return { totalHours, overtimeHours, straightTimePay, regularRate, premiumRate, premiumPay, totalPay: round2(straightTimePay + premiumPay) };
}

// ---------------------------------------------------------------------------
// California overtime (Labor Code section 510)
// ---------------------------------------------------------------------------

export interface CaliforniaDay {
  hours: number;
  regular: number;
  overtime: number;
  doubleTime: number;
  /** Hours that became overtime only because the week passed 40 regular hours. */
  weeklyOvertime: number;
}

export interface CaliforniaResult {
  days: CaliforniaDay[];
  totalHours: number;
  regularHours: number;
  overtimeHours: number;
  doubleTimeHours: number;
  regularPay: number;
  overtimePay: number;
  doubleTimePay: number;
  totalPay: number;
  seventhDayRuleApplied: boolean;
  seventhDayExempt: boolean;
}

/**
 * Daily overtime and double time plus the seventh-consecutive-day rule, then
 * weekly overtime on regular hours past 40.
 *
 * - Over 8 hours in a day: 1.5x. Over 12 hours in a day: 2x.
 * - Seventh consecutive day of the workweek: first 8 hours at 1.5x, beyond 8 at 2x.
 *   Not applied when the week totals 30 hours or fewer and no day exceeds 6
 *   (Labor Code 554).
 * - Over 40 regular hours in the week: 1.5x. Hours already paid as daily
 *   overtime or double time don't count toward the 40 again.
 *
 * `hoursByDay` is Monday through Sunday of one workweek. Alternative workweek
 * schedules (such as 4x10) and union or exempt employees are out of scope.
 */
export function californiaOvertime(hoursByDay: number[], rate: number): CaliforniaResult {
  const hours = Array.from({ length: 7 }, (_, i) => Math.max(0, Math.min(24, hoursByDay[i] || 0)));
  const totalHours = hours.reduce((s, h) => s + h, 0);
  const workedAllSeven = hours.every((h) => h > 0);
  const seventhDayExempt = totalHours <= 30 && hours.every((h) => h <= 6);
  const seventhDayRuleApplied = workedAllSeven && !seventhDayExempt;

  let cumulativeRegular = 0;
  const days: CaliforniaDay[] = hours.map((h, i) => {
    let regular: number, overtime: number, doubleTime: number;
    if (seventhDayRuleApplied && i === 6) {
      regular = 0;
      overtime = Math.min(h, 8);
      doubleTime = Math.max(0, h - 8);
    } else {
      regular = Math.min(h, 8);
      overtime = Math.max(0, Math.min(h, 12) - 8);
      doubleTime = Math.max(0, h - 12);
    }
    const room = Math.max(0, 40 - cumulativeRegular);
    const weeklyOvertime = Math.max(0, regular - room);
    regular -= weeklyOvertime;
    overtime += weeklyOvertime;
    cumulativeRegular += regular;
    return { hours: h, regular, overtime, doubleTime, weeklyOvertime };
  });

  const regularHours = days.reduce((s, d) => s + d.regular, 0);
  const overtimeHours = days.reduce((s, d) => s + d.overtime, 0);
  const doubleTimeHours = days.reduce((s, d) => s + d.doubleTime, 0);
  const regularPay = regularHours * rate;
  const overtimePay = overtimeHours * rate * 1.5;
  const doubleTimePay = doubleTimeHours * rate * 2;
  return {
    days,
    totalHours,
    regularHours,
    overtimeHours,
    doubleTimeHours,
    regularPay,
    overtimePay,
    doubleTimePay,
    totalPay: regularPay + overtimePay + doubleTimePay,
    seventhDayRuleApplied,
    seventhDayExempt,
  };
}

// ---------------------------------------------------------------------------
// Colorado overtime (COMPS Order #40, 7 CCR 1103-1)
// ---------------------------------------------------------------------------

export interface ColoradoResult {
  dailyOvertimeHours: number;
  weeklyOvertimeHours: number;
  totalHours: number;
  regularHours: number;
  overtimeHours: number;
  regularPay: number;
  overtimePay: number;
  totalPay: number;
  controllingRule: "daily" | "weekly" | "both" | "none";
}

export function coloradoOvertime(hoursByDay: number[], rate: number): ColoradoResult {
  const hours = Array.from({ length: 7 }, (_, i) => Math.max(0, Math.min(24, hoursByDay[i] || 0)));
  const totalHours = hours.reduce((s, h) => s + h, 0);

  // Non-pyramiding method:
  // Count daily overtime for each day (hours over 12 in a workday)
  const dailyOvertimeHours = hours.reduce((s, h) => s + Math.max(0, h - 12), 0);
  // Remaining regular hours per day that can count toward the weekly 40 threshold
  const regularHoursPerDay = hours.map((h) => Math.min(h, 12));
  const totalRegularCappedAt12 = regularHoursPerDay.reduce((s, h) => s + h, 0);
  // Weekly overtime is regular hours over 40 (excluding hours already counted as daily OT)
  const weeklyOvertimeHours = Math.max(0, totalRegularCappedAt12 - 40);

  const overtimeHours = dailyOvertimeHours + weeklyOvertimeHours;
  const regularHours = totalHours - overtimeHours;

  const overtimeRate = round2(rate * 1.5);
  const regularPay = round2(regularHours * rate);
  const overtimePay = round2(overtimeHours * overtimeRate);
  const totalPay = round2(regularPay + overtimePay);

  let controllingRule: "daily" | "weekly" | "both" | "none" = "none";
  if (dailyOvertimeHours > 0 && weeklyOvertimeHours > 0) controllingRule = "both";
  else if (dailyOvertimeHours > 0) controllingRule = "daily";
  else if (weeklyOvertimeHours > 0) controllingRule = "weekly";

  return {
    dailyOvertimeHours,
    weeklyOvertimeHours,
    totalHours,
    regularHours,
    overtimeHours,
    regularPay,
    overtimePay,
    totalPay,
    controllingRule,
  };
}

// ---------------------------------------------------------------------------
// Daily + weekly overtime (no stacking): Alaska, Nevada, Oregon manufacturing
// ---------------------------------------------------------------------------

export interface DailyPlusWeeklyResult {
  dailyOvertimeHours: number;
  weeklyOvertimeHours: number;
  totalHours: number;
  regularHours: number;
  overtimeHours: number;
  overtimeRate: number;
  regularPay: number;
  overtimePay: number;
  totalPay: number;
}

/**
 * 1.5x over `dailyThreshold` hours in a day AND over 40 regular hours in the
 * week, with no double-counting: hours already paid as daily overtime do not
 * count toward the weekly 40 again. Used by Alaska (8 hrs/day, AS 23.10.060),
 * Nevada for workers under $18/hr (8 hrs/day, NRS 608.018), and Oregon
 * manufacturing / canneries (10 hrs/day, ORS 653.265).
 */
export function dailyPlusWeeklyOvertime(hoursByDay: number[], rate: number, dailyThreshold = 8): DailyPlusWeeklyResult {
  const hours = Array.from({ length: 7 }, (_, i) => Math.max(0, Math.min(24, hoursByDay[i] || 0)));
  const totalHours = hours.reduce((s, h) => s + h, 0);

  const dailyOvertimeHours = hours.reduce((s, h) => s + Math.max(0, h - dailyThreshold), 0);
  const straightTimeHours = hours.map((h) => Math.min(h, dailyThreshold));
  const totalStraightTime = straightTimeHours.reduce((s, h) => s + h, 0);
  const weeklyOvertimeHours = Math.max(0, totalStraightTime - 40);

  const overtimeHours = dailyOvertimeHours + weeklyOvertimeHours;
  const regularHours = totalHours - overtimeHours;
  const overtimeRate = round2(rate * 1.5);
  const regularPay = round2(regularHours * rate);
  const overtimePay = round2(overtimeHours * overtimeRate);
  return {
    dailyOvertimeHours,
    weeklyOvertimeHours,
    totalHours,
    regularHours,
    overtimeHours,
    overtimeRate,
    regularPay,
    overtimePay,
    totalPay: round2(regularPay + overtimePay),
  };
}

// ---------------------------------------------------------------------------
// Kentucky overtime (KRS 337.050 seventh day + KRS 337.285 weekly 40)
// ---------------------------------------------------------------------------

export interface KentuckyResult {
  totalHours: number;
  regularHours: number;
  overtimeHours: number;
  weeklyOvertimeHours: number;
  seventhDayOvertimeHours: number;
  overtimeRate: number;
  regularPay: number;
  overtimePay: number;
  totalPay: number;
  seventhDayRuleApplied: boolean;
}

/**
 * 1.5x for hours over 40 in the week (KRS 337.285) and 1.5x for ALL hours on
 * the seventh consecutive day (KRS 337.050). The seventh-day rule applies
 * only when the week totals more than 40 hours, and seventh-day overtime is
 * credited against weekly overtime — an hour earns the premium once, so the
 * overtime total is the greater of the two counts, never their sum.
 * Verified: 7x8 at $20/hr = 16 OT hrs = $1,280; 7x6 at $7.25/hr = 6 OT hrs
 * = $326.25.
 */
export function kentuckyOvertime(hoursByDay: number[], rate: number): KentuckyResult {
  const hours = Array.from({ length: 7 }, (_, i) => Math.max(0, Math.min(24, hoursByDay[i] || 0)));
  const totalHours = hours.reduce((s, h) => s + h, 0);
  const workedAllSeven = hours.every((h) => h > 0);
  const seventhDayRuleApplied = workedAllSeven && totalHours > 40;

  const weeklyOvertimeHours = Math.max(0, totalHours - 40);
  const seventhDayOvertimeHours = seventhDayRuleApplied ? hours[6] : 0;
  const overtimeHours = Math.max(weeklyOvertimeHours, seventhDayOvertimeHours);
  const regularHours = totalHours - overtimeHours;
  // No rounding of the overtime rate here, matching overtimeAtRate: $7.25 x 1.5
  // is $10.875/hr, so 6 seventh-day OT hours pay $65.25 (not $65.28).
  const overtimeRate = rate * 1.5;
  const regularPay = regularHours * rate;
  const overtimePay = overtimeHours * overtimeRate;
  return {
    totalHours,
    regularHours,
    overtimeHours,
    weeklyOvertimeHours,
    seventhDayOvertimeHours,
    overtimeRate,
    regularPay,
    overtimePay,
    totalPay: regularPay + overtimePay,
    seventhDayRuleApplied,
  };
}

// ---------------------------------------------------------------------------
// Night shift differential for nurses
// ---------------------------------------------------------------------------

export interface NightShiftDifferentialResult {
  differentialPerHour: number;
  differentialPay: number;
  basePay: number;
  totalPay: number;
  blendedRate: number;
}

export function nightShiftDifferential(
  baseRate: number,
  diffType: "flat" | "percent",
  diffAmount: number,
  diffHours: number,
  totalHours: number
): NightShiftDifferentialResult {
  const differentialPerHour = diffType === "flat" ? diffAmount : round2((baseRate * diffAmount) / 100);
  const differentialPay = round2(differentialPerHour * diffHours);
  const basePay = round2(baseRate * totalHours);
  const totalPay = round2(basePay + differentialPay);
  const blendedRate = totalHours > 0 ? round2(totalPay / totalHours) : baseRate;
  return {
    differentialPerHour,
    differentialPay,
    basePay,
    totalPay,
    blendedRate,
  };
}

// ---------------------------------------------------------------------------
// Healthcare 8-and-80 overtime (FLSA Section 207(j))
// ---------------------------------------------------------------------------

export interface Healthcare8And80Result {
  dailyOvertimeHours: number;
  periodOvertimeHours: number;
  totalOvertimeHours: number;
  regularHours: number;
  totalHours: number;
  overtimeRate: number;
  regularPay: number;
  overtimePay: number;
  totalPay: number;
}

export function healthcare8And80Overtime(hoursByDay: number[], rate: number): Healthcare8And80Result {
  const hours = Array.from({ length: 14 }, (_, i) => Math.max(0, Math.min(24, hoursByDay[i] || 0)));
  const totalHours = hours.reduce((s, h) => s + h, 0);

  // Daily overtime: hours over 8 in each day
  const dailyOvertimeHours = hours.reduce((s, h) => s + Math.max(0, h - 8), 0);
  // Straight-time regular hours capped at 8 per day that count toward the 80 threshold
  const straightTimeHours = hours.map((h) => Math.min(h, 8));
  const totalStraightTime = straightTimeHours.reduce((s, h) => s + h, 0);
  // Period overtime: straight-time hours over 80 in the 14-day period
  const periodOvertimeHours = Math.max(0, totalStraightTime - 80);

  const totalOvertimeHours = dailyOvertimeHours + periodOvertimeHours;
  const regularHours = totalHours - totalOvertimeHours;

  const overtimeRate = round2(rate * 1.5);
  const regularPay = round2(regularHours * rate);
  const overtimePay = round2(totalOvertimeHours * overtimeRate);
  const totalPay = round2(regularPay + overtimePay);

  return {
    dailyOvertimeHours,
    periodOvertimeHours,
    totalOvertimeHours,
    regularHours,
    totalHours,
    overtimeRate,
    regularPay,
    overtimePay,
    totalPay,
  };
}

// ---------------------------------------------------------------------------
// Nurse overtime (12-hour shifts)
// ---------------------------------------------------------------------------

export interface NurseOvertimeResult {
  totalHours: number;
  regularHours: number;
  overtimeHours: number;
  overtimeRate: number;
  regularPay: number;
  overtimePay: number;
  totalPay: number;
}

export function nurse12HourOvertime(shifts: number, extraHours: number, rate: number): NurseOvertimeResult {
  const totalHours = shifts * 12 + extraHours;
  const overtimeHours = Math.max(0, totalHours - 40);
  const regularHours = totalHours - overtimeHours;
  const overtimeRate = round2(rate * 1.5);
  const regularPay = round2(regularHours * rate);
  const overtimePay = round2(overtimeHours * overtimeRate);
  const totalPay = round2(regularPay + overtimePay);

  return {
    totalHours,
    regularHours,
    overtimeHours,
    overtimeRate,
    regularPay,
    overtimePay,
    totalPay,
  };
}

// ---------------------------------------------------------------------------
// California final paycheck waiting time penalty (Labor Code 203)
// ---------------------------------------------------------------------------

export interface CaliforniaFinalPaycheckResult {
  dailyRate: number;
  daysLate: number;
  penaltyDays: number;
  waitingTimePenalty: number;
  maxPenalty: number;
  unpaidWages: number;
  totalOwed: number;
}

export function californiaFinalPaycheck(
  payType: "hourly" | "salary",
  rateOrSalary: number,
  hoursPerDay: number,
  daysLate: number,
  unpaidWages: number
): CaliforniaFinalPaycheckResult {
  const dailyRate = payType === "hourly" ? round2(rateOrSalary * hoursPerDay) : round2(rateOrSalary / 260);
  const cleanDaysLate = Math.max(0, Math.floor(daysLate));
  const penaltyDays = Math.min(30, cleanDaysLate);
  const waitingTimePenalty = round2(dailyRate * penaltyDays);
  const maxPenalty = round2(dailyRate * 30);
  const totalOwed = round2(unpaidWages + waitingTimePenalty);

  return {
    dailyRate,
    daysLate: cleanDaysLate,
    penaltyDays,
    waitingTimePenalty,
    maxPenalty,
    unpaidWages,
    totalOwed,
  };
}

// ---------------------------------------------------------------------------
// Illinois PTO payout (820 ILCS 115)
// ---------------------------------------------------------------------------

export interface IllinoisPtoResult {
  grossPayout: number;
  federalWithholding: number;
  socialSecurity: number;
  medicare: number;
  netBeforeStateTax: number;
}

export function illinoisPtoPayout(hourlyRate: number, unusedHours: number): IllinoisPtoResult {
  const grossPayout = round2(hourlyRate * unusedHours);
  const federalWithholding = round2(grossPayout * 0.22);
  const socialSecurity = round2(grossPayout * 0.062);
  const medicare = round2(grossPayout * 0.0145);
  const netBeforeStateTax = round2(grossPayout - federalWithholding - socialSecurity - medicare);

  return {
    grossPayout,
    federalWithholding,
    socialSecurity,
    medicare,
    netBeforeStateTax,
  };
}

// ---------------------------------------------------------------------------
// No tax on overtime deduction (2025-2028 OBBBA / IRC 225)
// ---------------------------------------------------------------------------

export interface NoTaxOnOvertimeResult {
  premiumPerHour: number;
  annualPremium: number;
  cap: number;
  phaseOutReduction: number;
  effectiveCap: number;
  cappedDeduction: number;
  taxSaved: number;
  totalOvertimePay: number;
}

export function noTaxOnOvertime(
  rate: number,
  otHoursPerWeek: number,
  weeks: number,
  filingStatus: "single" | "married",
  magi: number,
  bracketRate: number
): NoTaxOnOvertimeResult {
  const premiumPerHour = round2(rate * 0.5);
  const annualPremium = round2(premiumPerHour * otHoursPerWeek * weeks);
  const cap = filingStatus === "single" ? 12500 : 25000;
  const threshold = filingStatus === "single" ? 150000 : 300000;
  const excess = Math.max(0, magi - threshold);
  const phaseOutReduction = Math.floor(excess / 1000) * 100;
  const effectiveCap = Math.max(0, cap - phaseOutReduction);
  const cappedDeduction = Math.min(annualPremium, effectiveCap);
  const taxSaved = round2(cappedDeduction * (bracketRate / 100));
  const totalOvertimePay = round2(rate * 1.5 * otHoursPerWeek * weeks);

  return {
    premiumPerHour,
    annualPremium,
    cap,
    phaseOutReduction,
    effectiveCap,
    cappedDeduction,
    taxSaved,
    totalOvertimePay,
  };
}

// ---------------------------------------------------------------------------
// PTO accrual calculator
// ---------------------------------------------------------------------------

export interface PtoAccrualResult {
  perPeriod: number;
  accrued: number;
  balance: number;
}

export function ptoAccrual(
  annualHours: number,
  payPeriodsPerYear: number,
  periodsElapsed: number,
  hoursUsed: number,
  carryover = 0
): PtoAccrualResult {
  const perPeriod = round2(annualHours / payPeriodsPerYear);
  const accrued = round2((annualHours / payPeriodsPerYear) * periodsElapsed) + carryover;
  const balance = round2(accrued - hoursUsed);

  return {
    perPeriod,
    accrued,
    balance,
  };
}
