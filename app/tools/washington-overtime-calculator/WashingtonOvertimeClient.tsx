"use client";

import { useMemo, useState } from "react";
import { overtimeAtRate } from "@/lib/calculators/overtime";
import { num, parseNumber, usd } from "@/lib/calculators/money";
import { Notice, Panel, ResultHero, StatCard, TextField } from "@/components/tools/calc-ui";

const ACCENT = "blue" as const;

export default function WashingtonOvertimeClient() {
  const [rate, setRate] = useState("17.13");
  const [hours, setHours] = useState("45");

  const parsedRate = parseNumber(rate);
  const parsedHours = parseNumber(hours);

  const error = useMemo(() => {
    if (parsedRate !== null && (Number.isNaN(parsedRate) || parsedRate < 0)) return "Enter a valid hourly rate.";
    if (parsedHours !== null && (Number.isNaN(parsedHours) || parsedHours < 0)) return "Enter valid hours worked this week.";
    if (parsedHours !== null && parsedHours > 168) return "A workweek cannot exceed 168 hours.";
    return null;
  }, [parsedRate, parsedHours]);

  const result = useMemo(() => {
    if (error || parsedRate === null || parsedHours === null) return null;
    return overtimeAtRate(parsedRate, parsedHours, 40, 1.5);
  }, [parsedRate, parsedHours, error]);

  return (
    <div className="container mx-auto max-w-5xl px-4 py-10">
      <div className="grid lg:grid-cols-5 gap-8 items-start">
        <Panel className="lg:col-span-2">
          <TextField
            id="wa-rate"
            label="Hourly Rate"
            value={rate}
            onChange={setRate}
            accent={ACCENT}
            prefix="$"
            placeholder="17.13"
            hint="Your regular base wage before overtime"
          />

          <TextField
            id="wa-hours"
            label="Hours Worked This Week"
            value={hours}
            onChange={setHours}
            accent={ACCENT}
            suffix="hrs"
            placeholder="45"
            hint="Total hours worked in your 7-day workweek"
          />

          <div>
            <label className="block text-xs font-semibold text-slate-500 mb-2">Overtime Threshold</label>
            <div className="w-full border-2 border-slate-100 rounded-xl py-3 px-4 bg-slate-50 text-slate-600 font-semibold text-sm">
              40 hours / week (Fixed)
            </div>
            <p className="text-[11px] text-slate-400 mt-1.5">Washington uses the 40-hour weekly rule. There is no general daily overtime in Washington.</p>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-500 mb-2">Overtime Multiplier</label>
            <div className="w-full border-2 border-slate-100 rounded-xl py-3 px-4 bg-slate-50 text-slate-600 font-semibold text-sm">
              1.5× (Time and a Half)
            </div>
            <p className="text-[11px] text-slate-400 mt-1.5">Fixed overtime premium rate for hours over 40.</p>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-500 mb-2">Exempt Salary Threshold (WA, 2026)</label>
            <div className="w-full border-2 border-slate-100 rounded-xl py-3 px-4 bg-slate-50 text-slate-600 font-semibold text-sm">
              $1,541.70 / week
            </div>
            <p className="text-[11px] text-slate-400 mt-1.5">Washington&apos;s own threshold for all employers — do not use the federal $684 figure.</p>
          </div>
        </Panel>

        <div className="lg:col-span-3 space-y-5 min-w-0">
          {error && <Notice tone="error">{error}</Notice>}
          {!error && !result && <Notice tone="info">Enter your hourly wage and weekly hours to calculate Washington overtime pay.</Notice>}
          {result && (
            <>
              <ResultHero
                label="Total Gross Pay"
                value={usd(result.totalPay)}
                accent={ACCENT}
                sub={`${num(result.regularHours + result.overtimeHours)} total hours · ${num(result.regularHours)} regular + ${num(result.overtimeHours)} overtime hours`}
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
                        <th className="p-3">Hours</th>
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
                        <td className="p-3 font-semibold text-blue-600">Overtime Pay (1.5×)</td>
                        <td className="p-3 font-mono text-blue-600">{num(result.overtimeHours)} hrs</td>
                        <td className="p-3 font-mono text-blue-600">{usd(result.overtimeRate)}/hr</td>
                        <td className="p-3 font-mono text-right font-semibold text-blue-600">{usd(result.overtimePay)}</td>
                      </tr>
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
