"use client";

import { useMemo, useState } from "react";
import { californiaFinalPaycheck } from "@/lib/calculators/overtime";
import { num, parseNumber, usd } from "@/lib/calculators/money";
import { Notice, Panel, ResultHero, SelectField, StatCard, TextField, ToggleGroup } from "@/components/tools/calc-ui";

const ACCENT = "rose" as const;

const SEPARATION_OPTIONS = [
  { value: "fired", label: "Fired / Laid Off (Due Immediately, LC 201)" },
  { value: "quit_notice", label: "Quit with 72+ Hours Notice (Due on Last Day, LC 202)" },
  { value: "quit_no_notice", label: "Quit Without Notice (Due Within 72 Hours, LC 202)" },
];

export default function CaliforniaFinalPaycheckClient() {
  const [payType, setPayType] = useState<"hourly" | "salary">("hourly");
  const [rate, setRate] = useState("30.00");
  const [salary, setSalary] = useState("62400");
  const [hoursPerDay, setHoursPerDay] = useState("8");
  const [separationType, setSeparationType] = useState("fired");
  const [daysLate, setDaysLate] = useState("10");
  const [unpaidWages, setUnpaidWages] = useState("2400.00");

  const parsedRate = parseNumber(rate);
  const parsedSalary = parseNumber(salary);
  const parsedHoursPerDay = parseNumber(hoursPerDay);
  const parsedDaysLate = parseNumber(daysLate);
  const parsedUnpaidWages = parseNumber(unpaidWages);

  const error = useMemo(() => {
    if (payType === "hourly" && parsedRate !== null && (Number.isNaN(parsedRate) || parsedRate < 0)) {
      return "Enter a valid hourly rate.";
    }
    if (payType === "salary" && parsedSalary !== null && (Number.isNaN(parsedSalary) || parsedSalary < 0)) {
      return "Enter a valid annual salary.";
    }
    if (parsedHoursPerDay !== null && (Number.isNaN(parsedHoursPerDay) || parsedHoursPerDay < 1 || parsedHoursPerDay > 24)) {
      return "Hours per day must be between 1 and 24.";
    }
    if (parsedDaysLate !== null && (Number.isNaN(parsedDaysLate) || parsedDaysLate < 0)) {
      return "Calendar days late must be a number of zero or more.";
    }
    if (parsedUnpaidWages !== null && (Number.isNaN(parsedUnpaidWages) || parsedUnpaidWages < 0)) {
      return "Enter a valid unpaid wages amount.";
    }
    return null;
  }, [payType, parsedRate, parsedSalary, parsedHoursPerDay, parsedDaysLate, parsedUnpaidWages]);

  const result = useMemo(() => {
    if (error) return null;
    const baseCompensation = payType === "hourly" ? (parsedRate ?? 0) : (parsedSalary ?? 0);
    return californiaFinalPaycheck(
      payType,
      baseCompensation,
      parsedHoursPerDay ?? 8,
      parsedDaysLate ?? 0,
      parsedUnpaidWages ?? 0
    );
  }, [payType, parsedRate, parsedSalary, parsedHoursPerDay, parsedDaysLate, parsedUnpaidWages, error]);

  const deadlineNote = useMemo(() => {
    if (separationType === "fired") {
      return "Final wages (including earned vacation/PTO) were due immediately on your last day of employment at the place of discharge (Labor Code 201).";
    }
    if (separationType === "quit_notice") {
      return "Because you gave at least 72 hours of notice, final wages were due on your last working day (Labor Code 202).";
    }
    return "Because you quit without 72 hours notice, your employer had up to 72 hours from resignation to deliver your final paycheck (Labor Code 202).";
  }, [separationType]);

  return (
    <div className="container mx-auto max-w-5xl px-4 py-10">
      <div className="grid lg:grid-cols-5 gap-8 items-start">
        <Panel className="lg:col-span-2">
          <ToggleGroup
            label="Pay Type"
            value={payType}
            onChange={(v) => setPayType(v as "hourly" | "salary")}
            accent={ACCENT}
            options={[
              { value: "hourly", label: "Hourly" },
              { value: "salary", label: "Salaried" },
            ]}
          />

          {payType === "hourly" ? (
            <div className="grid grid-cols-2 gap-3">
              <TextField
                id="ca-final-rate"
                label="Hourly Rate"
                value={rate}
                onChange={setRate}
                accent={ACCENT}
                prefix="$"
                placeholder="30.00"
              />
              <TextField
                id="ca-final-hpd"
                label="Hours / Day"
                value={hoursPerDay}
                onChange={setHoursPerDay}
                accent={ACCENT}
                suffix="hrs"
                placeholder="8"
              />
            </div>
          ) : (
            <TextField
              id="ca-final-salary"
              label="Annual Salary"
              value={salary}
              onChange={setSalary}
              accent={ACCENT}
              prefix="$"
              placeholder="62400"
              hint="DLSE daily rate is calculated as Annual Salary ÷ 260"
            />
          )}

          <SelectField
            id="ca-separation"
            label="Separation Type"
            value={separationType}
            onChange={setSeparationType}
            accent={ACCENT}
            options={SEPARATION_OPTIONS}
            hint="Determines your legal deadline for final wage payment"
          />

          <TextField
            id="ca-days-late"
            label="Calendar Days Late"
            value={daysLate}
            onChange={setDaysLate}
            accent={ACCENT}
            suffix="days"
            placeholder="10"
            hint="Calendar days between due date and when paid (max penalty 30 days)"
          />

          <TextField
            id="ca-unpaid-wages"
            label="Unpaid Wages Owed (Optional)"
            value={unpaidWages}
            onChange={setUnpaidWages}
            accent={ACCENT}
            prefix="$"
            placeholder="2400.00"
            hint="Unpaid hours, overtime, or accrued vacation/PTO (e.g. 80 hrs @ $30)"
          />
        </Panel>

        <div className="lg:col-span-3 space-y-5 min-w-0">
          {error && <Notice tone="error">{error}</Notice>}
          {!error && !result && <Notice tone="info">Enter your wage information to calculate California waiting time penalties.</Notice>}
          {result && (
            <>
              <ResultHero
                label="Total Compensation Owed"
                value={usd(result.totalOwed)}
                accent={ACCENT}
                sub={`${usd(result.waitingTimePenalty)} waiting time penalty (${result.penaltyDays} days) + ${usd(result.unpaidWages)} unpaid wages`}
              />

              <div className="grid grid-cols-3 gap-3">
                <StatCard label="Daily Wage Rate" value={usd(result.dailyRate)} />
                <StatCard label={`Penalty (${result.penaltyDays} days)`} value={usd(result.waitingTimePenalty)} />
                <StatCard label="30-Day Max Penalty" value={usd(result.maxPenalty)} />
              </div>

              <div className="p-4 rounded-2xl bg-rose-50 border border-rose-100 text-xs text-rose-900 leading-relaxed font-medium">
                ⚖️ <strong>Legal Due Date:</strong> {deadlineNote} Under Labor Code 203, failure to pay willfully accrues your full daily rate ({usd(result.dailyRate)}/day) for every calendar day late up to 30 days.
              </div>

              <Panel>
                <h3 className="text-base font-bold text-slate-900 mb-2">Recovery Breakdown</h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm border-collapse">
                    <thead>
                      <tr className="border-b border-slate-200 text-slate-800 font-bold bg-slate-50 text-left">
                        <th className="p-3">Component</th>
                        <th className="p-3">Calculation</th>
                        <th className="p-3 text-right">Amount Owed</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      <tr>
                        <td className="p-3 font-semibold text-slate-700">Unpaid Earned Wages / PTO</td>
                        <td className="p-3 font-mono text-slate-500">Accrued wages owed</td>
                        <td className="p-3 font-mono text-right font-semibold text-slate-800">{usd(result.unpaidWages)}</td>
                      </tr>
                      <tr>
                        <td className="p-3 font-semibold text-rose-600">Waiting Time Penalty (LC 203)</td>
                        <td className="p-3 font-mono text-rose-600">
                          {usd(result.dailyRate)}/day × {result.penaltyDays} calendar day(s)
                          {result.daysLate > 30 ? " (capped at 30)" : ""}
                        </td>
                        <td className="p-3 font-mono text-right font-semibold text-rose-600">{usd(result.waitingTimePenalty)}</td>
                      </tr>
                      <tr className="bg-slate-50/70 font-bold">
                        <td className="p-3 text-slate-900">Total Recovery Owed</td>
                        <td className="p-3 text-slate-400">Wages + LC 203 Penalty</td>
                        <td className="p-3 font-mono text-right text-slate-900">{usd(result.totalOwed)}</td>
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
