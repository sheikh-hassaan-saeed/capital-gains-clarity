"use client";

import { useMemo, useState } from "react";
import { dailyPlusWeeklyOvertime, overtimeAtRate } from "@/lib/calculators/overtime";
import { num, parseNumber, usd } from "@/lib/calculators/money";
import { Notice, Panel, ResultHero, StatCard, TextField } from "@/components/tools/calc-ui";

const ACCENT = "blue" as const;
const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const DAILY_LINE = 18;

const PRESETS: { label: string; hours: string[] }[] = [
  { label: "4 × 10", hours: ["10", "10", "10", "10", "0", "0", "0"] },
  { label: "5 × 8", hours: ["8", "8", "8", "8", "8", "0", "0"] },
  { label: "5 × 9", hours: ["9", "9", "9", "9", "9", "0", "0"] },
  { label: "6 × 8", hours: ["8", "8", "8", "8", "8", "8", "0"] },
];

export default function NevadaOvertimeClient() {
  const [rate, setRate] = useState("16.50");
  const [hours, setHours] = useState<string[]>(["10", "10", "10", "10", "0", "0", "0"]);
  const [fourTen, setFourTen] = useState(false);

  const setDay = (i: number, v: string) => setHours((prev) => prev.map((h, idx) => (idx === i ? v : h)));

  const parsedRate = parseNumber(rate);
  const parsedHours = hours.map((h) => parseNumber(h));

  const error = useMemo(() => {
    if (parsedRate !== null && (Number.isNaN(parsedRate) || parsedRate < 0)) return "Enter a valid hourly rate.";
    for (const h of parsedHours) {
      if (h === null) continue;
      if (Number.isNaN(h) || h < 0) return "Hours must be a number of zero or more.";
      if (h > 24) return "A day can't have more than 24 hours.";
    }
    return null;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [rate, hours]);

  const dailyRuleApplies = parsedRate !== null && parsedRate < DAILY_LINE && !fourTen;

  const result = useMemo(() => {
    if (error || parsedRate === null || parsedRate === 0) return null;
    const days = parsedHours.map((h) => h ?? 0);
    const totalHours = days.reduce((s, h) => s + h, 0);
    if (dailyRuleApplies) {
      const r = dailyPlusWeeklyOvertime(days, parsedRate, 8);
      return { ...r, dailyOvertimeHours: r.dailyOvertimeHours, weeklyOvertimeHours: r.weeklyOvertimeHours };
    }
    const r = overtimeAtRate(parsedRate, totalHours, 40, 1.5);
    return { ...r, totalHours, dailyOvertimeHours: 0, weeklyOvertimeHours: r.overtimeHours };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [rate, hours, error, dailyRuleApplies]);

  return (
    <div className="container mx-auto max-w-5xl px-4 py-10">
      <div className="grid lg:grid-cols-5 gap-8 items-start">
        <Panel className="lg:col-span-2">
          <TextField
            id="nv-rate"
            label="Hourly Rate — enter this first"
            value={rate}
            onChange={setRate}
            accent={ACCENT}
            prefix="$"
            placeholder="16.50"
            hint="Your rate decides the rule: under $18.00/hr gets daily overtime, $18.00 or more gets weekly overtime only"
          />

          <div>
            <p className="text-xs font-semibold text-slate-500 mb-2">Hours worked each day</p>
            <div className="grid grid-cols-2 gap-3">
              {DAYS.map((d, i) => (
                <TextField key={d} id={`nv-day-${i}`} label={d} value={hours[i]} onChange={(v) => setDay(i, v)} accent={ACCENT} suffix="hrs" />
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold text-slate-500 mb-2">Presets</p>
            <div className="flex flex-wrap gap-2">
              {PRESETS.map((p) => (
                <button
                  key={p.label}
                  type="button"
                  onClick={() => setHours(p.hours)}
                  className="px-3 py-1.5 rounded-lg text-xs font-bold bg-slate-50 text-slate-600 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                >
                  {p.label}
                </button>
              ))}
              <button type="button" onClick={() => setHours(["0", "0", "0", "0", "0", "0", "0"])} className="px-3 py-1.5 rounded-lg text-xs font-bold bg-slate-50 text-slate-400 hover:bg-slate-100 transition-colors">
                Clear
              </button>
            </div>
          </div>

          <div>
            <label className="flex items-start gap-3 border-2 border-slate-100 rounded-xl p-3 cursor-pointer bg-slate-50/60">
              <input
                type="checkbox"
                checked={fourTen}
                onChange={(e) => setFourTen(e.target.checked)}
                className="mt-0.5 h-4 w-4 accent-blue-600"
              />
              <span className="text-sm text-slate-700 font-semibold">
                I work a mutually agreed 4×10 schedule
              </span>
            </label>
            <p className="text-[11px] text-slate-400 mt-1.5">A mutually agreed four 10-hour-day schedule is exempt from Nevada&apos;s daily overtime rule.</p>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-500 mb-2">Daily Overtime Line (NRS 608.018)</label>
            <div className="w-full border-2 border-slate-100 rounded-xl py-3 px-4 bg-slate-50 text-slate-600 font-semibold text-sm">
              Under $18.00 / hr — daily OT after 8 hrs
            </div>
            <p className="text-[11px] text-slate-400 mt-1.5">1.5× the $12.00 minimum wage. At $18.00 or more, weekly overtime only.</p>
          </div>
        </Panel>

        <div className="lg:col-span-3 space-y-5 min-w-0">
          {error && <Notice tone="error">{error}</Notice>}
          {!error && !result && <Notice tone="info">Enter your hourly rate to calculate Nevada overtime pay.</Notice>}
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
                <StatCard label={`Overtime (${num(result.overtimeHours)}h)`} value={usd(result.overtimePay)} />
                <StatCard label="Overtime Rate" value={`${usd(result.overtimeRate)}/h`} />
              </div>

              {dailyRuleApplies && (
                <Notice tone="info" title="Daily overtime applies">
                  Your rate is under $18.00 an hour, so hours over 8 in a day are overtime as well as hours over 40 in the week: {num(result.dailyOvertimeHours)} daily OT hours and {num(result.weeklyOvertimeHours)} weekly OT hours. Hours are never counted twice.
                </Notice>
              )}
              {!dailyRuleApplies && parsedRate !== null && parsedRate >= DAILY_LINE && (
                <Notice tone="info" title="Weekly overtime only">
                  At $18.00 an hour or more, Nevada&apos;s daily overtime rule does not apply. Only hours over 40 in the week are overtime.
                </Notice>
              )}
              {fourTen && (
                <Notice tone="info" title="4×10 schedule">
                  Your mutually agreed four 10-hour-day schedule is exempt from Nevada&apos;s daily overtime rule, so only hours over 40 in the week are overtime.
                </Notice>
              )}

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
                        <td className="p-3 font-mono">{num(result.totalHours)} hrs</td>
                        <td className="p-3 text-slate-400">—</td>
                        <td className="p-3 font-mono text-right text-slate-900">{usd(result.totalPay)}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </Panel>

              <Panel>
                <h3 className="text-base font-bold text-slate-900 mb-2">Hours by Day</h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm border-collapse">
                    <thead>
                      <tr className="border-b border-slate-200 text-slate-800 font-bold bg-slate-50 text-left">
                        <th className="p-3">Day</th>
                        <th className="p-3 text-right">Hours</th>
                        {dailyRuleApplies && <th className="p-3 text-right">Daily OT (over 8h)</th>}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-slate-600">
                      {DAYS.map((d, i) => {
                        const h = parsedHours[i] ?? 0;
                        return (
                          <tr key={d} className={h === 0 ? "text-slate-300" : ""}>
                            <td className="p-3">{d}</td>
                            <td className="p-3 text-right font-mono">{num(h)}</td>
                            {dailyRuleApplies && <td className="p-3 text-right font-mono">{num(Math.max(0, h - 8))}</td>}
                          </tr>
                        );
                      })}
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
