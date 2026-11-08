"use client";

import { useMemo, useState } from "react";
import { overtimeAtRate } from "@/lib/calculators/overtime";
import { num, parseNumber, round2, usd } from "@/lib/calculators/money";
import { Notice, Panel, ResultHero, SelectField, StatCard, TextField } from "@/components/tools/calc-ui";

const ACCENT = "indigo" as const;

const REGIONS = [
  { value: "downstate", label: "New York City, Long Island, & Westchester ($17.00 min)", minWage: 17.0 },
  { value: "upstate", label: "Remainder of New York State ($16.00 min)", minWage: 16.0 },
];

export default function NewYorkOvertimeClient() {
  const [region, setRegion] = useState("downstate");
  const [rate, setRate] = useState("20.00");
  const [hours, setHours] = useState("45");
  const [spreadDays, setSpreadDays] = useState("0");

  const selectedRegion = REGIONS.find((r) => r.value === region) ?? REGIONS[0];
  const parsedRate = parseNumber(rate);
  const parsedHours = parseNumber(hours);
  const parsedSpreadDays = parseNumber(spreadDays);

  const error = useMemo(() => {
    if (parsedRate !== null && (Number.isNaN(parsedRate) || parsedRate < 0)) return "Enter a valid hourly rate.";
    if (parsedHours !== null && (Number.isNaN(parsedHours) || parsedHours < 0)) return "Enter valid hours worked this week.";
    if (parsedHours !== null && parsedHours > 168) return "A workweek cannot exceed 168 hours.";
    if (parsedSpreadDays !== null && (Number.isNaN(parsedSpreadDays) || parsedSpreadDays < 0 || parsedSpreadDays > 7)) {
      return "Spread-of-hours days must be between 0 and 7.";
    }
    return null;
  }, [parsedRate, parsedHours, parsedSpreadDays]);

  const belowMinWage = parsedRate !== null && parsedRate > 0 && parsedRate < selectedRegion.minWage;

  const result = useMemo(() => {
    if (error || parsedRate === null || parsedHours === null) return null;
    const baseOt = overtimeAtRate(parsedRate, parsedHours, 40, 1.5);
    const validSpreadDays = Math.max(0, Math.min(7, Math.floor(parsedSpreadDays ?? 0)));
    const spreadPay = round2(validSpreadDays * selectedRegion.minWage);
    const totalPay = round2(baseOt.totalPay + spreadPay);

    return {
      ...baseOt,
      spreadDays: validSpreadDays,
      spreadPay,
      totalPay,
    };
  }, [parsedRate, parsedHours, parsedSpreadDays, selectedRegion.minWage, error]);

  return (
    <div className="container mx-auto max-w-5xl px-4 py-10">
      <div className="grid lg:grid-cols-5 gap-8 items-start">
        <Panel className="lg:col-span-2">
          <SelectField
            id="ny-region"
            label="New York Region"
            value={region}
            onChange={setRegion}
            accent={ACCENT}
            options={REGIONS}
            hint="Determines legal minimum wage and spread-of-hours hourly rate"
          />

          <TextField
            id="ny-rate"
            label="Hourly Rate"
            value={rate}
            onChange={setRate}
            accent={ACCENT}
            prefix="$"
            placeholder="20.00"
            hint={`Minimum wage: ${usd(selectedRegion.minWage)}/hr`}
          />

          <TextField
            id="ny-hours"
            label="Hours Worked This Week"
            value={hours}
            onChange={setHours}
            accent={ACCENT}
            suffix="hrs"
            placeholder="45"
            hint="Overtime begins after 40 hours in a workweek"
          />

          <TextField
            id="ny-spread"
            label="Workdays Spanning >10 Hours (Optional)"
            value={spreadDays}
            onChange={setSpreadDays}
            accent={ACCENT}
            suffix="days"
            placeholder="0"
            hint={`Adds 1 hr at ${usd(selectedRegion.minWage)} basic minimum wage per qualifying day`}
          />

          <div>
            <label className="block text-xs font-semibold text-slate-500 mb-2">Overtime Threshold & Multiplier</label>
            <div className="w-full border-2 border-slate-100 rounded-xl py-2.5 px-4 bg-slate-50 text-slate-600 font-semibold text-xs">
              40 hrs / week · 1.5× time and a half · No daily overtime
            </div>
          </div>
        </Panel>

        <div className="lg:col-span-3 space-y-5 min-w-0">
          {error && <Notice tone="error">{error}</Notice>}
          {belowMinWage && (
            <Notice tone="warn" title="Below State Minimum Wage">
              The entered rate of {usd(parsedRate ?? 0)} is below the 2026 legal minimum wage of {usd(selectedRegion.minWage)} for {selectedRegion.label.split("(")[0].trim()}.
            </Notice>
          )}
          {!error && !result && <Notice tone="info">Enter your hourly wage and weekly hours to calculate New York overtime pay.</Notice>}
          {result && (
            <>
              <ResultHero
                label="Total Gross Pay"
                value={usd(result.totalPay)}
                accent={ACCENT}
                sub={`${num(result.regularHours + result.overtimeHours)} total hours · ${num(result.regularHours)} regular + ${num(result.overtimeHours)} overtime hours${result.spreadDays > 0 ? ` + ${result.spreadDays} spread day(s)` : ""}`}
              />

              <div className="grid grid-cols-3 gap-3">
                <StatCard label={`Regular (${num(result.regularHours)}h)`} value={usd(result.regularPay)} />
                <StatCard label={`Overtime (${num(result.overtimeHours)}h)`} value={usd(result.overtimePay)} />
                <StatCard label="Overtime Rate" value={`${usd(result.overtimeRate)}/h`} />
              </div>

              <Panel>
                <h3 className="text-base font-bold text-slate-900 mb-2">Pay Breakdown</h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm border-collapse">
                    <thead>
                      <tr className="border-b border-slate-200 text-slate-800 font-bold bg-slate-50 text-left">
                        <th className="p-3">Category</th>
                        <th className="p-3">Hours / Days</th>
                        <th className="p-3">Rate</th>
                        <th className="p-3 text-right">Total Pay</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      <tr>
                        <td className="p-3 font-semibold text-slate-700">Regular Pay</td>
                        <td className="p-3 font-mono">{num(result.regularHours)} hrs</td>
                        <td className="p-3 font-mono">{usd(parsedRate ?? 0)}/hr</td>
                        <td className="p-3 font-mono text-right font-semibold text-slate-800">{usd(result.regularPay)}</td>
                      </tr>
                      <tr>
                        <td className="p-3 font-semibold text-indigo-600">Overtime Pay (1.5×)</td>
                        <td className="p-3 font-mono text-indigo-600">{num(result.overtimeHours)} hrs</td>
                        <td className="p-3 font-mono text-indigo-600">{usd(result.overtimeRate)}/hr</td>
                        <td className="p-3 font-mono text-right font-semibold text-indigo-600">{usd(result.overtimePay)}</td>
                      </tr>
                      {result.spreadDays > 0 && (
                        <tr>
                          <td className="p-3 font-semibold text-amber-700">Spread of Hours Pay</td>
                          <td className="p-3 font-mono text-amber-700">{result.spreadDays} day(s)</td>
                          <td className="p-3 font-mono text-amber-700">{usd(selectedRegion.minWage)}/day</td>
                          <td className="p-3 font-mono text-right font-semibold text-amber-700">{usd(result.spreadPay)}</td>
                        </tr>
                      )}
                      <tr className="bg-slate-50/70 font-bold">
                        <td className="p-3 text-slate-900">Total Gross Pay</td>
                        <td className="p-3 font-mono">{num(result.regularHours + result.overtimeHours)} hrs</td>
                        <td className="p-3 text-slate-400">—</td>
                        <td className="p-3 font-mono text-right text-slate-900">{usd(result.totalPay)}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </Panel>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
