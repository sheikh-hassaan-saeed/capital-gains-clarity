"use client";

import { useMemo, useState } from "react";
import { ptoAccrual } from "@/lib/calculators/overtime";
import { num, parseNumber } from "@/lib/calculators/money";
import { Notice, Panel, ResultHero, SelectField, StatCard, TextField } from "@/components/tools/calc-ui";

const ACCENT = "emerald" as const;

const FREQUENCY_OPTIONS = [
  { value: "52", label: "Weekly (52 pay periods / year)" },
  { value: "26", label: "Biweekly (26 pay periods / year)" },
  { value: "24", label: "Semimonthly (24 pay periods / year)" },
  { value: "12", label: "Monthly (12 pay periods / year)" },
];

export default function PtoAccrualClient() {
  const [annualHours, setAnnualHours] = useState("120");
  const [payPeriods, setPayPeriods] = useState("26");
  const [periodsElapsed, setPeriodsElapsed] = useState("10");
  const [hoursUsed, setHoursUsed] = useState("16");
  const [carryover, setCarryover] = useState("0");

  const parsedAnnualHours = parseNumber(annualHours);
  const parsedPayPeriods = parseNumber(payPeriods);
  const parsedPeriodsElapsed = parseNumber(periodsElapsed);
  const parsedHoursUsed = parseNumber(hoursUsed);
  const parsedCarryover = parseNumber(carryover);

  const error = useMemo(() => {
    if (parsedAnnualHours !== null && (Number.isNaN(parsedAnnualHours) || parsedAnnualHours <= 0)) {
      return "Enter a valid annual PTO allotment in hours.";
    }
    if (parsedPayPeriods !== null && (Number.isNaN(parsedPayPeriods) || parsedPayPeriods <= 0)) {
      return "Select a valid pay frequency.";
    }
    if (parsedPeriodsElapsed !== null && (Number.isNaN(parsedPeriodsElapsed) || parsedPeriodsElapsed < 0 || (parsedPayPeriods && parsedPeriodsElapsed > parsedPayPeriods))) {
      return `Pay periods elapsed must be between 0 and ${parsedPayPeriods ?? 52}.`;
    }
    if (parsedHoursUsed !== null && (Number.isNaN(parsedHoursUsed) || parsedHoursUsed < 0)) {
      return "PTO hours used must be zero or more.";
    }
    if (parsedCarryover !== null && (Number.isNaN(parsedCarryover) || parsedCarryover < 0)) {
      return "Carryover hours must be zero or more.";
    }
    return null;
  }, [parsedAnnualHours, parsedPayPeriods, parsedPeriodsElapsed, parsedHoursUsed, parsedCarryover]);

  const result = useMemo(() => {
    if (
      error ||
      parsedAnnualHours === null ||
      parsedPayPeriods === null ||
      parsedPeriodsElapsed === null ||
      parsedHoursUsed === null
    ) {
      return null;
    }
    return ptoAccrual(
      parsedAnnualHours,
      parsedPayPeriods,
      parsedPeriodsElapsed,
      parsedHoursUsed,
      parsedCarryover ?? 0
    );
  }, [parsedAnnualHours, parsedPayPeriods, parsedPeriodsElapsed, parsedHoursUsed, parsedCarryover, error]);

  return (
    <div className="container mx-auto max-w-5xl px-4 py-10">
      <div className="grid lg:grid-cols-5 gap-8 items-start">
        <Panel className="lg:col-span-2">
          <TextField
            id="pto-annual"
            label="Annual PTO Allotment"
            value={annualHours}
            onChange={setAnnualHours}
            accent={ACCENT}
            suffix="hrs/yr"
            placeholder="120"
            hint="Total PTO or vacation granted per year (e.g., 120 hrs = 3 weeks)"
          />

          <SelectField
            id="pto-frequency"
            label="Pay Frequency"
            value={payPeriods}
            onChange={setPayPeriods}
            accent={ACCENT}
            options={FREQUENCY_OPTIONS}
            hint="How often your employer distributes paychecks"
          />

          <TextField
            id="pto-elapsed"
            label="Pay Periods Elapsed This Year"
            value={periodsElapsed}
            onChange={setPeriodsElapsed}
            accent={ACCENT}
            suffix="periods"
            placeholder="10"
            hint="Number of pay periods completed so far in current year"
          />

          <TextField
            id="pto-used"
            label="PTO Hours Used To Date"
            value={hoursUsed}
            onChange={setHoursUsed}
            accent={ACCENT}
            suffix="hrs"
            placeholder="16"
            hint="Total paid time off hours taken this year"
          />

          <TextField
            id="pto-carryover"
            label="Carryover Hours From Last Year (Optional)"
            value={carryover}
            onChange={setCarryover}
            accent={ACCENT}
            suffix="hrs"
            placeholder="0"
            hint="Unused hours rolled over from the prior plan year"
          />
        </Panel>

        <div className="lg:col-span-3 space-y-5 min-w-0">
          {error && <Notice tone="error">{error}</Notice>}
          {!error && !result && <Notice tone="info">Enter your annual allotment and pay periods to calculate your accrued PTO balance.</Notice>}
          {result && (
            <>
              <ResultHero
                label="Current PTO Balance Remaining"
                value={`${num(result.balance)} hrs`}
                accent={ACCENT}
                sub={`${num(result.accrued)} hours accrued to date · ${num(parsedHoursUsed ?? 0)} hours used`}
              />

              <div className="grid grid-cols-3 gap-3">
                <StatCard label="Earned Per Paycheck" value={`${num(result.perPeriod)} hrs`} />
                <StatCard label="Total Accrued to Date" value={`${num(result.accrued)} hrs`} />
                <StatCard label="Hours Used" value={`${num(parsedHoursUsed ?? 0)} hrs`} />
              </div>

              <Panel>
                <h3 className="text-base font-bold text-slate-900 mb-3">Accrual Schedule &amp; Balance Summary</h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm border-collapse">
                    <thead>
                      <tr className="border-b border-slate-200 text-slate-800 font-bold bg-slate-50 text-left">
                        <th className="p-3">Component</th>
                        <th className="p-3">Formula / Detail</th>
                        <th className="p-3 text-right">Hours</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      <tr>
                        <td className="p-3 font-medium text-slate-800">Annual Total Allotment</td>
                        <td className="p-3 text-slate-500">{parsedPayPeriods ?? 26} pay periods per calendar year</td>
                        <td className="p-3 text-slate-900 text-right">{num(parsedAnnualHours ?? 0)} hrs</td>
                      </tr>
                      <tr>
                        <td className="p-3 font-semibold text-slate-800">Earned Per Pay Period</td>
                        <td className="p-3 text-slate-500">
                          {num(parsedAnnualHours ?? 0)} hrs ÷ {parsedPayPeriods ?? 26} periods
                        </td>
                        <td className="p-3 font-semibold text-emerald-700 text-right">{num(result.perPeriod)} hrs</td>
                      </tr>
                      <tr>
                        <td className="p-3 text-slate-700">Prior Year Carryover Balance</td>
                        <td className="p-3 text-slate-500">Rolled over unused balance</td>
                        <td className="p-3 text-slate-700 text-right">+{num(parsedCarryover ?? 0)} hrs</td>
                      </tr>
                      <tr>
                        <td className="p-3 text-slate-700">Accrued Across {parsedPeriodsElapsed ?? 10} Periods</td>
                        <td className="p-3 text-slate-500">
                          ({num(parsedAnnualHours ?? 0)} ÷ {parsedPayPeriods ?? 26}) × {parsedPeriodsElapsed ?? 10} periods
                        </td>
                        <td className="p-3 text-slate-900 text-right">{num(result.accrued - (parsedCarryover ?? 0))} hrs</td>
                      </tr>
                      <tr>
                        <td className="p-3 text-slate-700">PTO Hours Taken / Deducted</td>
                        <td className="p-3 text-slate-500">Time off utilized to date</td>
                        <td className="p-3 text-rose-600 font-medium text-right">-{num(parsedHoursUsed ?? 0)} hrs</td>
                      </tr>
                      <tr className="bg-emerald-50/60 font-bold">
                        <td className="p-3 text-emerald-950">Net Available PTO Balance</td>
                        <td className="p-3 text-emerald-800 font-normal text-xs">Total accrued minus hours taken</td>
                        <td className="p-3 text-emerald-950 text-right">{num(result.balance)} hrs</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="mt-4 p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-600 space-y-1">
                  <p className="font-semibold text-slate-800">Front-Loaded Policies Note:</p>
                  <p>
                    If your employer front-loads your entire vacation bank on January 1st rather than accruing per paycheck,
                    your available balance is your annual allotment ({num(parsedAnnualHours ?? 0)} hrs) + carryover minus hours used ={" "}
                    <strong>{num((parsedAnnualHours ?? 0) + (parsedCarryover ?? 0) - (parsedHoursUsed ?? 0))} hrs</strong>.
                  </p>
                </div>
              </Panel>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
