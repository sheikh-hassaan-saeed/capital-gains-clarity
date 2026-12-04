"use client";

import { useMemo, useState } from "react";
import { overtimeAtRate } from "@/lib/calculators/overtime";
import { num, parseNumber, usd } from "@/lib/calculators/money";
import { Notice, Panel, ResultHero, StatCard, TextField } from "@/components/tools/calc-ui";

const ACCENT = "blue" as const;

export default function MinnesotaOvertimeClient() {
  const [rate, setRate] = useState("18.50");
  const [hours, setHours] = useState("44");
  const [stateOnly, setStateOnly] = useState(false);

  const threshold = stateOnly ? 48 : 40;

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
    return overtimeAtRate(parsedRate, parsedHours, threshold, 1.5);
  }, [parsedRate, parsedHours, threshold, error]);

  return (
    <div className="container mx-auto max-w-5xl px-4 py-10">
      <div className="grid lg:grid-cols-5 gap-8 items-start">
        <Panel className="lg:col-span-2">
          <TextField
            id="mn-rate"
            label="Hourly Rate"
            value={rate}
            onChange={setRate}
            accent={ACCENT}
            prefix="$"
            placeholder="18.50"
            hint="Your regular base wage before overtime"
          />

          <TextField
            id="mn-hours"
            label="Hours Worked This Week"
            value={hours}
            onChange={setHours}
            accent={ACCENT}
            suffix="hrs"
            placeholder="44"
            hint="Total hours actually worked in your 7-day workweek"
          />

          <div>
            <label className="block text-xs font-semibold text-slate-500 mb-2">Overtime Threshold</label>
            <label className="flex items-start gap-3 w-full border-2 border-slate-100 rounded-xl py-3 px-4 bg-slate-50 cursor-pointer">
              <input
                type="checkbox"
                id="mn-state-only"
                checked={stateOnly}
                onChange={(e) => setStateOnly(e.target.checked)}
                className="mt-0.5 h-4 w-4 accent-blue-600"
              />
              <span className="text-sm text-slate-600 font-semibold">
                My employer is NOT covered by the FLSA (under $500,000/year in sales) — use Minnesota&apos;s 48-hour state threshold
              </span>
            </label>
            <p className="text-[11px] text-slate-400 mt-1.5">
              {stateOnly
                ? "Using Minnesota's state-only 48-hour threshold. Overtime starts after 48 hours in the week."
                : "Using the federal 40-hour weekly rule, which covers most Minnesota employers. There is no daily overtime in Minnesota."}
            </p>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-500 mb-2">Overtime Multiplier</label>
            <div className="w-full border-2 border-slate-100 rounded-xl py-3 px-4 bg-slate-50 text-slate-600 font-semibold text-sm">
              1.5× (Time and a Half)
            </div>
            <p className="text-[11px] text-slate-400 mt-1.5">Fixed overtime premium rate for hours over {threshold}.</p>
          </div>
        </Panel>

        <div className="lg:col-span-3 space-y-5 min-w-0">
          {error && <Notice tone="error">{error}</Notice>}
          {!error && !result && <Notice tone="info">Enter your hourly wage and weekly hours to calculate Minnesota overtime pay.</Notice>}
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
