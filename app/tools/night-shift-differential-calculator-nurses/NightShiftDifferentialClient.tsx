"use client";

import { useMemo, useState } from "react";
import { nightShiftDifferential } from "@/lib/calculators/overtime";
import { num, parseNumber, usd } from "@/lib/calculators/money";
import { Notice, Panel, ResultHero, StatCard, TextField, ToggleGroup } from "@/components/tools/calc-ui";

const ACCENT = "violet" as const;

export default function NightShiftDifferentialClient() {
  const [baseRate, setBaseRate] = useState("35.00");
  const [diffType, setDiffType] = useState<"flat" | "percent">("flat");
  const [diffAmount, setDiffAmount] = useState("5.00");
  const [diffHours, setDiffHours] = useState("16");
  const [totalHours, setTotalHours] = useState("40");

  const parsedBase = parseNumber(baseRate);
  const parsedAmt = parseNumber(diffAmount);
  const parsedDiffHours = parseNumber(diffHours);
  const parsedTotalHours = parseNumber(totalHours);

  const error = useMemo(() => {
    if (parsedBase !== null && (Number.isNaN(parsedBase) || parsedBase < 0)) return "Enter a valid base hourly rate.";
    if (parsedAmt !== null && (Number.isNaN(parsedAmt) || parsedAmt < 0)) return "Enter a valid differential amount.";
    if (parsedDiffHours !== null && (Number.isNaN(parsedDiffHours) || parsedDiffHours < 0)) return "Enter valid differential hours.";
    if (parsedTotalHours !== null && (Number.isNaN(parsedTotalHours) || parsedTotalHours < 0)) return "Enter valid total weekly hours.";
    if (parsedDiffHours !== null && parsedTotalHours !== null && parsedDiffHours > parsedTotalHours) {
      return "Differential hours cannot exceed total hours worked.";
    }
    return null;
  }, [parsedBase, parsedAmt, parsedDiffHours, parsedTotalHours]);

  const result = useMemo(() => {
    if (error || parsedBase === null || parsedAmt === null || parsedDiffHours === null || parsedTotalHours === null) {
      return null;
    }
    return nightShiftDifferential(parsedBase, diffType, parsedAmt, parsedDiffHours, parsedTotalHours);
  }, [parsedBase, diffType, parsedAmt, parsedDiffHours, parsedTotalHours, error]);

  return (
    <div className="container mx-auto max-w-5xl px-4 py-10">
      <div className="grid lg:grid-cols-5 gap-8 items-start">
        <Panel className="lg:col-span-2">
          <TextField
            id="nurse-base-rate"
            label="Base Hourly Rate"
            value={baseRate}
            onChange={setBaseRate}
            accent={ACCENT}
            prefix="$"
            placeholder="35.00"
            hint="Your standard daytime hourly rate"
          />

          <ToggleGroup
            label="Differential Type"
            value={diffType}
            onChange={(v) => {
              setDiffType(v as "flat" | "percent");
              if (v === "percent" && diffAmount === "5.00") setDiffAmount("10");
              if (v === "flat" && diffAmount === "10") setDiffAmount("5.00");
            }}
            accent={ACCENT}
            options={[
              { value: "flat", label: "Flat $ / hr" },
              { value: "percent", label: "Percentage (%)" },
            ]}
          />

          <TextField
            id="nurse-diff-amt"
            label={diffType === "flat" ? "Differential Amount ($/hr)" : "Differential Percentage (%)"}
            value={diffAmount}
            onChange={setDiffAmount}
            accent={ACCENT}
            prefix={diffType === "flat" ? "$" : undefined}
            suffix={diffType === "percent" ? "%" : "/hr"}
            placeholder={diffType === "flat" ? "5.00" : "10"}
            hint={diffType === "flat" ? "Example: +$5.00/hr for nights" : "Example: +10% of base rate"}
          />

          <TextField
            id="nurse-diff-hours"
            label="Night Shift Differential Hours"
            value={diffHours}
            onChange={setDiffHours}
            accent={ACCENT}
            suffix="hrs"
            placeholder="16"
            hint="Hours worked during qualifying night shift hours"
          />

          <TextField
            id="nurse-total-hours"
            label="Total Hours Worked This Week"
            value={totalHours}
            onChange={setTotalHours}
            accent={ACCENT}
            suffix="hrs"
            placeholder="40"
            hint="Total hours worked across all shifts this week"
          />
        </Panel>

        <div className="lg:col-span-3 space-y-5 min-w-0">
          {error && <Notice tone="error">{error}</Notice>}
          {!error && !result && <Notice tone="info">Enter your base rate and differential details to calculate nurse night shift pay.</Notice>}
          {result && (
            <>
              <ResultHero
                label="Total Gross Pay"
                value={usd(result.totalPay)}
                accent={ACCENT}
                sub={`Includes ${usd(result.basePay)} base pay + ${usd(result.differentialPay)} night shift differential pay`}
              />

              <div className="grid grid-cols-3 gap-3">
                <StatCard label="Differential / hr" value={usd(result.differentialPerHour)} />
                <StatCard label="Differential Pay" value={usd(result.differentialPay)} />
                <StatCard label="Blended Hourly Rate" value={`${usd(result.blendedRate)}/h`} />
              </div>

              <div className="p-4 rounded-2xl bg-violet-50 border border-violet-100 text-xs text-violet-900 leading-relaxed font-medium">
                💡 <strong>FLSA Overtime Notice:</strong> If your total hours exceed 40, federal law requires your overtime rate to be 1.5× your blended regular rate ({usd(result.blendedRate * 1.5)}/hr), not your base rate ({usd((parsedBase ?? 0) * 1.5)}/hr).
              </div>

              <Panel>
                <h3 className="text-base font-bold text-slate-900 mb-2">Earnings Breakdown</h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm border-collapse">
                    <thead>
                      <tr className="border-b border-slate-200 text-slate-800 font-bold bg-slate-50 text-left">
                        <th className="p-3">Component</th>
                        <th className="p-3">Hours</th>
                        <th className="p-3">Rate</th>
                        <th className="p-3 text-right">Amount</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      <tr>
                        <td className="p-3 font-semibold text-slate-700">Base Straight-Time Pay</td>
                        <td className="p-3 font-mono">{num(parsedTotalHours ?? 0)} hrs</td>
                        <td className="p-3 font-mono">{usd(parsedBase ?? 0)}/hr</td>
                        <td className="p-3 font-mono text-right font-semibold text-slate-800">{usd(result.basePay)}</td>
                      </tr>
                      <tr>
                        <td className="p-3 font-semibold text-violet-700">Night Shift Premium</td>
                        <td className="p-3 font-mono text-violet-700">{num(parsedDiffHours ?? 0)} hrs</td>
                        <td className="p-3 font-mono text-violet-700">+{usd(result.differentialPerHour)}/hr</td>
                        <td className="p-3 font-mono text-right font-semibold text-violet-700">{usd(result.differentialPay)}</td>
                      </tr>
                      <tr className="bg-slate-50/70 font-bold">
                        <td className="p-3 text-slate-900">Total Gross Pay</td>
                        <td className="p-3 font-mono">{num(parsedTotalHours ?? 0)} hrs</td>
                        <td className="p-3 font-mono text-violet-700">Blended: {usd(result.blendedRate)}/hr</td>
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
