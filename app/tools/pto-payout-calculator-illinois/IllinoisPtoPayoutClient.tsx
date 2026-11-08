"use client";

import { useMemo, useState } from "react";
import { illinoisPtoPayout } from "@/lib/calculators/overtime";
import { num, parseNumber, round2, usd } from "@/lib/calculators/money";
import { Notice, Panel, ResultHero, StatCard, TextField, ToggleGroup } from "@/components/tools/calc-ui";

const ACCENT = "emerald" as const;

export default function IllinoisPtoPayoutClient() {
  const [payType, setPayType] = useState<"hourly" | "salary">("hourly");
  const [rate, setRate] = useState("30.00");
  const [salary, setSalary] = useState("62400");
  const [hoursPerWeek, setHoursPerWeek] = useState("40");
  const [unusedHours, setUnusedHours] = useState("80");

  const parsedRate = parseNumber(rate);
  const parsedSalary = parseNumber(salary);
  const parsedHoursPerWeek = parseNumber(hoursPerWeek);
  const parsedUnusedHours = parseNumber(unusedHours);

  const error = useMemo(() => {
    if (payType === "hourly" && parsedRate !== null && (Number.isNaN(parsedRate) || parsedRate < 0)) {
      return "Enter a valid hourly rate.";
    }
    if (payType === "salary" && parsedSalary !== null && (Number.isNaN(parsedSalary) || parsedSalary < 0)) {
      return "Enter a valid annual salary.";
    }
    if (payType === "salary" && parsedHoursPerWeek !== null && (Number.isNaN(parsedHoursPerWeek) || parsedHoursPerWeek <= 0 || parsedHoursPerWeek > 168)) {
      return "Hours per week must be between 1 and 168.";
    }
    if (parsedUnusedHours !== null && (Number.isNaN(parsedUnusedHours) || parsedUnusedHours < 0)) {
      return "Unused PTO hours must be zero or more.";
    }
    return null;
  }, [payType, parsedRate, parsedSalary, parsedHoursPerWeek, parsedUnusedHours]);

  const effectiveHourlyRate = useMemo(() => {
    if (payType === "hourly") return parsedRate ?? 0;
    const s = parsedSalary ?? 0;
    const hpw = parsedHoursPerWeek ?? 40;
    return hpw > 0 ? round2(s / (hpw * 52)) : 0;
  }, [payType, parsedRate, parsedSalary, parsedHoursPerWeek]);

  const result = useMemo(() => {
    if (error || effectiveHourlyRate <= 0 || parsedUnusedHours === null) return null;
    return illinoisPtoPayout(effectiveHourlyRate, parsedUnusedHours);
  }, [effectiveHourlyRate, parsedUnusedHours, error]);

  return (
    <div className="container mx-auto max-w-5xl px-4 py-10">
      <div className="grid lg:grid-cols-5 gap-8 items-start">
        <Panel className="lg:col-span-2">
          <ToggleGroup
            label="Compensation Type"
            value={payType}
            onChange={(val) => setPayType(val as "hourly" | "salary")}
            accent={ACCENT}
            options={[
              { value: "hourly", label: "Hourly Wage" },
              { value: "salary", label: "Annual Salary" },
            ]}
          />

          {payType === "hourly" ? (
            <TextField
              id="il-rate"
              label="Hourly Pay Rate"
              value={rate}
              onChange={setRate}
              accent={ACCENT}
              prefix="$"
              placeholder="30.00"
              hint="Your regular hourly rate at separation"
            />
          ) : (
            <>
              <TextField
                id="il-salary"
                label="Annual Salary"
                value={salary}
                onChange={setSalary}
                accent={ACCENT}
                prefix="$"
                placeholder="62400"
                hint="Your gross annual base salary"
              />
              <TextField
                id="il-hpw"
                label="Typical Weekly Hours"
                value={hoursPerWeek}
                onChange={setHoursPerWeek}
                accent={ACCENT}
                suffix="hrs/wk"
                placeholder="40"
                hint="Default is 40 hours/week (2,080 annual hours)"
              />
              <div className="text-xs text-slate-500 bg-slate-50 p-2.5 rounded-lg border border-slate-200">
                Calculated hourly rate: <span className="font-semibold text-slate-800">{usd(effectiveHourlyRate)}/hr</span>
              </div>
            </>
          )}

          <TextField
            id="il-unused-hours"
            label="Unused Earned Vacation / PTO Hours"
            value={unusedHours}
            onChange={setUnusedHours}
            accent={ACCENT}
            suffix="hrs"
            placeholder="80"
            hint="Accrued, unused vacation hours owed upon leaving"
          />

          <div>
            <label className="block text-xs font-semibold text-slate-500 mb-2">State Payout Law</label>
            <div className="w-full border-2 border-slate-100 rounded-xl py-3 px-4 bg-slate-50 text-slate-700 font-semibold text-sm flex items-center justify-between">
              <span>Illinois (820 ILCS 115/5)</span>
              <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-medium">Mandatory</span>
            </div>
            <p className="text-[11px] text-slate-400 mt-1.5">
              Illinois Wage Payment and Collection Act requires full payout of earned, unused vacation at your final rate.
            </p>
          </div>
        </Panel>

        <div className="lg:col-span-3 space-y-5 min-w-0">
          {error && <Notice tone="error">{error}</Notice>}
          {!error && !result && <Notice tone="info">Enter your wage and unused PTO hours to calculate your Illinois vacation payout.</Notice>}
          {result && (
            <>
              <ResultHero
                label="Estimated Net Payout (Before State Tax)"
                value={usd(result.netBeforeStateTax)}
                accent={ACCENT}
                sub={`${usd(result.grossPayout)} gross payout · ${num(parsedUnusedHours ?? 0)} unused hours at ${usd(effectiveHourlyRate)}/hr`}
              />

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <StatCard label="Gross Payout" value={usd(result.grossPayout)} />
                <StatCard label="Federal (22%)" value={`-${usd(result.federalWithholding)}`} />
                <StatCard label="Social Security (6.2%)" value={`-${usd(result.socialSecurity)}`} />
                <StatCard label="Medicare (1.45%)" value={`-${usd(result.medicare)}`} />
              </div>

              <Panel>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-base font-bold text-slate-900">Tax Withholding Breakdown</h3>
                  <span className="text-xs text-slate-500 font-medium">IRS Supplemental Flat Method</span>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm border-collapse">
                    <thead>
                      <tr className="border-b border-slate-200 text-slate-800 font-bold bg-slate-50 text-left">
                        <th className="p-3">Category</th>
                        <th className="p-3">Calculation</th>
                        <th className="p-3 text-right">Amount</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      <tr>
                        <td className="p-3 font-semibold text-slate-800">Gross PTO Payout</td>
                        <td className="p-3 text-slate-500">{num(parsedUnusedHours ?? 0)} hrs × {usd(effectiveHourlyRate)}</td>
                        <td className="p-3 font-semibold text-slate-900 text-right">{usd(result.grossPayout)}</td>
                      </tr>
                      <tr>
                        <td className="p-3 text-slate-700">Federal Income Tax Withholding (22%)</td>
                        <td className="p-3 text-slate-500">22% flat supplemental wage rate</td>
                        <td className="p-3 text-rose-600 font-medium text-right">-{usd(result.federalWithholding)}</td>
                      </tr>
                      <tr>
                        <td className="p-3 text-slate-700">Social Security Tax (6.2%)</td>
                        <td className="p-3 text-slate-500">OASDI rate up to annual wage base</td>
                        <td className="p-3 text-rose-600 font-medium text-right">-{usd(result.socialSecurity)}</td>
                      </tr>
                      <tr>
                        <td className="p-3 text-slate-700">Medicare Tax (1.45%)</td>
                        <td className="p-3 text-slate-500">Hospital insurance tax</td>
                        <td className="p-3 text-rose-600 font-medium text-right">-{usd(result.medicare)}</td>
                      </tr>
                      <tr className="bg-emerald-50/60 font-bold">
                        <td className="p-3 text-emerald-950">Net Payout (Before State Tax)</td>
                        <td className="p-3 text-emerald-800 font-normal text-xs">Estimated take-home prior to Illinois state tax</td>
                        <td className="p-3 text-emerald-950 text-right">{usd(result.netBeforeStateTax)}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="mt-4 p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 space-y-1">
                  <p className="font-semibold">Illinois Payout Rule (820 ILCS 115/5):</p>
                  <p>
                    All earned, unused vacation must be paid out in full as final compensation at separation. Employers cannot enforce
                    use-it-or-lose-it forfeiture clauses at departure. Illinois state personal income tax (flat 4.95%) is withheld
                    separately depending on your W-4 status.
                  </p>
                </div>
              </Panel>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
