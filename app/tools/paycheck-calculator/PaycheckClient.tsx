"use client";

import { useMemo, useState } from "react";
import {
  calculatePaycheck,
  FILING_LABELS,
  FREQUENCY_LABELS,
  FilingStatus,
  PayFrequency,
  TAX_YEAR,
} from "@/lib/calculators/payroll";
import { STATE_LIST } from "@/lib/calculators/state-tax";
import { parseNumber, pct, usd } from "@/lib/calculators/money";
import { Notice, Panel, ResultHero, SelectField, TextField, ToggleGroup } from "@/components/tools/calc-ui";

const ACCENT = "emerald" as const;

const FREQUENCY_OPTIONS = (Object.keys(FREQUENCY_LABELS) as PayFrequency[]).map((v) => ({ value: v, label: FREQUENCY_LABELS[v] }));
const FILING_OPTIONS = (Object.keys(FILING_LABELS) as FilingStatus[]).map((v) => ({ value: v, label: FILING_LABELS[v] }));
const STATE_OPTIONS = STATE_LIST.map((s) => ({ value: s.code, label: s.name }));

/** An empty box counts as zero for the optional fields; anything non-numeric is an error. */
function optional(raw: string): number {
  const n = parseNumber(raw);
  return n === null ? 0 : n;
}

export default function PaycheckClient() {
  const [payType, setPayType] = useState<"salary" | "hourly">("salary");
  const [amount, setAmount] = useState("60000");
  const [hours, setHours] = useState("40");
  const [frequency, setFrequency] = useState<PayFrequency>("biweekly");
  const [filing, setFiling] = useState<FilingStatus>("single");
  const [state, setState] = useState("CA");
  const [k401, setK401] = useState("0");
  const [hsa, setHsa] = useState("0");
  const [postTax, setPostTax] = useState("0");

  const parsed = {
    amount: parseNumber(amount),
    hours: parseNumber(hours),
    k401: parseNumber(k401),
    hsa: parseNumber(hsa),
    postTax: parseNumber(postTax),
  };

  const error = useMemo(() => {
    if (parsed.amount === null) return null;
    if (Number.isNaN(parsed.amount) || parsed.amount < 0) return "Enter a valid pay amount.";
    if (payType === "hourly" && (parsed.hours === null || Number.isNaN(parsed.hours) || parsed.hours <= 0 || parsed.hours > 168)) return "Enter hours per week between 1 and 168.";
    for (const v of [parsed.k401, parsed.hsa, parsed.postTax]) if (v !== null && (Number.isNaN(v) || v < 0)) return "Deductions must be zero or a positive number.";
    if (parsed.k401 !== null && parsed.k401 > 100) return "A 401(k) percentage can't be more than 100.";
    return null;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [amount, hours, k401, hsa, postTax, payType]);

  const result = useMemo(() => {
    if (parsed.amount === null || parsed.amount === 0 || error) return null;
    return calculatePaycheck({
      payType,
      amount: parsed.amount,
      hoursPerWeek: payType === "hourly" ? (parsed.hours as number) : 40,
      frequency,
      filingStatus: filing,
      state,
      k401Percent: optional(k401),
      hsaPerPaycheck: optional(hsa),
      postTaxPerPaycheck: optional(postTax),
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [payType, amount, hours, frequency, filing, state, k401, hsa, postTax, error]);

  const rows = result
    ? [
        { label: "Gross pay", key: "gross" as const, strong: true },
        { label: "401(k) contribution", key: "k401" as const },
        { label: "HSA contribution", key: "hsa" as const },
        { label: "Federal income tax", key: "federal" as const },
        { label: "Social Security", key: "socialSecurity" as const },
        { label: "Medicare", key: "medicare" as const },
        { label: "State income tax (est.)", key: "state" as const },
        { label: "After-tax deductions", key: "postTax" as const },
        { label: "Take-home pay", key: "net" as const, strong: true },
      ]
    : [];

  // Where each dollar of gross pay goes, for the bar.
  const bar = result
    ? [
        { label: "Take-home", value: result.annual.net, color: "bg-emerald-500" },
        { label: "Federal tax", value: result.annual.federal, color: "bg-slate-700" },
        { label: "Social Security & Medicare", value: result.annual.socialSecurity + result.annual.medicare, color: "bg-sky-500" },
        { label: "State tax", value: result.annual.state, color: "bg-amber-500" },
        { label: "Deductions", value: result.annual.k401 + result.annual.hsa + result.annual.postTax, color: "bg-violet-400" },
      ].filter((b) => b.value > 0)
    : [];

  return (
    <div className="container mx-auto max-w-5xl px-4 py-10">
      <div className="grid lg:grid-cols-5 gap-8 items-start">
        <Panel className="lg:col-span-2">
          <ToggleGroup
            label="Pay type"
            accent={ACCENT}
            value={payType}
            onChange={(v) => setPayType(v as "salary" | "hourly")}
            options={[{ value: "salary", label: "Salary" }, { value: "hourly", label: "Hourly" }]}
          />
          <TextField
            id="pay-amount"
            label={payType === "salary" ? "Annual salary" : "Hourly wage"}
            value={amount}
            onChange={setAmount}
            accent={ACCENT}
            prefix="$"
            placeholder={payType === "salary" ? "60000" : "25"}
          />
          {payType === "hourly" && (
            <TextField id="pay-hours" label="Hours per week" value={hours} onChange={setHours} accent={ACCENT} suffix="hrs" hint="Assumes no overtime." />
          )}
          <SelectField id="pay-frequency" label="Pay frequency" value={frequency} onChange={(v) => setFrequency(v as PayFrequency)} accent={ACCENT} options={FREQUENCY_OPTIONS} />
          <SelectField id="pay-filing" label="Federal filing status" value={filing} onChange={(v) => setFiling(v as FilingStatus)} accent={ACCENT} options={FILING_OPTIONS} />
          <SelectField id="pay-state" label="State" value={state} onChange={setState} accent={ACCENT} options={STATE_OPTIONS} />
          <div className="grid grid-cols-2 gap-4">
            <TextField id="pay-401k" label="401(k)" value={k401} onChange={setK401} accent={ACCENT} suffix="% pay" />
            <TextField id="pay-hsa" label="HSA" value={hsa} onChange={setHsa} accent={ACCENT} prefix="$" suffix="/check" />
          </div>
          <TextField id="pay-posttax" label="After-tax deductions per paycheck" value={postTax} onChange={setPostTax} accent={ACCENT} prefix="$" hint="Roth 401(k), union dues, garnishments, and so on." />
        </Panel>

        <div className="lg:col-span-3 space-y-5 min-w-0">
          {error && <Notice tone="error">{error}</Notice>}
          {!error && !result && <Notice tone="info">Enter a salary or hourly wage to see your take-home pay.</Notice>}

          {result && (
            <>
              <ResultHero
                label={`Take-home pay, ${FREQUENCY_LABELS[frequency].toLowerCase()}`}
                value={usd(result.perPaycheck.net)}
                accent={ACCENT}
                sub={`${usd(result.monthly.net)} a month · ${usd(result.annual.net, 0)} a year · ${pct(result.effectiveTaxRate * 100)} of gross goes to taxes`}
              />

              <Panel>
                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Where your gross pay goes</p>
                  <div className="flex h-3 w-full overflow-hidden rounded-full bg-slate-100" role="img" aria-label="Breakdown of gross pay">
                    {bar.map((b) => (
                      <div key={b.label} className={b.color} style={{ width: `${(b.value / result.annual.gross) * 100}%` }} title={`${b.label}: ${usd(b.value, 0)}`} />
                    ))}
                  </div>
                  <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-slate-500">
                    {bar.map((b) => (
                      <li key={b.label} className="flex items-center gap-1.5">
                        <span className={`inline-block h-2 w-2 rounded-full ${b.color}`} />
                        {b.label} {pct((b.value / result.annual.gross) * 100, 0)}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-sm border-collapse">
                    <thead>
                      <tr className="border-b border-slate-200 text-slate-800 font-bold bg-slate-50 text-left">
                        <th className="p-3">Item</th>
                        <th className="p-3 text-right">Per paycheck</th>
                        <th className="p-3 text-right">Monthly</th>
                        <th className="p-3 text-right">Yearly</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {rows.map((r) => {
                        const deduction = r.key !== "gross" && r.key !== "net";
                        const show = (n: number) => (deduction ? (n > 0 ? `−${usd(n)}` : usd(0)) : usd(n));
                        return (
                          <tr key={r.key} className={r.strong ? "bg-slate-50 font-bold text-slate-900" : "text-slate-600"}>
                            <td className="p-3">{r.label}</td>
                            <td className="p-3 text-right font-mono whitespace-nowrap">{show(result.perPaycheck[r.key])}</td>
                            <td className="p-3 text-right font-mono whitespace-nowrap">{show(result.monthly[r.key])}</td>
                            <td className="p-3 text-right font-mono whitespace-nowrap">{show(result.annual[r.key])}</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                <p className="text-xs text-slate-400 leading-relaxed">
                  {TAX_YEAR} federal brackets and standard deduction, Social Security and Medicare, and an estimate of state income tax. Your top federal bracket is {pct(result.marginalFederalRate * 100, 0)} on {usd(result.federalTaxableIncome, 0)} of taxable income. State tax uses single-filer brackets (doubled for married) and leaves out local taxes and state disability or paid-leave taxes.
                </p>
              </Panel>

              {result.notes.map((n) => (
                <Notice key={n} tone="warn">{n}</Notice>
              ))}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
