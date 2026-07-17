"use client";

import { useMemo, useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import CopyButton from "@/components/tools/CopyButton";

const PAY_PERIOD_OPTIONS = [
  { id: "weekly", label: "Weekly", periodsPerYear: 52 },
  { id: "biweekly", label: "Biweekly (every 2 weeks)", periodsPerYear: 26 },
  { id: "semimonthly", label: "Semimonthly (twice a month)", periodsPerYear: 24 },
  { id: "monthly", label: "Monthly", periodsPerYear: 12 },
];

export default function PTOCalculatorClient() {
  const [annualDays, setAnnualDays] = useState(15);
  const [frequency, setFrequency] = useState("biweekly");
  const [periodsElapsed, setPeriodsElapsed] = useState(13);
  const [daysUsed, setDaysUsed] = useState(3);

  const stats = useMemo(() => {
    const freq = PAY_PERIOD_OPTIONS.find((f) => f.id === frequency) ?? PAY_PERIOD_OPTIONS[1];
    const accrualPerPeriod = annualDays / freq.periodsPerYear;
    const accruedToDate = accrualPerPeriod * periodsElapsed;
    const balance = accruedToDate - daysUsed;
    return { periodsPerYear: freq.periodsPerYear, accrualPerPeriod, accruedToDate, balance };
  }, [annualDays, frequency, periodsElapsed, daysUsed]);

  return (
    <div className="container mx-auto max-w-4xl px-4 py-8">
      <div className="grid md:grid-cols-2 gap-8 bg-white border border-slate-100 rounded-3xl p-8">
        <div className="space-y-5">
          <div className="space-y-2">
            <Label htmlFor="annual">Annual PTO Allotment (days)</Label>
            <Input id="annual" type="number" min={0} step={0.5} value={annualDays} onChange={(e) => setAnnualDays(Math.max(0, Number(e.target.value)))} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="frequency">Pay Period Frequency</Label>
            <Select value={frequency} onValueChange={setFrequency}>
              <SelectTrigger id="frequency"><SelectValue /></SelectTrigger>
              <SelectContent>
                {PAY_PERIOD_OPTIONS.map((f) => <SelectItem key={f.id} value={f.id}>{f.label}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="periods">Pay Periods Elapsed This Year</Label>
            <Input id="periods" type="number" min={0} value={periodsElapsed} onChange={(e) => setPeriodsElapsed(Math.max(0, Number(e.target.value)))} />
            <p className="text-xs text-slate-400">How many pay periods have completed since your accrual year started.</p>
          </div>
          <div className="space-y-2">
            <Label htmlFor="used">PTO Days Used So Far</Label>
            <Input id="used" type="number" min={0} step={0.5} value={daysUsed} onChange={(e) => setDaysUsed(Math.max(0, Number(e.target.value)))} />
          </div>
        </div>

        <div className="bg-indigo-50 rounded-2xl p-6 flex flex-col justify-center space-y-4">
          <div>
            <p className="text-xs font-bold text-indigo-500 uppercase tracking-widest mb-1">Current PTO Balance</p>
            <div className="flex items-center gap-2">
              <p className="text-4xl font-bold text-slate-900">{stats.balance.toFixed(2)}</p>
              <CopyButton value={stats.balance.toFixed(2)} />
            </div>
            <p className="text-xs text-slate-500">days available</p>
          </div>
          <div className="grid grid-cols-2 gap-4 pt-2 border-t border-indigo-100">
            <div>
              <p className="text-[11px] text-slate-500 uppercase tracking-widest">Accrual / Period</p>
              <p className="font-bold text-slate-800">{stats.accrualPerPeriod.toFixed(3)} days</p>
            </div>
            <div>
              <p className="text-[11px] text-slate-500 uppercase tracking-widest">Accrued to Date</p>
              <p className="font-bold text-slate-800">{stats.accruedToDate.toFixed(2)} days</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
