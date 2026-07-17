"use client";

import { useMemo, useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import CopyButton from "@/components/tools/CopyButton";

function parseTimeToMinutes(value: string): number | null {
  if (!value) return null;
  const [h, m] = value.split(":").map(Number);
  if (Number.isNaN(h) || Number.isNaN(m)) return null;
  return h * 60 + m;
}

export default function TimeDurationCalculatorClient() {
  const [startTime, setStartTime] = useState("09:00");
  const [endTime, setEndTime] = useState("17:30");

  const stats = useMemo(() => {
    const start = parseTimeToMinutes(startTime);
    const end = parseTimeToMinutes(endTime);
    if (start === null || end === null) return null;
    const crossesMidnight = end < start;
    const totalMinutes = crossesMidnight ? 24 * 60 - start + end : end - start;
    const hours = Math.floor(totalMinutes / 60);
    const minutes = totalMinutes % 60;
    const decimalHours = totalMinutes / 60;
    return { totalMinutes, hours, minutes, decimalHours, crossesMidnight };
  }, [startTime, endTime]);

  return (
    <div className="container mx-auto max-w-3xl px-4 py-8">
      <div className="grid md:grid-cols-2 gap-6 bg-white border border-slate-100 rounded-3xl p-8">
        <div className="space-y-2">
          <Label htmlFor="start">Start Time</Label>
          <Input id="start" type="time" value={startTime} onChange={(e) => setStartTime(e.target.value)} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="end">End Time</Label>
          <Input id="end" type="time" value={endTime} onChange={(e) => setEndTime(e.target.value)} />
        </div>
      </div>

      {stats && (
        <div className="mt-6 bg-cyan-50 rounded-2xl p-6 text-center space-y-2">
          <p className="text-xs font-bold text-cyan-600 uppercase tracking-widest">Duration</p>
          <div className="flex items-center justify-center gap-2">
            <p className="text-4xl font-bold text-slate-900">{stats.hours}h {stats.minutes}m</p>
            <CopyButton value={`${stats.hours}h ${stats.minutes}m`} />
          </div>
          <p className="text-sm text-slate-500">{stats.decimalHours.toFixed(2)} decimal hours · {stats.totalMinutes} minutes total</p>
          {stats.crossesMidnight && <p className="text-xs text-amber-600">Spans midnight — counted into the next day.</p>}
        </div>
      )}
    </div>
  );
}
