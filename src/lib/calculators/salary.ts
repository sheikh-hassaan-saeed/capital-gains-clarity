export interface SalaryBreakdown {
  annual: number;
  hourly: number;
  /** Pay for a day, assuming a five-day work week. */
  daily: number;
  weekly: number;
  biweekly: number;
  semimonthly: number;
  monthly: number;
  overtimeRate: number;
  doubleTimeRate: number;
}

/**
 * Hourly pay is annual salary spread over the hours actually worked
 * (hours per week x paid weeks per year). Pay-period amounts divide the annual
 * salary by the number of pay periods, which is how a salaried paycheck is cut.
 */
export function salaryToHourly(annual: number, hoursPerWeek: number, weeksPerYear: number): SalaryBreakdown {
  const hourly = annual / (hoursPerWeek * weeksPerYear);
  return {
    annual,
    hourly,
    daily: hourly * (hoursPerWeek / 5),
    weekly: annual / 52,
    biweekly: annual / 26,
    semimonthly: annual / 24,
    monthly: annual / 12,
    overtimeRate: hourly * 1.5,
    doubleTimeRate: hourly * 2,
  };
}

export function hourlyToSalary(hourly: number, hoursPerWeek: number, weeksPerYear: number): number {
  return hourly * hoursPerWeek * weeksPerYear;
}
