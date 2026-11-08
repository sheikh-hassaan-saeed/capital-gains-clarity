"use client";

import { useMemo, useState } from "react";
import { coloradoOvertime } from "@/lib/calculators/overtime";
import { num, parseNumber, usd } from "@/lib/calculators/money";
import { Notice, Panel, ResultHero, StatCard, TextField } from "@/components/tools/calc-ui";

const ACCENT = "sky" as const;
const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

const PRESETS: { label: string; hours: string[] }[] = [
  { label: "3 × 14 (42 hrs)", hours: ["14", "14", "14", "0", "0", "0", "0"] },
  { label: "2 × 16 (32 hrs)", hours: ["16", "16", "0", "0", "0", "0", "0"] },
  { label: "5 × 9 (45 hrs)", hours: ["9", "9", "9", "9", "9", "0", "0"] },
  { label: "5 × 8 (40 hrs)", hours: ["8", "8", "8", "8", "8", "0", "0"] },
];

export default function ColoradoOvertimeClient() {
  const [rate, setRate] = useState("25.00");
  const [hours, setHours] = useState<string[]>(["14", "14", "14", "0", "0", "0", "0"]);

  const setDay = (i: number, v: string) => setHours((prev) => prev.map((h, idx) => (idx === i ? v : h)));

  const parsedRate = parseNumber(rate);
  const parsedHours = hours.map((h) => parseNumber(h));

  const error = useMemo(() => {
    if (parsedRate !== null && (Number.isNaN(parsedRate) || parsedRate < 0)) return "Enter a valid hourly rate.";
    for (const h of parsedHours) {
      if (h === null) continue;
      if (Number.isNaN(h) || h < 0) return "Hours must be a number of zero or more.";
      if (h > 24) return "A day cannot exceed 24 hours.";
    }
    return null;
  }, [parsedRate, parsedHours]);

  const result = useMemo(() => {
    if (error || parsedRate === null || parsedRate === 0) return null;
    return coloradoOvertime(
      parsedHours.map((h) => h ?? 0),
      parsedRate
    );
  }, [parsedRate, parsedHours, error]);

  const controllingRuleText = useMemo(() => {
    if (!result) return "";
    if (result.controllingRule === "both") {
      return "Both daily (>12h) and weekly (>40h) overtime rules contributed without pyramiding.";
    }
    if (result.controllingRule === "daily") {
      return "The 12-hour daily overtime rule controlled this week (no weekly overtime over 40).";
    }
    if (result.controllingRule === "weekly") {
      return "The 40-hour weekly rule controlled this week (no shift exceeded 12 hours).";
    }
    return "All hours were regular straight-time hours (no daily or weekly overtime triggered).";
  }, [result]);

  return (
    <div className="container mx-auto max-w-5xl px-4 py-10">
      <div className="grid lg:grid-cols-5 gap-8 items-start">
        <Panel className="lg:col-span-2">
          <TextField
            id="co-rate"
            label="Hourly rate"
            value={rate}
            onChange={setRate}
            accent={ACCENT}
            prefix="$"
            placeholder="25.00"
            hint="Colorado 2026 statewide minimum wage is $15.16/hr (Denver $19.29/hr)"
          />

          <div>
            <p className="text-xs font-semibold text-slate-500 mb-2">Hours worked each day</p>
            <div className="grid grid-cols-2 gap-3">
              {DAYS.map((d, i) => (
                <TextField key={d} id={`co-day-${i}`} label={d} value={hours[i]} onChange={(v) => setDay(i, v)} accent={ACCENT} suffix="hrs" />
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold text-slate-500 mb-2">Common Schedules</p>
            <div className="flex flex-wrap gap-2">
              {PRESETS.map((p) => (
                <button
                  key={p.label}
                  type="button"
                  onClick={() => setHours(p.hours)}
                  className="px-3 py-1.5 rounded-lg text-xs font-bold bg-slate-50 text-slate-600 hover:bg-sky-50 hover:text-sky-600 transition-colors"
                >
                  {p.label}
                </button>
              ))}
              <button
                type="button"
                onClick={() => setHours(["0", "0", "0", "0", "0", "0", "0"])}
                className="px-3 py-1.5 rounded-lg text-xs font-bold bg-slate-50 text-slate-400 hover:bg-slate-100 transition-colors"
              >
                Clear
              </button>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-500 mb-1">COMPS Order #40 Rules</label>
            <p className="text-xs text-slate-500 leading-relaxed">
              1.5× after 12 hrs/day or 40 hrs/week. No double time. This calculator models the 12-hour daily and 40-hour weekly rules. It does not model the 12-consecutive-hours rule, which needs clock-in times.
            </p>
          </div>
        </Panel>

        <div className="lg:col-span-3 space-y-5 min-w-0">
          {error && <Notice tone="error">{error}</Notice>}
          {!error && !result && <Notice tone="info">Enter your hourly rate and daily hours to calculate Colorado overtime pay.</Notice>}
          {result && (
            <>
              <ResultHero
                label="Total Gross Pay"
                value={usd(result.totalPay)}
                accent={ACCENT}
                sub={`${num(result.totalHours)} total hours · ${num(result.regularHours)} regular + ${num(result.overtimeHours)} overtime hours`}
              />

              <div className="grid grid-cols-3 gap-3">
                <StatCard label={`Regular (${num(result.regularHours)}h)`} value={usd(result.regularPay)} />
                <StatCard label={`Daily OT (${num(result.dailyOvertimeHours)}h)`} value={`${num(result.dailyOvertimeHours)}h`} />
                <StatCard label={`Weekly OT (${num(result.weeklyOvertimeHours)}h)`} value={`${num(result.weeklyOvertimeHours)}h`} />
              </div>

              <div className="p-4 rounded-2xl bg-sky-50/70 border border-sky-100 text-xs text-sky-800 leading-relaxed font-medium">
                💡 <strong>Governing Rule:</strong> {controllingRuleText}
              </div>

              <Panel>
                <h3 className="text-base font-bold text-slate-900 mb-2">Daily &amp; Weekly Hours Breakdown</h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm border-collapse">
                    <thead>
                      <tr className="border-b border-slate-200 text-slate-800 font-bold bg-slate-50 text-left">
                        <th className="p-3">Day</th>
                        <th className="p-3">Hours</th>
                        <th className="p-3">Daily Reg (&le;12h)</th>
                        <th className="p-3">Daily OT (&gt;12h)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {DAYS.map((day, i) => {
                        const h = parsedHours[i] ?? 0;
                        const dailyReg = Math.min(h, 12);
                        const dailyOt = Math.max(0, h - 12);
                        return (
                          <tr key={day}>
                            <td className="p-3 font-semibold text-slate-700">{day}</td>
                            <td className="p-3 font-mono">{num(h)} hrs</td>
                            <td className="p-3 font-mono">{num(dailyReg)} hrs</td>
                            <td className="p-3 font-mono text-sky-600">{dailyOt > 0 ? `${num(dailyOt)} hrs` : "0"}</td>
                          </tr>
                        );
                      })}
                      <tr className="bg-slate-50/70 font-bold">
                        <td className="p-3 text-slate-900">Weekly Total</td>
                        <td className="p-3 font-mono">{num(result.totalHours)} hrs</td>
                        <td className="p-3 font-mono">{num(result.regularHours)} reg hrs</td>
                        <td className="p-3 font-mono text-sky-600">{num(result.overtimeHours)} total OT hrs</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </Panel>

              <Panel>
                <h3 className="text-base font-bold text-slate-900 mb-2">Compensation Summary</h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm border-collapse">
                    <tbody className="divide-y divide-slate-100">
                      <tr>
                        <td className="p-3 font-semibold text-slate-700">Regular Pay</td>
                        <td className="p-3 font-mono">{num(result.regularHours)} hrs @ {usd(parsedRate ?? 0)}/hr</td>
                        <td className="p-3 font-mono text-right font-semibold text-slate-800">{usd(result.regularPay)}</td>
                      </tr>
                      <tr>
                        <td className="p-3 font-semibold text-sky-600">Overtime Pay (1.5×)</td>
                        <td className="p-3 font-mono text-sky-600">{num(result.overtimeHours)} hrs @ {usd((parsedRate ?? 0) * 1.5)}/hr</td>
                        <td className="p-3 font-mono text-right font-semibold text-sky-600">{usd(result.overtimePay)}</td>
                      </tr>
                      <tr className="bg-slate-50/70 font-bold">
                        <td className="p-3 text-slate-900">Total Gross Pay</td>
                        <td className="p-3 font-mono">{num(result.totalHours)} total hrs</td>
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
