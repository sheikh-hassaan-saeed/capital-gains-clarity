"use client";

import { useMemo, useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import CopyButton from "@/components/tools/CopyButton";

export default function UnixTimestampConverterClient() {
  const [timestampInput, setTimestampInput] = useState(() => Math.floor(Date.now() / 1000).toString());
  const [dateInput, setDateInput] = useState(() => new Date().toISOString().slice(0, 10));
  const [timeInput, setTimeInput] = useState(() => new Date().toISOString().slice(11, 16));

  const fromTimestamp = useMemo(() => {
    const raw = Number(timestampInput);
    if (!timestampInput || Number.isNaN(raw)) return null;
    // Values above 10 billion are almost certainly milliseconds, not seconds (seconds won't reach that until the year 2286).
    const ms = Math.abs(raw) > 10_000_000_000 ? raw : raw * 1000;
    const date = new Date(ms);
    if (Number.isNaN(date.getTime())) return null;
    return date;
  }, [timestampInput]);

  const fromDate = useMemo(() => {
    if (!dateInput || !timeInput) return null;
    const iso = `${dateInput}T${timeInput}:00Z`;
    const date = new Date(iso);
    if (Number.isNaN(date.getTime())) return null;
    return Math.floor(date.getTime() / 1000);
  }, [dateInput, timeInput]);

  return (
    <div className="container mx-auto max-w-4xl px-4 py-8 grid md:grid-cols-2 gap-6">
      <div className="bg-white border border-slate-100 rounded-2xl p-6 space-y-4">
        <h2 className="font-bold text-slate-800 text-sm">Timestamp → Date</h2>
        <div className="space-y-2">
          <Label htmlFor="ts">Unix Timestamp</Label>
          <div className="flex gap-2">
            <Input id="ts" value={timestampInput} onChange={(e) => setTimestampInput(e.target.value.trim())} />
            <Button type="button" variant="outline" onClick={() => setTimestampInput(Math.floor(Date.now() / 1000).toString())}>Now</Button>
          </div>
          <p className="text-xs text-slate-400">Accepts seconds or milliseconds — detected automatically.</p>
        </div>
        {fromTimestamp ? (
          <div className="bg-cyan-50 rounded-xl p-4 space-y-1">
            <div className="flex items-center justify-between">
              <p className="font-mono text-sm text-slate-700">{fromTimestamp.toUTCString()}</p>
              <CopyButton value={fromTimestamp.toISOString()} />
            </div>
            <p className="text-xs text-slate-500">ISO 8601: {fromTimestamp.toISOString()}</p>
            <p className="text-xs text-slate-500">Local: {fromTimestamp.toLocaleString()}</p>
          </div>
        ) : (
          <p className="text-xs text-rose-500">Enter a valid numeric timestamp.</p>
        )}
      </div>

      <div className="bg-white border border-slate-100 rounded-2xl p-6 space-y-4">
        <h2 className="font-bold text-slate-800 text-sm">Date → Timestamp</h2>
        <div className="grid grid-cols-2 gap-2">
          <div className="space-y-2">
            <Label htmlFor="date">Date (UTC)</Label>
            <Input id="date" type="date" value={dateInput} onChange={(e) => setDateInput(e.target.value)} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="time">Time (UTC)</Label>
            <Input id="time" type="time" value={timeInput} onChange={(e) => setTimeInput(e.target.value)} />
          </div>
        </div>
        {fromDate !== null ? (
          <div className="bg-cyan-50 rounded-xl p-4 space-y-1">
            <div className="flex items-center justify-between">
              <p className="font-mono text-lg font-bold text-slate-800">{fromDate}</p>
              <CopyButton value={fromDate.toString()} />
            </div>
            <p className="text-xs text-slate-500">Milliseconds: {fromDate * 1000}</p>
          </div>
        ) : (
          <p className="text-xs text-rose-500">Enter a valid date and time.</p>
        )}
      </div>
    </div>
  );
}
