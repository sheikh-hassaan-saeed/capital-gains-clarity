"use client";

import { useMemo, useState } from "react";
import { timeAndAHalf } from "@/lib/calculators/pay";
import { num, parseNumber, usd } from "@/lib/calculators/money";
import { Notice, Panel, ResultHero, StatCard, TextField, ToggleGroup } from "@/components/tools/calc-ui";

const ACCENT = "indigo" as const;

export default function TimeAndAHalfClient() {
  const [rate, setRate] = useState("20");
  const [otHours, setOtHours] = useState("5");
  const [regHours, setRegHours] = useState("40");
  const [mult, setMult] = useState("1.5");

  const r = parseNumber(rate);
  const o = parseNumber(otHours);
  const g = parseNumber(regHours);

  const error = useMemo(() => {
    if ([r, o, g].some((v) => v !== null && Number.isNaN(v))) return "Enter valid numbers.";
    if ([r, o, g].some((v) => v !== null && (v as number) < 0)) return "Values can't be negative.";
    return null;
  }, [r, o, g]);

  const result = !error && r !== null && r > 0 ? timeAndAHalf(r, o ?? 0, g ?? 0, Number(mult)) : null;
  const label = mult === "2" ? "Double time rate" : "Time and a half rate";

  return (
    <div className="container mx-auto max-w-5xl px-4 py-10">
      <div className="grid lg:grid-cols-5 gap-8 items-start">
        <Panel className="lg:col-span-2">
          <TextField id="tah-rate" label="Hourly rate" value={rate} onChange={setRate} accent={ACCENT} prefix="$" placeholder="20" />
          <TextField id="tah-ot" label="Overtime hours" value={otHours} onChange={setOtHours} accent={ACCENT} suffix="hrs" />
          <TextField id="tah-reg" label="Regular hours (optional)" value={regHours} onChange={setRegHours} accent={ACCENT} suffix="hrs" hint="Hours paid at your base rate, to see the full week." />
          <ToggleGroup
            label="Multiplier"
            accent={ACCENT}
            value={mult}
            onChange={setMult}
            options={[{ value: "1.5", label: "Time and a half (1.5×)" }, { value: "2", label: "Double time (2×)" }]}
          />
        </Panel>

        <div className="lg:col-span-3 space-y-5 min-w-0">
          {error && <Notice tone="error">{error}</Notice>}
          {!error && !result && <Notice tone="info">Enter your hourly rate to see your overtime rate.</Notice>}
          {result && (
            <>
              <ResultHero label={label} value={`${usd(result.overtimeRate)} / hr`} copyValue={result.overtimeRate.toFixed(2)} accent={ACCENT} sub={`${usd(r as number)} × ${mult}`} />
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                <StatCard label={`Overtime pay (${num(o ?? 0)} hrs)`} value={usd(result.overtimePay)} />
                <StatCard label={`Regular pay (${num(g ?? 0)} hrs)`} value={usd(result.regularPay)} />
                <StatCard label="Total gross pay" value={usd(result.totalPay)} />
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">Gross pay before taxes. Paid more than one hourly rate this week? Use the weighted overtime calculator so the overtime rate reflects both.</p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
