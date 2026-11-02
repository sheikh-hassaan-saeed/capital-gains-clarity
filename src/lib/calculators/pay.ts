import { supplementalPayout, SupplementalResult } from "./payroll";

// ---------------------------------------------------------------------------
// Time and a half
// ---------------------------------------------------------------------------

export interface TimeAndAHalfResult {
  overtimeRate: number;
  regularPay: number;
  overtimePay: number;
  totalPay: number;
}

/** `regularHours` are paid at the base rate, `overtimeHours` at base x multiplier. */
export function timeAndAHalf(rate: number, overtimeHours: number, regularHours = 0, multiplier = 1.5): TimeAndAHalfResult {
  const overtimeRate = rate * multiplier;
  const regularPay = rate * regularHours;
  const overtimePay = overtimeRate * overtimeHours;
  return { overtimeRate, regularPay, overtimePay, totalPay: regularPay + overtimePay };
}

// ---------------------------------------------------------------------------
// Holiday pay (premium pay for hours worked on a holiday)
// ---------------------------------------------------------------------------

export interface HolidayPayResult {
  holidayRate: number;
  holidayPay: number;
  otherPay: number;
  weekTotal: number;
  /** What the same hours would pay with no holiday premium. */
  weekTotalAtRegularRate: number;
  premiumEarned: number;
}

export function holidayPay(rate: number, holidayHours: number, multiplier: number, otherHours: number): HolidayPayResult {
  const holidayRate = rate * multiplier;
  const holidayPayAmount = holidayRate * holidayHours;
  const otherPay = rate * otherHours;
  const weekTotalAtRegularRate = rate * (holidayHours + otherHours);
  return {
    holidayRate,
    holidayPay: holidayPayAmount,
    otherPay,
    weekTotal: holidayPayAmount + otherPay,
    weekTotalAtRegularRate,
    premiumEarned: holidayPayAmount - rate * holidayHours,
  };
}

// ---------------------------------------------------------------------------
// Shift differential
// ---------------------------------------------------------------------------

export type DifferentialType = "flat" | "percent";

export interface ShiftDifferentialResult {
  /** Extra dollars per hour on differential hours. */
  differentialPerHour: number;
  differentialRate: number;
  differentialPay: number;
  basePay: number;
  totalPay: number;
  /** Total pay spread over every hour worked. */
  blendedRate: number;
}

export function shiftDifferential(baseRate: number, type: DifferentialType, amount: number, differentialHours: number, totalHours: number): ShiftDifferentialResult {
  const differentialPerHour = type === "flat" ? amount : baseRate * (amount / 100);
  const differentialPay = differentialPerHour * differentialHours;
  const basePay = baseRate * totalHours;
  const totalPay = basePay + differentialPay;
  return {
    differentialPerHour,
    differentialRate: baseRate + differentialPerHour,
    differentialPay,
    basePay,
    totalPay,
    blendedRate: totalHours > 0 ? totalPay / totalHours : 0,
  };
}

// ---------------------------------------------------------------------------
// PTO payout
// ---------------------------------------------------------------------------

/**
 * States where earned, unused vacation or PTO must be paid out at separation
 * regardless of the employer's policy. Most other states leave it to the
 * employer's written policy or contract, and a few add conditions.
 */
export const PTO_PAYOUT_REQUIRED = new Set(["CA", "CO", "IL", "MT"]);

export interface PtoPayoutResult extends SupplementalResult {
  hourlyRate: number;
  hours: number;
}

export function ptoPayout(hourlyRate: number, accruedHours: number): PtoPayoutResult {
  const gross = hourlyRate * accruedHours;
  return { hourlyRate, hours: accruedHours, ...supplementalPayout(gross) };
}
