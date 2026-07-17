"use client";

import { useMemo, useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import CopyButton from "@/components/tools/CopyButton";

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

interface DayEntry {
  clockIn: string;
  clockOut: string;
  breakMinutes: number;
}

function parseTimeToMinutes(value: string): number | null {
  if (!value) return null;
  const [h, m] = value.split(":").map(Number);
  if (Number.isNaN(h) || Number.isNaN(m)) return null;
  return h * 60 + m;
}

function dayHours(entry: DayEntry): number {
  const start = parseTimeToMinutes(entry.clockIn);
  const end = parseTimeToMinutes(entry.clockOut);
  if (start === null || end === null) return 0;
  const raw = end < start ? 24 * 60 - start + end : end - start;
  const net = Math.max(0, raw - entry.breakMinutes);
  return net / 60;
}

export default function TimesheetCalculatorClient() {
  const [entries, setEntries] = useState<DayEntry[]>(
    DAYS.map((_, i) => (i < 5 ? { clockIn: "09:00", clockOut: "17:00", breakMinutes: 30 } : { clockIn: "", clockOut: "", breakMinutes: 0 }))
  );
  const [hourlyRate, setHourlyRate] = useState(0);

  const updateEntry = (index: number, field: keyof DayEntry, value: string | number) => {
    setEntries((prev) => prev.map((e, i) => (i === index ? { ...e, [field]: value } : e)));
  };

  const stats = useMemo(() => {
    const dailyHours = entries.map(dayHours);
    const totalHours = dailyHours.reduce((sum, h) => sum + h, 0);
    const grossPay = totalHours * hourlyRate;
    return { dailyHours, totalHours, grossPay };
  }, [entries, hourlyRate]);

  return (
    <div className="container mx-auto max-w-4xl px-4 py-8">
      <div className="bg-white border border-slate-100 rounded-3xl p-6 overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-xs font-bold text-slate-400 uppercase tracking-widest">
              <th className="pb-3 pr-2">Day</th>
              <th className="pb-3 px-2">Clock In</th>
              <th className="pb-3 px-2">Clock Out</th>
              <th className="pb-3 px-2">Break (min)</th>
              <th className="pb-3 pl-2 text-right">Hours</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {DAYS.map((day, i) => (
              <tr key={day}>
                <td className="py-2 pr-2 font-medium text-slate-700 whitespace-nowrap">{day}</td>
                <td className="py-2 px-2"><Input type="time" value={entries[i].clockIn} onChange={(e) => updateEntry(i, "clockIn", e.target.value)} /></td>
                <td className="py-2 px-2"><Input type="time" value={entries[i].clockOut} onChange={(e) => updateEntry(i, "clockOut", e.target.value)} /></td>
                <td className="py-2 px-2"><Input type="number" min={0} value={entries[i].breakMinutes} onChange={(e) => updateEntry(i, "breakMinutes", Math.max(0, Number(e.target.value)))} className="w-20" /></td>
                <td className="py-2 pl-2 text-right font-mono text-slate-600">{stats.dailyHours[i].toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-6 grid md:grid-cols-2 gap-4">
        <div className="bg-blue-50 rounded-2xl p-6">
          <p className="text-xs font-bold text-blue-600 uppercase tracking-widest mb-1">Weekly Total</p>
          <div className="flex items-center gap-2">
            <p className="text-3xl font-bold text-slate-900">{stats.totalHours.toFixed(2)}h</p>
            <CopyButton value={stats.totalHours.toFixed(2)} />
          </div>
        </div>
        <div className="bg-white border border-slate-100 rounded-2xl p-6 space-y-2">
          <Label htmlFor="rate">Hourly Rate (optional)</Label>
          <Input id="rate" type="number" min={0} step={0.01} value={hourlyRate} onChange={(e) => setHourlyRate(Math.max(0, Number(e.target.value)))} />
          {hourlyRate > 0 && <p className="text-sm text-slate-600">Gross pay: <strong>${stats.grossPay.toFixed(2)}</strong></p>}
        </div>
      </div>
    </div>
  );
}
