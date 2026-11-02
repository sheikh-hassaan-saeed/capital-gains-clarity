"use client";

import { useMemo, useState } from "react";
import { californiaOvertime } from "@/lib/calculators/overtime";
import { num, parseNumber, usd } from "@/lib/calculators/money";
import { Notice, Panel, ResultHero, StatCard, TextField } from "@/components/tools/calc-ui";

const ACCENT = "rose" as const;
const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

const PRESETS: { label: string; hours: string[] }[] = [
  { label: "5 × 8", hours: ["8", "8", "8", "8", "8", "0", "0"] },
  { label: "5 × 10", hours: ["10", "10", "10", "10", "10", "0", "0"] },
  { label: "5 × 12", hours: ["12", "12", "12", "12", "12", "0", "0"] },
  { label: "6 × 9", hours: ["9", "9", "9", "9", "9", "9", "0"] },
  { label: "7 × 8", hours: ["8", "8", "8", "8", "8", "8", "8"] },
];

export default function CaliforniaOvertimeClient() {
  const [rate, setRate] = useState("25");
  const [hours, setHours] = useState<string[]>(["9", "10", "8", "11", "8", "0", "0"]);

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
    return californiaOvertime(parsedHours.map((h) => h ?? 0), parsedRate);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [rate, hours, error]);

  return (
    <div className="container mx-auto max-w-5xl px-4 py-10">
      <div className="grid lg:grid-cols-5 gap-8 items-start">
        <Panel className="lg:col-span-2">
          <TextField id="ca-rate" label="Hourly rate" value={rate} onChange={setRate} accent={ACCENT} prefix="$" placeholder="25" />
          <div>
            <p className="text-xs font-semibold text-slate-500 mb-2">Hours worked each day</p>
            <div className="grid grid-cols-2 gap-3">
              {DAYS.map((d, i) => (
                <TextField key={d} id={`ca-day-${i}`} label={d} value={hours[i]} onChange={(v) => setDay(i, v)} accent={ACCENT} suffix="hrs" />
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
                  className="px-3 py-1.5 rounded-lg text-xs font-bold bg-slate-50 text-slate-600 hover:bg-rose-50 hover:text-rose-600 transition-colors"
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
          {!error && !result && <Notice tone="info">Enter your hourly rate to calculate California overtime pay.</Notice>}
          {result && (
            <>
              <ResultHero
                label="Total gross pay for the week"
                value={usd(result.totalPay)}
                accent={ACCENT}
                sub={`${num(result.totalHours)} hours worked · ${num(result.regularHours)} regular, ${num(result.overtimeHours)} overtime, ${num(result.doubleTimeHours)} double time`}
              />
              <div className="grid grid-cols-3 gap-3">
                <StatCard label={`Regular (${num(result.regularHours)} hrs)`} value={usd(result.regularPay)} />
                <StatCard label={`Overtime 1.5× (${num(result.overtimeHours)} hrs)`} value={usd(result.overtimePay)} />
                <StatCard label={`Double time 2× (${num(result.doubleTimeHours)} hrs)`} value={usd(result.doubleTimePay)} />
              </div>

              <Panel>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm border-collapse">
                    <thead>
                      <tr className="border-b border-slate-200 text-slate-800 font-bold bg-slate-50 text-left">
                        <th className="p-3">Day</th>
                        <th className="p-3 text-right">Hours</th>
                        <th className="p-3 text-right">Regular</th>
                        <th className="p-3 text-right">Overtime</th>
                        <th className="p-3 text-right">Double time</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-slate-600">
                      {result.days.map((d, i) => (
                        <tr key={DAYS[i]} className={d.hours === 0 ? "text-slate-300" : ""}>
                          <td className="p-3">
                            {DAYS[i]}
                            {d.weeklyOvertime > 0 && <span className="ml-2 text-[10px] font-bold text-rose-500">+{num(d.weeklyOvertime)} weekly OT</span>}
                          </td>
                          <td className="p-3 text-right font-mono">{num(d.hours)}</td>
                          <td className="p-3 text-right font-mono">{num(d.regular)}</td>
                          <td className="p-3 text-right font-mono">{num(d.overtime)}</td>
                          <td className="p-3 text-right font-mono">{num(d.doubleTime)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Panel>

              {result.seventhDayRuleApplied && (
                <Notice tone="info" title="Seventh-day rule applied">
                  You worked all seven days, so Sunday is paid at 1.5× for the first 8 hours and 2× after that.
                </Notice>
              )}
              {result.seventhDayExempt && parsedHours.every((h) => (h ?? 0) > 0) && (
                <Notice tone="info" title="Seventh-day rule does not apply">
                  The week totals 30 hours or fewer with no day over 6 hours, which is exempt from the seventh-day premium.
                </Notice>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
