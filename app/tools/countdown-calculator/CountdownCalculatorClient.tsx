"use client";

import { useEffect, useMemo, useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

function nextOccurrence(month: number, day: number, hour = 0): Date {
  const now = new Date();
  let year = now.getFullYear();
  let target = new Date(year, month, day, hour, 0, 0);
  if (target.getTime() <= now.getTime()) {
    year += 1;
    target = new Date(year, month, day, hour, 0, 0);
  }
  return target;
}

function presetTargets() {
  return [
    { label: "New Year's Day", date: nextOccurrence(0, 1) },
    { label: "Christmas", date: nextOccurrence(11, 25) },
    { label: "Halloween", date: nextOccurrence(9, 31) },
  ];
}

export default function CountdownCalculatorClient() {
  const [targetInput, setTargetInput] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 30);
    return d.toISOString().slice(0, 16);
  });
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const interval = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  const remaining = useMemo(() => {
    const target = new Date(targetInput);
    if (Number.isNaN(target.getTime())) return null;
    const diffMs = target.getTime() - now.getTime();
    const past = diffMs < 0;
    const abs = Math.abs(diffMs);
    const days = Math.floor(abs / 86_400_000);
    const hours = Math.floor((abs % 86_400_000) / 3_600_000);
    const minutes = Math.floor((abs % 3_600_000) / 60_000);
    const seconds = Math.floor((abs % 60_000) / 1000);
    return { days, hours, minutes, seconds, past };
  }, [targetInput, now]);

  return (
    <div className="container mx-auto max-w-3xl px-4 py-8">
      <div className="bg-white border border-slate-100 rounded-3xl p-8 space-y-5">
        <div className="space-y-2">
          <Label htmlFor="target">Target Date &amp; Time</Label>
          <Input id="target" type="datetime-local" value={targetInput} onChange={(e) => setTargetInput(e.target.value)} />
        </div>
        <div className="flex flex-wrap gap-2">
          {presetTargets().map((p) => (
            <Button key={p.label} type="button" variant="outline" size="sm" onClick={() => setTargetInput(p.date.toISOString().slice(0, 16))}>
              {p.label}
            </Button>
          ))}
        </div>
      </div>

      {remaining && (
        <div className="mt-6 bg-purple-50 rounded-2xl p-8 text-center">
          <p className="text-xs font-bold text-purple-600 uppercase tracking-widest mb-4">
            {remaining.past ? "Time Since" : "Time Remaining"}
          </p>
          <div className="grid grid-cols-4 gap-3">
            {[
              { label: "Days", value: remaining.days },
              { label: "Hours", value: remaining.hours },
              { label: "Minutes", value: remaining.minutes },
              { label: "Seconds", value: remaining.seconds },
            ].map((unit) => (
              <div key={unit.label} className="bg-white rounded-xl p-3">
                <p className="text-2xl font-bold text-slate-900">{unit.value}</p>
                <p className="text-[10px] text-slate-400 uppercase tracking-widest">{unit.label}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
