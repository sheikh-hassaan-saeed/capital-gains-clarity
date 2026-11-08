"use client";

import { useMemo, useState } from "react";
import { noTaxOnOvertime } from "@/lib/calculators/overtime";
import { num, parseNumber, usd } from "@/lib/calculators/money";
import { Notice, Panel, ResultHero, SelectField, StatCard, TextField, ToggleGroup } from "@/components/tools/calc-ui";

const ACCENT = "indigo" as const;

const BRACKET_OPTIONS = [
  { value: "10", label: "10% Tax Bracket" },
  { value: "12", label: "12% Tax Bracket" },
  { value: "22", label: "22% Tax Bracket" },
  { value: "24", label: "24% Tax Bracket" },
];

export default function NoTaxOnOvertimeClient() {
  const [rate, setRate] = useState("20.00");
  const [otHours, setOtHours] = useState("10");
  const [weeks, setWeeks] = useState("52");
  const [filingStatus, setFilingStatus] = useState<"single" | "married">("single");
  const [magi, setMagi] = useState("80000");
  const [bracketRate, setBracketRate] = useState("22");

  const parsedRate = parseNumber(rate);
  const parsedOtHours = parseNumber(otHours);
  const parsedWeeks = parseNumber(weeks);
  const parsedMagi = parseNumber(magi);
  const parsedBracket = parseNumber(bracketRate);

  const error = useMemo(() => {
    if (parsedRate !== null && (Number.isNaN(parsedRate) || parsedRate < 0)) return "Enter a valid hourly rate.";
    if (parsedOtHours !== null && (Number.isNaN(parsedOtHours) || parsedOtHours < 0 || parsedOtHours > 128)) {
      return "Overtime hours per week must be between 0 and 128.";
    }
    if (parsedWeeks !== null && (Number.isNaN(parsedWeeks) || parsedWeeks < 0 || parsedWeeks > 52)) {
      return "Weeks worked per year must be between 0 and 52.";
    }
    if (parsedMagi !== null && (Number.isNaN(parsedMagi) || parsedMagi < 0)) {
      return "Enter a valid Modified AGI.";
    }
    return null;
  }, [parsedRate, parsedOtHours, parsedWeeks, parsedMagi]);

  const result = useMemo(() => {
    if (
      error ||
      parsedRate === null ||
      parsedOtHours === null ||
      parsedWeeks === null ||
      parsedMagi === null ||
      parsedBracket === null
    ) {
      return null;
    }
    return noTaxOnOvertime(parsedRate, parsedOtHours, parsedWeeks, filingStatus, parsedMagi, parsedBracket);
  }, [parsedRate, parsedOtHours, parsedWeeks, filingStatus, parsedMagi, parsedBracket, error]);

  return (
    <div className="container mx-auto max-w-5xl px-4 py-10">
      <div className="grid lg:grid-cols-5 gap-8 items-start">
        <Panel className="lg:col-span-2">
          <TextField
            id="notax-rate"
            label="Base Hourly Rate"
            value={rate}
            onChange={setRate}
            accent={ACCENT}
            prefix="$"
            placeholder="20.00"
            hint="Your standard hourly wage before 1.5× overtime"
          />

          <TextField
            id="notax-hours"
            label="Overtime Hours Per Week"
            value={otHours}
            onChange={setOtHours}
            accent={ACCENT}
            suffix="hrs/wk"
            placeholder="10"
            hint="Average weekly hours worked above 40"
          />

          <TextField
            id="notax-weeks"
            label="Weeks Worked With Overtime"
            value={weeks}
            onChange={setWeeks}
            accent={ACCENT}
            suffix="wks/yr"
            placeholder="52"
            hint="Number of weeks per year you work overtime (max 52)"
          />

          <ToggleGroup
            label="Filing Status"
            value={filingStatus}
            onChange={(val) => setFilingStatus(val as "single" | "married")}
            accent={ACCENT}
            options={[
              { value: "single", label: "Single ($12,500 Cap)" },
              { value: "married", label: "Married Joint ($25,000 Cap)" },
            ]}
          />

          <TextField
            id="notax-magi"
            label="Modified AGI (MAGI)"
            value={magi}
            onChange={setMagi}
            accent={ACCENT}
            prefix="$"
            placeholder="80000"
            hint="Phase-out begins at $150k single / $300k joint"
          />

          <SelectField
            id="notax-bracket"
            label="Marginal Federal Income Tax Bracket"
            value={bracketRate}
            onChange={setBracketRate}
            accent={ACCENT}
            options={BRACKET_OPTIONS}
            hint="Used to estimate federal income tax saved"
          />
        </Panel>

        <div className="lg:col-span-3 space-y-5 min-w-0">
          {error && <Notice tone="error">{error}</Notice>}
          {!error && !result && <Notice tone="info">Enter your hourly rate and overtime hours to calculate tax savings.</Notice>}
          {result && (
            <>
              <ResultHero
                label="Estimated Federal Income Tax Saved"
                value={usd(result.taxSaved)}
                accent={ACCENT}
                sub={`${usd(result.cappedDeduction)} qualified deduction · Based on ${bracketRate}% federal tax bracket`}
              />

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <StatCard label="Total Overtime Pay" value={usd(result.totalOvertimePay)} />
                <StatCard label="Annual Premium (0.5×)" value={usd(result.annualPremium)} />
                <StatCard label="Statutory Cap" value={usd(result.effectiveCap)} />
                <StatCard label="Allowed Deduction" value={usd(result.cappedDeduction)} />
              </div>

              <Panel>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-base font-bold text-slate-900">Overtime Compensation Breakdown</h3>
                  <span className="text-xs text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded-full font-semibold">
                    IRC Section 225
                  </span>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm border-collapse">
                    <thead>
                      <tr className="border-b border-slate-200 text-slate-800 font-bold bg-slate-50 text-left">
                        <th className="p-3">Component</th>
                        <th className="p-3">Calculation</th>
                        <th className="p-3 text-right">Amount</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      <tr>
                        <td className="p-3 font-semibold text-slate-800">Total Overtime Wages</td>
                        <td className="p-3 text-slate-500">
                          {num((parsedOtHours ?? 0) * (parsedWeeks ?? 0))} hrs @ {usd((parsedRate ?? 0) * 1.5)}/hr (1.5× rate)
                        </td>
                        <td className="p-3 font-semibold text-slate-900 text-right">{usd(result.totalOvertimePay)}</td>
                      </tr>
                      <tr>
                        <td className="p-3 text-slate-700">Base Wage Portion (1.0×)</td>
                        <td className="p-3 text-slate-500">Subject to regular income tax</td>
                        <td className="p-3 text-slate-700 text-right">{usd(result.totalOvertimePay - result.annualPremium)}</td>
                      </tr>
                      <tr className="bg-indigo-50/40">
                        <td className="p-3 font-semibold text-indigo-950">Overtime Premium Portion (0.5×)</td>
                        <td className="p-3 text-indigo-800 font-normal text-xs">{usd(result.premiumPerHour)}/hr × {num((parsedOtHours ?? 0) * (parsedWeeks ?? 0))} hrs</td>
                        <td className="p-3 font-bold text-indigo-950 text-right">{usd(result.annualPremium)}</td>
                      </tr>
                      {result.phaseOutReduction > 0 && (
                        <tr>
                          <td className="p-3 text-rose-700 font-medium">Phase-Out Reduction (MAGI Excess)</td>
                          <td className="p-3 text-slate-500">$100 reduction per $1,000 above threshold</td>
                          <td className="p-3 text-rose-600 font-medium text-right">-{usd(result.phaseOutReduction)}</td>
                        </tr>
                      )}
                      <tr className="bg-slate-50 font-bold">
                        <td className="p-3 text-slate-900">Final Above-the-Line Deduction</td>
                        <td className="p-3 text-slate-500 font-normal text-xs">Capped at {usd(result.cap)} ({filingStatus})</td>
                        <td className="p-3 text-indigo-700 text-right">{usd(result.cappedDeduction)}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="mt-4 p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 space-y-1.5">
                  <p className="font-semibold">Critical Tax Rules (2025–2028):</p>
                  <ul className="list-disc pl-4 space-y-1">
                    <li>
                      <strong>FICA taxes still apply:</strong> Social Security (6.2%) and Medicare (1.45%) taxes must still be paid on all overtime earnings, including the premium portion.
                    </li>
                    <li>
                      <strong>State income taxes:</strong> Most states do not conform to federal IRC Section 225 and will continue to tax 100% of your overtime earnings.
                    </li>
                    <li>
                      <strong>Reporting:</strong> For the 2026 tax year, qualifying overtime compensation is reported by employers on Form W-2 in Box 12 using code TT.
                    </li>
                  </ul>
                </div>
              </Panel>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
