"use client";

import { useMemo, useState } from "react";
import { healthcare8And80Overtime } from "@/lib/calculators/overtime";
import { num, parseNumber, usd } from "@/lib/calculators/money";
import { Notice, Panel, ResultHero, StatCard, TextField } from "@/components/tools/calc-ui";

const ACCENT = "rose" as const;

const PRESETS = [
  {
    label: "Six 12-hr shifts (72h)",
    hours: ["12", "12", "12", "0", "0", "0", "0", "12", "12", "12", "0", "0", "0", "0"],
  },
  {
    label: "Ten 8-hr shifts (80h)",
    hours: ["8", "8", "8", "8", "8", "0", "0", "8", "8", "8", "8", "8", "0", "0"],
  },
  {
    label: "Seven 12-hr shifts (84h)",
    hours: ["12", "12", "12", "12", "0", "0", "0", "12", "12", "12", "0", "0", "0", "0"],
  },
];

export default function Healthcare8And80Client() {
  const [rate, setRate] = useState("35.00");
  const [hours, setHours] = useState<string[]>([
    "12", "12", "12", "0", "0", "0", "0",
    "12", "12", "12", "0", "0", "0", "0",
  ]);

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
    return healthcare8And80Overtime(
      parsedHours.map((h) => h ?? 0),
      parsedRate
    );
  }, [parsedRate, parsedHours, error]);

  return (
    <div className="container mx-auto max-w-5xl px-4 py-10">
      <div className="grid lg:grid-cols-5 gap-8 items-start">
        <Panel className="lg:col-span-2">
          <TextField
            id="h80-rate"
            label="Hourly Rate"
            value={rate}
            onChange={setRate}
            accent={ACCENT}
            prefix="$"
            placeholder="35.00"
            hint="Your standard regular rate of pay"
          />

          <div>
            <p className="text-xs font-semibold text-slate-500 mb-2">Schedule Presets</p>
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
              <button
                type="button"
                onClick={() => setHours(Array(14).fill("0"))}
                className="px-3 py-1.5 rounded-lg text-xs font-bold bg-slate-50 text-slate-400 hover:bg-slate-100 transition-colors"
              >
                Clear
              </button>
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold text-slate-500 mb-2">14-Day Shift Hours</p>
            <div className="space-y-3">
              <div>
                <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">Week 1 (Days 1–7)</p>
                <div className="grid grid-cols-4 gap-2">
                  {hours.slice(0, 7).map((h, i) => (
                    <TextField
                      key={`w1-day-${i}`}
                      id={`h80-day-${i}`}
                      label={`Day ${i + 1}`}
                      value={h}
                      onChange={(v) => setDay(i, v)}
                      accent={ACCENT}
                      suffix="h"
                    />
                  ))}
                </div>
              </div>

              <div>
                <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">Week 2 (Days 8–14)</p>
                <div className="grid grid-cols-4 gap-2">
                  {hours.slice(7, 14).map((h, i) => (
                    <TextField
                      key={`w2-day-${i}`}
                      id={`h80-day-${i + 7}`}
                      label={`Day ${i + 8}`}
                      value={h}
                      onChange={(v) => setDay(i + 7, v)}
                      accent={ACCENT}
                      suffix="h"
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-500 mb-1">FLSA Section 207(j) Rules</label>
            <p className="text-xs text-slate-500 leading-relaxed">
              1.5× after 8 hours in a day OR 80 hours in 14 days. Daily overtime hours are not double-counted toward the 80-hour threshold.
            </p>
          </div>
        </Panel>

        <div className="lg:col-span-3 space-y-5 min-w-0">
          {error && <Notice tone="error">{error}</Notice>}
          {!error && !result && <Notice tone="info">Enter your hourly rate and 14-day shift schedule to calculate 8-and-80 hospital overtime pay.</Notice>}
          {result && (
            <>
              <ResultHero
                label="Total 14-Day Gross Pay"
                value={usd(result.totalPay)}
                accent={ACCENT}
                sub={`${num(result.totalHours)} total hours worked · ${num(result.regularHours)} regular + ${num(result.totalOvertimeHours)} total overtime hours`}
              />

              <div className="grid grid-cols-3 gap-3">
                <StatCard label={`Regular (${num(result.regularHours)}h)`} value={usd(result.regularPay)} />
                <StatCard label={`Daily OT (${num(result.dailyOvertimeHours)}h)`} value={usd(result.dailyOvertimeHours * (parsedRate ?? 0) * 1.5)} />
                <StatCard label={`Period OT (${num(result.periodOvertimeHours)}h)`} value={usd(result.periodOvertimeHours * (parsedRate ?? 0) * 1.5)} />
              </div>

              <div className="p-4 rounded-2xl bg-rose-50/70 border border-rose-100 text-xs text-rose-900 leading-relaxed font-medium">
                💡 <strong>8-and-80 Analysis:</strong> Daily overtime is {num(result.dailyOvertimeHours)} hours (hours &gt;8 in a day). Straight-time hours count toward the 80 threshold ({num(result.regularHours)}/80), producing {num(result.periodOvertimeHours)} period overtime hours. Total overtime: {num(result.totalOvertimeHours)} hours at {usd(result.overtimeRate)}/hr.
              </div>

              <Panel>
                <h3 className="text-base font-bold text-slate-900 mb-2">Compensation Summary</h3>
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
                        <td className="p-3 font-semibold text-slate-700">Straight-Time Regular Pay</td>
                        <td className="p-3 font-mono">{num(result.regularHours)} hrs</td>
                        <td className="p-3 font-mono">{usd(parsedRate ?? 0)}/hr</td>
                        <td className="p-3 font-mono text-right font-semibold text-slate-800">{usd(result.regularPay)}</td>
                      </tr>
                      <tr>
                        <td className="p-3 font-semibold text-rose-600">Daily Overtime (&gt;8 hrs/day)</td>
                        <td className="p-3 font-mono text-rose-600">{num(result.dailyOvertimeHours)} hrs</td>
                        <td className="p-3 font-mono text-rose-600">{usd(result.overtimeRate)}/hr</td>
                        <td className="p-3 font-mono text-right font-semibold text-rose-600">
                          {usd(result.dailyOvertimeHours * (parsedRate ?? 0) * 1.5)}
                        </td>
                      </tr>
                      <tr>
                        <td className="p-3 font-semibold text-rose-600">Period Overtime (&gt;80 hrs/14 days)</td>
                        <td className="p-3 font-mono text-rose-600">{num(result.periodOvertimeHours)} hrs</td>
                        <td className="p-3 font-mono text-rose-600">{usd(result.overtimeRate)}/hr</td>
                        <td className="p-3 font-mono text-right font-semibold text-rose-600">
                          {usd(result.periodOvertimeHours * (parsedRate ?? 0) * 1.5)}
                        </td>
                      </tr>
                      <tr className="bg-slate-50/70 font-bold">
                        <td className="p-3 text-slate-900">Total 14-Day Gross Pay</td>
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
