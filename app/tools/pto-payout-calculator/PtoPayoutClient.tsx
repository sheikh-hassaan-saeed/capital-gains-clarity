"use client";

import { useMemo, useState } from "react";
import { ptoPayout, PTO_PAYOUT_REQUIRED } from "@/lib/calculators/pay";
import { salaryToHourly } from "@/lib/calculators/salary";
import { STATE_LIST } from "@/lib/calculators/state-tax";
import { num, parseNumber, usd } from "@/lib/calculators/money";
import { Notice, Panel, ResultHero, SelectField, StatCard, TextField, ToggleGroup } from "@/components/tools/calc-ui";

const ACCENT = "emerald" as const;
const STATE_OPTIONS = STATE_LIST.map((s) => ({ value: s.code, label: s.name }));

export default function PtoPayoutClient() {
  const [payType, setPayType] = useState<"hourly" | "salary">("hourly");
  const [wage, setWage] = useState("30");
  const [salary, setSalary] = useState("62400");
  const [weekHours, setWeekHours] = useState("40");
  const [accrued, setAccrued] = useState("80");
  const [state, setState] = useState("CA");

  const w = parseNumber(payType === "hourly" ? wage : salary);
  const wh = parseNumber(weekHours);
  const ac = parseNumber(accrued);

  const error = useMemo(() => {
    if ([w, wh, ac].some((v) => v !== null && Number.isNaN(v))) return "Enter valid numbers.";
    if ([w, wh, ac].some((v) => v !== null && (v as number) < 0)) return "Values can't be negative.";
    if (payType === "salary" && wh !== null && (wh <= 0 || wh > 168)) return "Hours per week must be between 1 and 168.";
    return null;
  }, [w, wh, ac, payType]);

  const hourly = payType === "hourly" ? w : w !== null && wh !== null && wh > 0 ? salaryToHourly(w, wh, 52).hourly : null;
  const result = !error && hourly !== null && hourly > 0 && ac !== null ? ptoPayout(hourly, ac) : null;
  const required = PTO_PAYOUT_REQUIRED.has(state);
  const stateName = STATE_LIST.find((s) => s.code === state)?.name ?? state;

  return (
    <div className="container mx-auto max-w-5xl px-4 py-10">
      <div className="grid lg:grid-cols-5 gap-8 items-start">
        <Panel className="lg:col-span-2">
          <ToggleGroup
            label="Pay type"
            accent={ACCENT}
            value={payType}
            onChange={(v) => setPayType(v as "hourly" | "salary")}
            options={[{ value: "hourly", label: "Hourly" }, { value: "salary", label: "Salary" }]}
          />
          {payType === "hourly" ? (
            <TextField id="pto-wage" label="Hourly rate" value={wage} onChange={setWage} accent={ACCENT} prefix="$" placeholder="30" />
          ) : (
            <>
              <TextField id="pto-salary" label="Annual salary" value={salary} onChange={setSalary} accent={ACCENT} prefix="$" placeholder="62400" />
              <TextField id="pto-weekhours" label="Hours per week" value={weekHours} onChange={setWeekHours} accent={ACCENT} suffix="hrs" />
            </>
          )}
          <TextField id="pto-accrued" label="Unused PTO hours" value={accrued} onChange={setAccrued} accent={ACCENT} suffix="hrs" />
          <SelectField id="pto-state" label="State you work in" value={state} onChange={setState} accent={ACCENT} options={STATE_OPTIONS} />
        </Panel>

        <div className="lg:col-span-3 space-y-5 min-w-0">
          {error && <Notice tone="error">{error}</Notice>}
          {!error && !result && <Notice tone="info">Enter your pay and unused PTO hours to see your payout.</Notice>}
          {result && (
            <>
              <ResultHero label="Gross PTO payout" value={usd(result.gross)} copyValue={result.gross.toFixed(2)} accent={ACCENT} sub={`${num(result.hours)} hours × ${usd(result.hourlyRate)} an hour`} />
              <div className="grid grid-cols-2 gap-3">
                <StatCard label="Federal withholding (22%)" value={usd(result.federalWithholding)} />
                <StatCard label="Social Security + Medicare" value={usd(result.socialSecurity + result.medicare)} />
                <StatCard label="Estimated net, before state tax" value={usd(result.net)} />
                <StatCard label="Hourly rate used" value={`${usd(result.hourlyRate)} / hr`} />
              </div>
              {required ? (
                <Notice tone="info" title={`${stateName}: payout is required`}>
                  State law treats earned, unused vacation as wages that must be paid when employment ends, regardless of what the employer&apos;s policy says. Confirm the final paycheck deadline with your state labor department.
                </Notice>
              ) : (
                <Notice tone="warn" title={`${stateName}: check your employer's policy and state rule`}>
                  {stateName} is not one of the four states we list as requiring payout regardless of policy (California, Colorado, Illinois, and Montana). Elsewhere it usually follows your employer&apos;s written policy or contract, and some states add conditions or treat earned vacation as wages in certain cases. Massachusetts, for example, does. Check your handbook and your state labor department before relying on the number above.
                </Notice>
              )}
              <p className="text-xs text-slate-400 leading-relaxed">Estimate only. Federal withholding uses the 22% flat method for supplemental wages, and state income tax is not included.</p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
