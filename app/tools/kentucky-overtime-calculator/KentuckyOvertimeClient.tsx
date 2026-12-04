"use client";

import { useMemo, useState } from "react";
import { kentuckyOvertime } from "@/lib/calculators/overtime";
import { num, parseNumber, usd } from "@/lib/calculators/money";
import { Notice, Panel, ResultHero, StatCard, TextField } from "@/components/tools/calc-ui";

const ACCENT = "blue" as const;
const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

const PRESETS: { label: string; hours: string[] }[] = [
  { label: "5 × 8", hours: ["8", "8", "8", "8", "8", "0", "0"] },
  { label: "6 × 8", hours: ["8", "8", "8", "8", "8", "8", "0"] },
  { label: "7 × 8", hours: ["8", "8", "8", "8", "8", "8", "8"] },
  { label: "7 × 6", hours: ["6", "6", "6", "6", "6", "6", "6"] },
];

export default function KentuckyOvertimeClient() {
  const [rate, setRate] = useState("20");
  const [hours, setHours] = useState<string[]>(["8", "8", "8", "8", "8", "8", "8"]);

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

  const result = useMemo(() => {
    if (error || parsedRate === null || parsedRate === 0) return null;
    return kentuckyOvertime(parsedHours.map((h) => h ?? 0), parsedRate);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [rate, hours, error]);

  const workedAllSeven = parsedHours.every((h) => (h ?? 0) > 0);
  const totalHours = parsedHours.reduce((s, h) => s + (h ?? 0), 0);

  return (
    <div className="container mx-auto max-w-5xl px-4 py-10">
      <div className="grid lg:grid-cols-5 gap-8 items-start">
        <Panel className="lg:col-span-2">
          <TextField id="ky-rate" label="Hourly rate" value={rate} onChange={setRate} accent={ACCENT} prefix="$" placeholder="20" />
          <div>
            <p className="text-xs font-semibold text-slate-500 mb-2">Hours worked each day</p>
            <div className="grid grid-cols-2 gap-3">
              {DAYS.map((d, i) => (
                <TextField key={d} id={`ky-day-${i}`} label={d} value={hours[i]} onChange={(v) => setDay(i, v)} accent={ACCENT} suffix="hrs" />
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
        </Panel>

        <div className="lg:col-span-3 space-y-5 min-w-0">
          {error && <Notice tone="error">{error}</Notice>}
          {!error && !result && <Notice tone="info">Enter your hourly rate to calculate Kentucky overtime pay.</Notice>}
          {result && (
            <>
              <ResultHero
                label="Total gross pay for the week"
                value={usd(result.totalPay)}
                accent={ACCENT}
                sub={`${num(result.totalHours)} hours worked · ${num(result.regularHours)} regular, ${num(result.overtimeHours)} overtime`}
              />
              <div className="grid grid-cols-3 gap-3">
                <StatCard label={`Regular (${num(result.regularHours)} hrs)`} value={usd(result.regularPay)} />
                <StatCard label={`Overtime 1.5× (${num(result.overtimeHours)} hrs)`} value={usd(result.overtimePay)} />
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
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-slate-600">
                      {DAYS.map((d, i) => (
                        <tr key={d} className={(parsedHours[i] ?? 0) === 0 ? "text-slate-300" : ""}>
                          <td className="p-3">
                            {d}
                            {i === 6 && result.seventhDayRuleApplied && (
                              <span className="ml-2 text-[10px] font-bold text-blue-500">7th day — 1.5×</span>
                            )}
                          </td>
                          <td className="p-3 text-right font-mono">{num(parsedHours[i] ?? 0)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Panel>

              {result.seventhDayRuleApplied && (
                <Notice tone="info" title="Seventh-day rule applied">
                  You worked all seven days and more than 40 hours, so your Sunday hours are paid at 1.5×. Those hours are credited against your weekly overtime — an hour earns the premium once, never twice.
                </Notice>
              )}
              {workedAllSeven && totalHours <= 40 && (
                <Notice tone="info" title="Seventh-day rule does not apply">
                  You worked all seven days, but the week totals 40 hours or fewer, so Kentucky&apos;s seventh-day premium does not apply.
                </Notice>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
