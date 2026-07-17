"use client";

import { useMemo, useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import CopyButton from "@/components/tools/CopyButton";

export default function OvertimeCalculatorClient() {
  const [hourlyRate, setHourlyRate] = useState(22);
  const [hoursWorked, setHoursWorked] = useState(46);
  const [threshold, setThreshold] = useState(40);
  const [multiplier, setMultiplier] = useState(1.5);

  const stats = useMemo(() => {
    const regularHours = Math.min(hoursWorked, threshold);
    const overtimeHours = Math.max(0, hoursWorked - threshold);
    const regularPay = regularHours * hourlyRate;
    const overtimeRate = hourlyRate * multiplier;
    const overtimePay = overtimeHours * overtimeRate;
    return { regularHours, overtimeHours, regularPay, overtimeRate, overtimePay, totalPay: regularPay + overtimePay };
  }, [hourlyRate, hoursWorked, threshold, multiplier]);

  return (
    <div className="container mx-auto max-w-4xl px-4 py-8">
      <div className="grid md:grid-cols-2 gap-8 bg-white border border-slate-100 rounded-3xl p-8">
        <div className="space-y-5">
          <div className="space-y-2">
            <Label htmlFor="rate">Regular Hourly Rate</Label>
            <Input id="rate" type="number" min={0} step={0.01} value={hourlyRate} onChange={(e) => setHourlyRate(Math.max(0, Number(e.target.value)))} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="hours">Hours Worked This Week</Label>
            <Input id="hours" type="number" min={0} step={0.25} value={hoursWorked} onChange={(e) => setHoursWorked(Math.max(0, Number(e.target.value)))} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="threshold">Overtime Threshold (hours/week)</Label>
            <Input id="threshold" type="number" min={0} value={threshold} onChange={(e) => setThreshold(Math.max(0, Number(e.target.value)))} />
            <p className="text-xs text-slate-400">Federal FLSA default is 40. Some states set a lower weekly threshold or add daily overtime rules.</p>
          </div>
          <div className="space-y-2">
            <Label htmlFor="multiplier">Overtime Multiplier</Label>
            <Input id="multiplier" type="number" min={1} step={0.1} value={multiplier} onChange={(e) => setMultiplier(Math.max(1, Number(e.target.value)))} />
            <p className="text-xs text-slate-400">1.5 for standard time-and-a-half; use 2.0 to model double-time.</p>
          </div>
        </div>

        <div className="bg-blue-50 rounded-2xl p-6 flex flex-col justify-center space-y-4">
          <div>
            <p className="text-xs font-bold text-blue-600 uppercase tracking-widest mb-1">Total Gross Pay</p>
            <div className="flex items-center gap-2">
              <p className="text-4xl font-bold text-slate-900">${stats.totalPay.toFixed(2)}</p>
              <CopyButton value={stats.totalPay.toFixed(2)} />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 pt-2 border-t border-blue-100">
            <div>
              <p className="text-[11px] text-slate-500 uppercase tracking-widest">Regular Pay</p>
              <p className="font-bold text-slate-800">${stats.regularPay.toFixed(2)}</p>
              <p className="text-xs text-slate-400">{stats.regularHours}h</p>
            </div>
            <div>
              <p className="text-[11px] text-slate-500 uppercase tracking-widest">Overtime Pay</p>
              <p className="font-bold text-slate-800">${stats.overtimePay.toFixed(2)}</p>
              <p className="text-xs text-slate-400">{stats.overtimeHours}h @ ${stats.overtimeRate.toFixed(2)}/h</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
