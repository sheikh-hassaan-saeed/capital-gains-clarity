"use client";

import { useMemo, useState } from "react";
import { holidayPay } from "@/lib/calculators/pay";
import { num, parseNumber, usd } from "@/lib/calculators/money";
import { Notice, Panel, ResultHero, StatCard, TextField, ToggleGroup } from "@/components/tools/calc-ui";

const ACCENT = "amber" as const;

export default function HolidayPayClient() {
  const [rate, setRate] = useState("18");
  const [holidayHours, setHolidayHours] = useState("8");
  const [otherHours, setOtherHours] = useState("32");
  const [multChoice, setMultChoice] = useState("1.5");
  const [customMult, setCustomMult] = useState("2.5");

  const r = parseNumber(rate);
  const h = parseNumber(holidayHours);
  const o = parseNumber(otherHours);
  const m = multChoice === "custom" ? parseNumber(customMult) : Number(multChoice);

  const error = useMemo(() => {
    if ([r, h, o, m].some((v) => v !== null && Number.isNaN(v))) return "Enter valid numbers.";
    if ([r, h, o].some((v) => v !== null && (v as number) < 0)) return "Values can't be negative.";
    if (m !== null && m < 0) return "The multiplier can't be negative.";
    return null;
  }, [r, h, o, m]);

  const result = !error && r !== null && r > 0 && h !== null && m !== null ? holidayPay(r, h, m, o ?? 0) : null;

  return (
    <div className="container mx-auto max-w-5xl px-4 py-10">
      <div className="grid lg:grid-cols-5 gap-8 items-start">
        <Panel className="lg:col-span-2">
          <TextField id="hol-rate" label="Hourly rate" value={rate} onChange={setRate} accent={ACCENT} prefix="$" placeholder="18" />
          <TextField id="hol-hours" label="Hours worked on the holiday" value={holidayHours} onChange={setHolidayHours} accent={ACCENT} suffix="hrs" />
          <ToggleGroup
            label="Holiday pay multiplier"
            accent={ACCENT}
            value={multChoice}
            onChange={setMultChoice}
            options={[
              { value: "1", label: "1× (no premium)" },
              { value: "1.5", label: "1.5×" },
              { value: "2", label: "2×" },
              { value: "custom", label: "Custom" },
            ]}
          />
          {multChoice === "custom" && <TextField id="hol-custom" label="Custom multiplier" value={customMult} onChange={setCustomMult} accent={ACCENT} suffix="×" />}
          <TextField id="hol-other" label="Other hours that week (optional)" value={otherHours} onChange={setOtherHours} accent={ACCENT} suffix="hrs" hint="Hours at your regular rate, to compare the full week." />
        </Panel>

        <div className="lg:col-span-3 space-y-5 min-w-0">
          {error && <Notice tone="error">{error}</Notice>}
          {!error && !result && <Notice tone="info">Enter your hourly rate and holiday hours.</Notice>}
          {result && (
            <>
              <ResultHero label="Holiday pay" value={usd(result.holidayPay)} copyValue={result.holidayPay.toFixed(2)} accent={ACCENT} sub={`${num(h as number)} hours at ${usd(result.holidayRate)} an hour (${num(m as number, 2)}×)`} />
              <div className="grid grid-cols-2 gap-3">
                <StatCard label="Extra earned from the premium" value={usd(result.premiumEarned)} />
                <StatCard label="Holiday rate" value={`${usd(result.holidayRate)} / hr`} />
                <StatCard label="Total for the week" value={usd(result.weekTotal)} />
                <StatCard label="Week with no premium" value={usd(result.weekTotalAtRegularRate)} />
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">Gross pay before taxes. If the week passes 40 hours, overtime may also apply. Use the overtime calculator to add it.</p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
