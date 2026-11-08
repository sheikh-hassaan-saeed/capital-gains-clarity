"use client";

import { useMemo, useState } from "react";
import { nurse12HourOvertime } from "@/lib/calculators/overtime";
import { num, parseNumber, usd } from "@/lib/calculators/money";
import { Notice, Panel, ResultHero, SelectField, StatCard, TextField } from "@/components/tools/calc-ui";

const ACCENT = "sky" as const;

const SHIFT_OPTIONS = [
  { value: "1", label: "1 shift (12 hours)" },
  { value: "2", label: "2 shifts (24 hours)" },
  { value: "3", label: "3 shifts (36 hours — standard full-time)" },
  { value: "4", label: "4 shifts (48 hours — 8 hrs overtime)" },
  { value: "5", label: "5 shifts (60 hours — 20 hrs overtime)" },
  { value: "6", label: "6 shifts (72 hours — 32 hrs overtime)" },
  { value: "7", label: "7 shifts (84 hours — 44 hrs overtime)" },
];

export default function NurseOvertimeClient() {
  const [rate, setRate] = useState("38.00");
  const [shifts, setShifts] = useState("3");
  const [extraHours, setExtraHours] = useState("0");

  const parsedRate = parseNumber(rate);
  const parsedShifts = parseNumber(shifts);
  const parsedExtra = parseNumber(extraHours);

  const error = useMemo(() => {
    if (parsedRate !== null && (Number.isNaN(parsedRate) || parsedRate < 0)) return "Enter a valid hourly rate.";
    if (parsedShifts !== null && (Number.isNaN(parsedShifts) || parsedShifts < 1 || parsedShifts > 7)) {
      return "Number of 12-hour shifts must be between 1 and 7.";
    }
    if (parsedExtra !== null && (Number.isNaN(parsedExtra) || parsedExtra < 0)) return "Enter valid extra hours.";
    if (parsedShifts !== null && parsedExtra !== null && parsedShifts * 12 + parsedExtra > 168) {
      return "Total weekly hours cannot exceed 168 hours.";
    }
    return null;
  }, [parsedRate, parsedShifts, parsedExtra]);

  const result = useMemo(() => {
    if (error || parsedRate === null || parsedShifts === null || parsedExtra === null) return null;
    return nurse12HourOvertime(parsedShifts, parsedExtra, parsedRate);
  }, [parsedRate, parsedShifts, parsedExtra, error]);

  return (
    <div className="container mx-auto max-w-5xl px-4 py-10">
      <div className="grid lg:grid-cols-5 gap-8 items-start">
        <Panel className="lg:col-span-2">
          <TextField
            id="nurse-rate"
            label="Hourly Base Rate"
            value={rate}
            onChange={setRate}
            accent={ACCENT}
            prefix="$"
            placeholder="38.00"
            hint="Your regular hourly pay before overtime"
          />

          <SelectField
            id="nurse-shifts"
            label="Number of 12-Hour Shifts This Week"
            value={shifts}
            onChange={setShifts}
            accent={ACCENT}
            options={SHIFT_OPTIONS}
            hint="Most full-time hospital positions are 3x12 (36 hours)"
          />

          <TextField
            id="nurse-extra"
            label="Extra Hours Worked (Optional)"
            value={extraHours}
            onChange={setExtraHours}
            accent={ACCENT}
            suffix="hrs"
            placeholder="0"
            hint="Extra shift time, stay-late reporting, charting, or training"
          />

          <div>
            <label className="block text-xs font-semibold text-slate-500 mb-1">State &amp; Hospital Rules Note</label>
            <p className="text-xs text-slate-500 leading-relaxed">
              This calculator models the standard federal 40-hour weekly rule. If your hospital uses the 14-day 8-and-80 rule, or you work in California (daily overtime after 8h / double time after 12h) or Colorado (daily overtime after 12h), use those calculators instead.
            </p>
          </div>
        </Panel>

        <div className="lg:col-span-3 space-y-5 min-w-0">
          {error && <Notice tone="error">{error}</Notice>}
          {!error && !result && <Notice tone="info">Enter your nursing rate and shifts to calculate 12-hour shift overtime pay.</Notice>}
          {result && (
            <>
              <ResultHero
                label="Total Weekly Gross Pay"
                value={usd(result.totalPay)}
                accent={ACCENT}
                sub={`${num(result.totalHours)} total hours worked · ${num(result.regularHours)} regular + ${num(result.overtimeHours)} overtime hours`}
              />

              <div className="grid grid-cols-3 gap-3">
                <StatCard label={`Regular (${num(result.regularHours)}h)`} value={usd(result.regularPay)} />
                <StatCard label={`Overtime (${num(result.overtimeHours)}h)`} value={usd(result.overtimePay)} />
                <StatCard label="Overtime Rate" value={`${usd(result.overtimeRate)}/h`} />
              </div>

              {result.overtimeHours === 0 && (
                <div className="p-4 rounded-2xl bg-sky-50/70 border border-sky-100 text-xs text-sky-800 leading-relaxed font-medium">
                  ℹ️ <strong>Standard 3x12 Week:</strong> At {num(result.totalHours)} total hours, you are under the federal 40-hour overtime threshold. Picking up 1 additional 12-hour shift (4x12) adds 4 regular hours and 8 overtime hours.
                </div>
              )}

              <Panel>
                <h3 className="text-base font-bold text-slate-900 mb-2">Weekly Earnings Breakdown</h3>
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
                        <td className="p-3 font-semibold text-slate-700">Straight-Time Pay</td>
                        <td className="p-3 font-mono">{num(result.regularHours)} hrs</td>
                        <td className="p-3 font-mono">{usd(parsedRate ?? 0)}/hr</td>
                        <td className="p-3 font-mono text-right font-semibold text-slate-800">{usd(result.regularPay)}</td>
                      </tr>
                      <tr>
                        <td className="p-3 font-semibold text-sky-600">Overtime Pay (1.5× after 40h)</td>
                        <td className="p-3 font-mono text-sky-600">{num(result.overtimeHours)} hrs</td>
                        <td className="p-3 font-mono text-sky-600">{usd(result.overtimeRate)}/hr</td>
                        <td className="p-3 font-mono text-right font-semibold text-sky-600">{usd(result.overtimePay)}</td>
                      </tr>
                      <tr className="bg-slate-50/70 font-bold">
                        <td className="p-3 text-slate-900">Total Gross Pay</td>
                        <td className="p-3 font-mono">{num(result.totalHours)} hrs</td>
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
