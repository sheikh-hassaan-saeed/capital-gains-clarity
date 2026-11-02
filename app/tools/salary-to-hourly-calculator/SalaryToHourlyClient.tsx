"use client";

import { useMemo, useState } from "react";
import { hourlyToSalary, salaryToHourly } from "@/lib/calculators/salary";
import { parseNumber, usd } from "@/lib/calculators/money";
import { Notice, Panel, ResultHero, StatCard, TextField, ToggleGroup } from "@/components/tools/calc-ui";

const ACCENT = "sky" as const;

export default function SalaryToHourlyClient() {
  const [mode, setMode] = useState<"salary" | "hourly">("salary");
  const [salary, setSalary] = useState("50000");
  const [wage, setWage] = useState("25");
  const [hours, setHours] = useState("40");
  const [weeks, setWeeks] = useState("52");

  const h = parseNumber(hours);
  const w = parseNumber(weeks);
  const input = parseNumber(mode === "salary" ? salary : wage);

  const error = useMemo(() => {
    if ([h, w, input].some((v) => v !== null && Number.isNaN(v))) return "Enter valid numbers.";
    if (h !== null && (h <= 0 || h > 168)) return "Hours per week must be between 1 and 168.";
    if (w !== null && (w <= 0 || w > 52)) return "Paid weeks per year must be between 1 and 52.";
    if (input !== null && input < 0) return "Pay can't be negative.";
    return null;
  }, [h, w, input]);

  const ready = !error && h !== null && w !== null && input !== null && input > 0;
  const result = ready ? salaryToHourly(mode === "salary" ? (input as number) : hourlyToSalary(input as number, h as number, w as number), h as number, w as number) : null;

  return (
    <div className="container mx-auto max-w-5xl px-4 py-10">
      <div className="grid lg:grid-cols-5 gap-8 items-start">
        <Panel className="lg:col-span-2">
          <ToggleGroup
            label="Convert"
            accent={ACCENT}
            value={mode}
            onChange={(v) => setMode(v as "salary" | "hourly")}
            options={[{ value: "salary", label: "Salary to hourly" }, { value: "hourly", label: "Hourly to salary" }]}
          />
          {mode === "salary" ? (
            <TextField id="s2h-salary" label="Annual salary" value={salary} onChange={setSalary} accent={ACCENT} prefix="$" placeholder="50000" />
          ) : (
            <TextField id="s2h-wage" label="Hourly wage" value={wage} onChange={setWage} accent={ACCENT} prefix="$" placeholder="25" />
          )}
          <TextField id="s2h-hours" label="Hours per week" value={hours} onChange={setHours} accent={ACCENT} suffix="hrs" />
          <TextField id="s2h-weeks" label="Paid weeks per year" value={weeks} onChange={setWeeks} accent={ACCENT} suffix="wks" hint="52 if you're paid for vacation and holidays." />
        </Panel>

        <div className="lg:col-span-3 space-y-5 min-w-0">
          {error && <Notice tone="error">{error}</Notice>}
          {!error && !result && <Notice tone="info">Enter a {mode === "salary" ? "salary" : "wage"} to convert.</Notice>}
          {result && (
            <>
              <ResultHero
                label={mode === "salary" ? "Hourly rate" : "Annual salary"}
                value={mode === "salary" ? usd(result.hourly) : usd(result.annual, 0)}
                copyValue={mode === "salary" ? result.hourly.toFixed(2) : result.annual.toFixed(0)}
                accent={ACCENT}
                sub={mode === "salary" ? `${usd(result.annual, 0)} a year over ${Number(h) * Number(w)} hours` : `${usd(result.hourly)} an hour over ${Number(h) * Number(w)} hours`}
              />
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                <StatCard label="Daily (5-day week)" value={usd(result.daily)} />
                <StatCard label="Weekly" value={usd(result.weekly)} />
                <StatCard label="Every two weeks" value={usd(result.biweekly)} />
                <StatCard label="Twice a month" value={usd(result.semimonthly)} />
                <StatCard label="Monthly" value={usd(result.monthly)} />
                <StatCard label="Annual" value={usd(result.annual, 0)} />
                <StatCard label="Time and a half" value={usd(result.overtimeRate)} />
                <StatCard label="Double time" value={usd(result.doubleTimeRate)} />
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">Pay-period amounts are before taxes and deductions. Use the paycheck calculator for take-home pay.</p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
