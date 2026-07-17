"use client";

import { useMemo, useState } from "react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

/**
 * Uses the browser's built-in Intl/ICU timezone database (via
 * Intl.DateTimeFormat) for every conversion — no hardcoded UTC offset
 * table, so DST transitions are handled correctly for the actual date
 * entered, not just a fixed "UTC-5"-style approximation that would be
 * wrong half the year for most US/EU timezones.
 */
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

/** The UTC offset (in minutes) a given IANA timezone has at a specific instant — correctly accounts for DST at that date. */
function offsetMinutesAt(date: Date, timeZone: string): number {
  const dtf = new Intl.DateTimeFormat("en-US", {
    timeZone,
    hourCycle: "h23",
    year: "numeric", month: "2-digit", day: "2-digit",
    hour: "2-digit", minute: "2-digit", second: "2-digit",
  });
  const parts = Object.fromEntries(dtf.formatToParts(date).map((p) => [p.type, p.value]));
  const asUtc = Date.UTC(Number(parts.year), Number(parts.month) - 1, Number(parts.day), Number(parts.hour), Number(parts.minute), Number(parts.second));
  return Math.round((asUtc - date.getTime()) / 60000);
}

function formatInZone(date: Date, timeZone: string): string {
  return new Intl.DateTimeFormat("en-US", {
    timeZone,
    weekday: "short", month: "short", day: "numeric",
    hour: "numeric", minute: "2-digit", hour12: true,
  }).format(date);
}

export default function TimeZoneConverterClient() {
  const now = new Date();
  const [sourceZone, setSourceZone] = useState("America/New_York");
  const [dateValue, setDateValue] = useState(now.toISOString().slice(0, 10));
  const [timeValue, setTimeValue] = useState(now.toISOString().slice(11, 16));

  const utcInstant = useMemo(() => {
    const [year, month, day] = dateValue.split("-").map(Number);
    const [hour, minute] = timeValue.split(":").map(Number);
    if (!year || !month || !day || Number.isNaN(hour) || Number.isNaN(minute)) return null;
    // First guess: treat the entered wall-clock time as if it were UTC, then correct by the source zone's actual offset at that instant.
    const naiveUtc = Date.UTC(year, month - 1, day, hour, minute);
    const offset = offsetMinutesAt(new Date(naiveUtc), sourceZone);
    return new Date(naiveUtc - offset * 60000);
  }, [dateValue, timeValue, sourceZone]);

  return (
    <div className="container mx-auto max-w-4xl px-4 py-8">
      <div className="grid md:grid-cols-3 gap-5 bg-white border border-slate-100 rounded-3xl p-8">
        <div className="space-y-2">
          <Label htmlFor="date">Date</Label>
          <Input id="date" type="date" value={dateValue} onChange={(e) => setDateValue(e.target.value)} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="time">Time</Label>
          <Input id="time" type="time" value={timeValue} onChange={(e) => setTimeValue(e.target.value)} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="zone">In Time Zone</Label>
          <Select value={sourceZone} onValueChange={setSourceZone}>
            <SelectTrigger id="zone"><SelectValue /></SelectTrigger>
            <SelectContent>
              {TIME_ZONES.map((z) => (
                <SelectItem key={z.id} value={z.id}>{z.label}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="mt-8 overflow-x-auto">
        {utcInstant ? (
          <table className="w-full text-sm border-collapse bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100">
                <th className="text-left px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Time Zone</th>
                <th className="text-left px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Local Time</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {TIME_ZONES.map((z) => (
                <tr key={z.id} className={z.id === sourceZone ? "bg-indigo-50/50" : "hover:bg-slate-50/50"}>
                  <td className="px-6 py-4 font-medium text-slate-700">{z.label}</td>
                  <td className="px-6 py-4 text-slate-600 font-mono text-sm">{formatInZone(utcInstant, z.id)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p className="text-slate-400 text-sm">Enter a valid date and time above.</p>
        )}
      </div>
    </div>
  );
}
