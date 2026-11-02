"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { shiftDifferential, DifferentialType } from "@/lib/calculators/pay";
import { num, parseNumber, usd } from "@/lib/calculators/money";
import { Notice, Panel, ResultHero, StatCard, TextField, ToggleGroup } from "@/components/tools/calc-ui";

const ACCENT = "violet" as const;

export default function ShiftDifferentialClient() {
  const [base, setBase] = useState("20");
  const [type, setType] = useState<DifferentialType>("flat");
  const [amount, setAmount] = useState("2");
  const [diffHours, setDiffHours] = useState("16");
  const [totalHours, setTotalHours] = useState("40");

  const b = parseNumber(base);
  const a = parseNumber(amount);
  const d = parseNumber(diffHours);
  const t = parseNumber(totalHours);

  const error = useMemo(() => {
    if ([b, a, d, t].some((v) => v !== null && Number.isNaN(v))) return "Enter valid numbers.";
    if ([b, a, d, t].some((v) => v !== null && (v as number) < 0)) return "Values can't be negative.";
    if (d !== null && t !== null && d > t) return "Differential hours can't be more than your total hours.";
    return null;
  }, [b, a, d, t]);

  const result = !error && b !== null && b > 0 && a !== null && d !== null && t !== null && t > 0 ? shiftDifferential(b, type, a, d, t) : null;

  return (
    <div className="container mx-auto max-w-5xl px-4 py-10">
      <div className="grid lg:grid-cols-5 gap-8 items-start">
        <Panel className="lg:col-span-2">
          <TextField id="sd-base" label="Base hourly rate" value={base} onChange={setBase} accent={ACCENT} prefix="$" placeholder="20" />
          <ToggleGroup
            label="Differential type"
            accent={ACCENT}
            value={type}
            onChange={(v) => setType(v as DifferentialType)}
            options={[{ value: "flat", label: "$ per hour" }, { value: "percent", label: "% of base rate" }]}
          />
          <TextField id="sd-amount" label={type === "flat" ? "Differential per hour" : "Differential percentage"} value={amount} onChange={setAmount} accent={ACCENT} prefix={type === "flat" ? "$" : undefined} suffix={type === "percent" ? "%" : undefined} />
          <TextField id="sd-hours" label="Hours that earn the differential" value={diffHours} onChange={setDiffHours} accent={ACCENT} suffix="hrs" />
          <TextField id="sd-total" label="Total hours worked this week" value={totalHours} onChange={setTotalHours} accent={ACCENT} suffix="hrs" />
        </Panel>

        <div className="lg:col-span-3 space-y-5 min-w-0">
          {error && <Notice tone="error">{error}</Notice>}
          {!error && !result && <Notice tone="info">Enter your base rate and hours to see your shift differential pay.</Notice>}
          {result && (
            <>
              <ResultHero label="Total pay for the week" value={usd(result.totalPay)} copyValue={result.totalPay.toFixed(2)} accent={ACCENT} sub={`Blended rate ${usd(result.blendedRate)} an hour across ${num(t as number)} hours`} />
              <div className="grid grid-cols-2 gap-3">
                <StatCard label="Differential pay" value={usd(result.differentialPay)} />
                <StatCard label="Rate on differential hours" value={`${usd(result.differentialRate)} / hr`} />
                <StatCard label="Base pay" value={usd(result.basePay)} />
                <StatCard label="Blended hourly rate" value={`${usd(result.blendedRate)} / hr`} />
              </div>
              {(t as number) > 40 && (
                <Notice tone="warn" title="You're over 40 hours">
                  Overtime is calculated on your blended rate, which includes the differential. Run it through the{" "}
                  <Link href="/tools/weighted-overtime-calculator" className="font-bold underline">weighted overtime calculator</Link> for the premium.
                </Notice>
              )}
              <p className="text-xs text-slate-400 leading-relaxed">Gross pay before taxes and before any overtime premium.</p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
