"use client";

import { useMemo, useState } from "react";
import { dailyPlusWeeklyOvertime, overtimeAtRate } from "@/lib/calculators/overtime";
import { num, parseNumber, usd } from "@/lib/calculators/money";
import { Notice, Panel, ResultHero, StatCard, TextField } from "@/components/tools/calc-ui";

const ACCENT = "blue" as const;
const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

const PRESETS: { label: string; hours: string[] }[] = [
  { label: "5 × 8", hours: ["8", "8", "8", "8", "8", "0", "0"] },
  { label: "5 × 12", hours: ["12", "12", "12", "12", "12", "0", "0"] },
  { label: "6 × 9", hours: ["9", "9", "9", "9", "9", "9", "0"] },
  { label: "4 × 10", hours: ["10", "10", "10", "10", "0", "0", "0"] },
];

export default function OregonOvertimeClient() {
  const [rate, setRate] = useState("20");
  const [hours, setHours] = useState("46");
  const [manufacturing, setManufacturing] = useState(false);
  const [dayHours, setDayHours] = useState<string[]>(["12", "12", "12", "12", "12", "0", "0"]);

  const setDay = (i: number, v: string) => setDayHours((prev) => prev.map((h, idx) => (idx === i ? v : h)));

  const parsedRate = parseNumber(rate);
  const parsedHours = parseNumber(hours);
  const parsedDays = dayHours.map((h) => parseNumber(h));

  const error = useMemo(() => {
    if (parsedRate !== null && (Number.isNaN(parsedRate) || parsedRate < 0)) return "Enter a valid hourly rate.";
    if (manufacturing) {
      for (const h of parsedDays) {
        if (h === null) continue;
        if (Number.isNaN(h) || h < 0) return "Hours must be a number of zero or more.";
        if (h > 24) return "A day can't have more than 24 hours.";
      }
    } else {
      if (parsedHours !== null && (Number.isNaN(parsedHours) || parsedHours < 0)) return "Enter valid hours worked this week.";
      if (parsedHours !== null && parsedHours > 168) return "A workweek cannot exceed 168 hours.";
    }
    return null;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [rate, hours, dayHours, manufacturing]);

  const result = useMemo(() => {
    if (error || parsedRate === null || parsedRate === 0) return null;
    if (manufacturing) {
      const r = dailyPlusWeeklyOvertime(parsedDays.map((h) => h ?? 0), parsedRate, 10);
      return { ...r, dailyOvertimeHours: r.dailyOvertimeHours, weeklyOvertimeHours: r.weeklyOvertimeHours };
    }
    if (parsedHours === null) return null;
    const r = overtimeAtRate(parsedRate, parsedHours, 40, 1.5);
    return { ...r, totalHours: parsedHours, dailyOvertimeHours: 0, weeklyOvertimeHours: r.overtimeHours };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [rate, hours, dayHours, manufacturing, error]);

  return (
    <div className="container mx-auto max-w-5xl px-4 py-10">
      <div className="grid lg:grid-cols-5 gap-8 items-start">
        <Panel className="lg:col-span-2">
          <TextField
            id="or-rate"
            label="Hourly Rate"
            value={rate}
            onChange={setRate}
            accent={ACCENT}
            prefix="$"
            placeholder="20"
            hint="Your regular base wage before overtime"
          />

          <div>
            <label className="flex items-start gap-3 border-2 border-slate-100 rounded-xl p-3 cursor-pointer bg-slate-50/60">
              <input
                type="checkbox"
                checked={manufacturing}
                onChange={(e) => setManufacturing(e.target.checked)}
                className="mt-0.5 h-4 w-4 accent-blue-600"
              />
              <span className="text-sm text-slate-700 font-semibold">
                I work in manufacturing, a mill/factory, cannery, drier or packing plant — daily overtime after 10 hours/day applies
              </span>
            </label>
            <p className="text-[11px] text-slate-400 mt-1.5">ORS 653.265: manufacturing and cannery workers also earn overtime after 10 hours in a day.</p>
          </div>

          {manufacturing ? (
            <>
              <div>
                <p className="text-xs font-semibold text-slate-500 mb-2">Hours worked each day</p>
                <div className="grid grid-cols-2 gap-3">
                  {DAYS.map((d, i) => (
                    <TextField key={d} id={`or-day-${i}`} label={d} value={dayHours[i]} onChange={(v) => setDay(i, v)} accent={ACCENT} suffix="hrs" />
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
                      onClick={() => setDayHours(p.hours)}
                      className="px-3 py-1.5 rounded-lg text-xs font-bold bg-slate-50 text-slate-600 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                    >
                      {p.label}
                    </button>
                  ))}
                  <button type="button" onClick={() => setDayHours(["0", "0", "0", "0", "0", "0", "0"])} className="px-3 py-1.5 rounded-lg text-xs font-bold bg-slate-50 text-slate-400 hover:bg-slate-100 transition-colors">
                    Clear
                  </button>
                </div>
              </div>
            </>
          ) : (
            <TextField
              id="or-hours"
              label="Hours Worked This Week"
              value={hours}
              onChange={setHours}
              accent={ACCENT}
              suffix="hrs"
              placeholder="46"
              hint="Total hours worked in your 7-day workweek"
            />
          )}

          <div>
            <label className="block text-xs font-semibold text-slate-500 mb-2">Overtime Threshold</label>
            <div className="w-full border-2 border-slate-100 rounded-xl py-3 px-4 bg-slate-50 text-slate-600 font-semibold text-sm">
              {manufacturing ? "10 hours / day + 40 hours / week" : "40 hours / week (Fixed)"}
            </div>
            <p className="text-[11px] text-slate-400 mt-1.5">
              {manufacturing
                ? "Manufacturing, mill, factory, cannery, drier and packing-plant workers get overtime after 10 hours in a day and after 40 straight-time hours in the week."
                : "Oregon uses the 40-hour weekly rule for most workers. There is no general daily overtime in Oregon."}
            </p>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-500 mb-2">Overtime Multiplier</label>
            <div className="w-full border-2 border-slate-100 rounded-xl py-3 px-4 bg-slate-50 text-slate-600 font-semibold text-sm">
              1.5× (Time and a Half)
            </div>
            <p className="text-[11px] text-slate-400 mt-1.5">Fixed overtime premium rate for hours over the threshold.</p>
          </div>
        </Panel>

        <div className="lg:col-span-3 space-y-5 min-w-0">
          {error && <Notice tone="error">{error}</Notice>}
          {!error && !result && <Notice tone="info">Enter your hourly wage and hours to calculate Oregon overtime pay.</Notice>}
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

              {manufacturing && (
                <Notice tone="info" title="Manufacturing daily rule applied">
                  {num(result.dailyOvertimeHours)} hours of daily overtime (over 10 hours in a day) and {num(result.weeklyOvertimeHours)} hours of weekly overtime. Hours are never counted twice.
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

              {manufacturing && (
                <Panel>
                  <h3 className="text-base font-bold text-slate-900 mb-2">Hours by Day</h3>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm border-collapse">
                      <thead>
                        <tr className="border-b border-slate-200 text-slate-800 font-bold bg-slate-50 text-left">
                          <th className="p-3">Day</th>
                          <th className="p-3 text-right">Hours</th>
                          <th className="p-3 text-right">Daily OT (over 10h)</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 text-slate-600">
                        {DAYS.map((d, i) => {
                          const h = parsedDays[i] ?? 0;
                          return (
                            <tr key={d} className={h === 0 ? "text-slate-300" : ""}>
                              <td className="p-3">{d}</td>
                              <td className="p-3 text-right font-mono">{num(h)}</td>
                              <td className="p-3 text-right font-mono">{num(Math.max(0, h - 10))}</td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </Panel>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
