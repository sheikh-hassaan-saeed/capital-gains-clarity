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
