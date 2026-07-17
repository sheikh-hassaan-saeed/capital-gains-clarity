"use client";

import { useMemo, useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

/** Same 13-zone list and Intl-based offset technique as TimeZoneConverterClient.tsx. */
const TIME_ZONES = [
  { id: "UTC", label: "UTC" },
  { id: "America/Los_Angeles", label: "Los Angeles (PT)" },
  { id: "America/Denver", label: "Denver (MT)" },
  { id: "America/Chicago", label: "Chicago (CT)" },
  { id: "America/New_York", label: "New York (ET)" },
  { id: "Europe/London", label: "London (GMT/BST)" },
  { id: "Europe/Paris", label: "Paris (CET/CEST)" },
  { id: "Africa/Cairo", label: "Cairo (EET)" },
  { id: "Asia/Dubai", label: "Dubai (GST)" },
  { id: "Asia/Kolkata", label: "Mumbai / Delhi (IST)" },
  { id: "Asia/Singapore", label: "Singapore (SGT)" },
  { id: "Asia/Tokyo", label: "Tokyo (JST)" },
  { id: "Australia/Sydney", label: "Sydney (AEST/AEDT)" },
];

function offsetMinutesAt(date: Date, timeZone: string): number {
  const dtf = new Intl.DateTimeFormat("en-US", {
    timeZone, hourCycle: "h23",
    year: "numeric", month: "2-digit", day: "2-digit",
    hour: "2-digit", minute: "2-digit", second: "2-digit",
  });
  const parts = Object.fromEntries(dtf.formatToParts(date).map((p) => [p.type, p.value]));
  const asUtc = Date.UTC(Number(parts.year), Number(parts.month) - 1, Number(parts.day), Number(parts.hour), Number(parts.minute), Number(parts.second));
  return Math.round((asUtc - date.getTime()) / 60000);
}

function formatHourInZone(utcHour: number, dateStr: string, timeZone: string): string {
  const instant = new Date(`${dateStr}T00:00:00Z`);
  instant.setUTCHours(utcHour);
  return new Intl.DateTimeFormat("en-US", { timeZone, hour: "numeric", hour12: true }).format(instant);
}

export default function MeetingTimeFinderClient() {
  const [zoneA, setZoneA] = useState("America/New_York");
  const [zoneB, setZoneB] = useState("Europe/London");
  const [zoneC, setZoneC] = useState("Asia/Tokyo");
  const [dateStr, setDateStr] = useState(() => new Date().toISOString().slice(0, 10));
  const [workStart, setWorkStart] = useState(9);
  const [workEnd, setWorkEnd] = useState(17);

  const zones = [zoneA, zoneB, zoneC].filter(Boolean);

  const overlapHours = useMemo(() => {
    const hours: number[] = [];
    for (let utcHour = 0; utcHour < 24; utcHour++) {
      const instant = new Date(`${dateStr}T00:00:00Z`);
      instant.setUTCHours(utcHour);
      const allWithinWorkHours = zones.every((zoneId) => {
        const offset = offsetMinutesAt(instant, zoneId);
        const localMinutes = utcHour * 60 + offset;
        const localHour = ((Math.floor(localMinutes / 60) % 24) + 24) % 24;
        return localHour >= workStart && localHour < workEnd;
      });
      if (allWithinWorkHours) hours.push(utcHour);
    }
    return hours;
  }, [zones, dateStr, workStart, workEnd]);

  return (
    <div className="container mx-auto max-w-4xl px-4 py-8">
      <div className="bg-white border border-slate-100 rounded-3xl p-8 space-y-6">
        <div className="grid md:grid-cols-3 gap-4">
          {[{ v: zoneA, set: setZoneA, label: "Person A" }, { v: zoneB, set: setZoneB, label: "Person B" }, { v: zoneC, set: setZoneC, label: "Person C" }].map((p) => (
            <div key={p.label} className="space-y-2">
              <Label>{p.label}&apos;s Time Zone</Label>
              <Select value={p.v} onValueChange={p.set}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {TIME_ZONES.map((z) => <SelectItem key={z.id} value={z.id}>{z.label}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
          ))}
        </div>
        <div className="grid md:grid-cols-3 gap-4">
          <div className="space-y-2">
            <Label htmlFor="date">Date</Label>
            <Input id="date" type="date" value={dateStr} onChange={(e) => setDateStr(e.target.value)} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="work-start">Working Hours Start (local)</Label>
            <Input id="work-start" type="number" min={0} max={23} value={workStart} onChange={(e) => setWorkStart(Math.max(0, Math.min(23, Number(e.target.value))))} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="work-end">Working Hours End (local)</Label>
            <Input id="work-end" type="number" min={1} max={24} value={workEnd} onChange={(e) => setWorkEnd(Math.max(1, Math.min(24, Number(e.target.value))))} />
          </div>
        </div>
      </div>

      <div className="mt-6">
        {overlapHours.length > 0 ? (
          <div className="bg-emerald-50 rounded-2xl p-6">
            <p className="text-xs font-bold text-emerald-600 uppercase tracking-widest mb-3">Overlapping Working Hours (UTC)</p>
            <div className="flex flex-wrap gap-2">
              {overlapHours.map((h) => (
                <span key={h} className="bg-white rounded-lg px-3 py-1.5 text-sm font-mono text-slate-700 border border-emerald-100">
                  {h.toString().padStart(2, "0")}:00 UTC
                </span>
              ))}
            </div>
            <div className="mt-4 space-y-1">
              {zones.map((zoneId) => (
                <p key={zoneId} className="text-xs text-slate-500">
                  {TIME_ZONES.find((z) => z.id === zoneId)?.label}: {overlapHours.map((h) => formatHourInZone(h, dateStr, zoneId)).join(", ")}
                </p>
              ))}
            </div>
          </div>
        ) : (
          <div className="bg-rose-50 rounded-2xl p-6 text-center">
            <p className="text-sm text-rose-700">No overlapping working hours found for these time zones and window. Try widening the working-hours range.</p>
          </div>
        )}
      </div>
    </div>
  );
}
