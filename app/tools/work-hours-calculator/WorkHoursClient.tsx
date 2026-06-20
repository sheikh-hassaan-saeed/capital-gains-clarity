"use client";

import { useMemo, useState } from "react";
import { Clock, AlertTriangle } from "lucide-react";
import Link from "next/link";
import CopyButton from "@/components/tools/CopyButton";

function parseTimeToMinutes(time: string): number | null {
  if (!time) return null;
  const [h, m] = time.split(":").map(Number);
  if (Number.isNaN(h) || Number.isNaN(m)) return null;
  return h * 60 + m;
}

function formatHM(totalMinutes: number) {
  const sign = totalMinutes < 0 ? "-" : "";
  const abs = Math.abs(totalMinutes);
  const h = Math.floor(abs / 60);
  const m = Math.round(abs % 60);
  return `${sign}${h}h ${m}m`;
}

export default function WorkHoursClient() {
  const [startTime, setStartTime] = useState("09:00");
  const [endTime, setEndTime] = useState("17:00");
  const [lunchMinutes, setLunchMinutes] = useState(30);
  const [numDays, setNumDays] = useState(5);

  const result = useMemo(() => {
    const startMin = parseTimeToMinutes(startTime);
    const endMin = parseTimeToMinutes(endTime);

    if (startMin === null || endMin === null) {
      return { error: "Enter both a start time and an end time." };
    }
    if (lunchMinutes < 0) {
      return { error: "Lunch break minutes cannot be negative." };
    }
    if (numDays < 0) {
      return { error: "Number of days cannot be negative." };
    }

    let rawMinutes = endMin - startMin;
    if (rawMinutes <= 0) rawMinutes += 24 * 60;

    const netMinutes = rawMinutes - lunchMinutes;

    if (netMinutes < 0) {
      return { error: "Lunch break is longer than the shift itself. Reduce the lunch break or adjust your times." };
    }

    const decimalHours = netMinutes / 60;
    const weeklyHours = decimalHours * numDays;
    const monthlyHours = weeklyHours * 4.33;

    return {
      error: null,
      rawMinutes,
      netMinutes,
      decimalHours,
      weeklyHours,
      monthlyHours,
      totalHoursFormatted: formatHM(netMinutes),
    };
  }, [startTime, endTime, lunchMinutes, numDays]);

  return (
    <div className="container mx-auto max-w-5xl px-4 py-12 space-y-10">
      <div className="grid lg:grid-cols-2 gap-8 items-start">
        {/* Inputs */}
        <div className="bg-white border-2 border-slate-100 rounded-3xl p-8 shadow-sm space-y-6">
          <h2 className="text-base font-bold text-slate-800">Shift Details</h2>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-500 mb-2">Start Time</label>
              <input
                type="time"
                value={startTime}
                onChange={(e) => setStartTime(e.target.value)}
                className="w-full border-2 border-slate-100 rounded-xl py-3 px-4 text-slate-800 font-semibold focus:outline-none focus:border-blue-400 transition-colors"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-500 mb-2">End Time</label>
              <input
                type="time"
                value={endTime}
                onChange={(e) => setEndTime(e.target.value)}
                className="w-full border-2 border-slate-100 rounded-xl py-3 px-4 text-slate-800 font-semibold focus:outline-none focus:border-blue-400 transition-colors"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-500 mb-2">Lunch Break (minutes)</label>
            <input
              type="number"
              value={lunchMinutes}
              onChange={(e) => setLunchMinutes(Number(e.target.value))}
              min={0}
              max={480}
              placeholder="30"
              className="w-full border-2 border-slate-100 rounded-xl py-3 px-4 text-slate-800 font-semibold focus:outline-none focus:border-blue-400 transition-colors"
            />
            <p className="text-[11px] text-slate-400 mt-1.5">Unpaid break time deducted from your shift.</p>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-500 mb-2">Number of Days per Week</label>
            <input
              type="number"
              value={numDays}
              onChange={(e) => setNumDays(Number(e.target.value))}
              min={0}
              max={7}
              placeholder="5"
              className="w-full border-2 border-slate-100 rounded-xl py-3 px-4 text-slate-800 font-semibold focus:outline-none focus:border-blue-400 transition-colors"
            />
            <p className="text-[11px] text-slate-400 mt-1.5">Used to project your weekly and monthly totals.</p>
          </div>
        </div>

        {/* Results */}
        <div className="space-y-5">
          {result.error ? (
            <div className="border-2 border-red-200 bg-red-50 rounded-3xl p-8 flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
              <p className="text-sm font-semibold text-red-700">{result.error}</p>
            </div>
          ) : (
            <>
              <div className="border-2 border-blue-200 bg-blue-50 rounded-3xl p-8">
                <div className="flex items-center justify-between mb-5">
                  <div className="flex items-center gap-2">
                    <Clock className="w-5 h-5 text-blue-600" />
                    <span className="text-sm font-bold text-blue-600">Hours Worked Today</span>
                  </div>
                  <CopyButton value={`${result.totalHoursFormatted} (${result.decimalHours!.toFixed(2)} decimal hours)`} />
                </div>
                <p className="text-4xl font-bold text-slate-900">{result.totalHoursFormatted}</p>
                <p className="text-sm text-slate-500 mt-1">{result.decimalHours!.toFixed(2)} decimal hours &middot; {result.netMinutes} total minutes</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white rounded-2xl p-5 border border-slate-100">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Weekly Projection</p>
                  <p className="text-2xl font-bold text-slate-800">{result.weeklyHours!.toFixed(2)}<span className="text-sm font-medium text-slate-400"> hrs</span></p>
                </div>
                <div className="bg-white rounded-2xl p-5 border border-slate-100">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Monthly Projection</p>
                  <p className="text-2xl font-bold text-slate-800">{result.monthlyHours!.toFixed(2)}<span className="text-sm font-medium text-slate-400"> hrs</span></p>
                </div>
              </div>

              {/* Formula breakdown */}
              <div className="bg-white border-2 border-slate-100 rounded-3xl p-8 shadow-sm">
                <h3 className="text-sm font-bold text-slate-700 mb-4">Step-by-Step Formula</h3>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between border-b border-slate-50 pb-2">
                    <span className="text-slate-500">1. Shift length ({startTime} to {endTime})</span>
                    <span className="font-mono font-semibold text-slate-700">{formatHM(result.rawMinutes!)}</span>
                  </div>
                  <div className="flex justify-between border-b border-slate-50 pb-2">
                    <span className="text-slate-500">2. Subtract lunch break</span>
                    <span className="font-mono font-semibold text-rose-600">-{lunchMinutes}m</span>
                  </div>
                  <div className="flex justify-between border-b border-slate-50 pb-2">
                    <span className="text-slate-500">3. Net minutes worked</span>
                    <span className="font-mono font-semibold text-slate-700">{result.netMinutes}m</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">4. Convert to decimal hours ({result.netMinutes}m ÷ 60)</span>
                    <span className="font-mono font-semibold text-blue-600">{result.decimalHours!.toFixed(2)} hrs</span>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Related tools */}
      <div className="bg-slate-50 border border-slate-100 rounded-3xl p-8">
        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Related Tools</p>
        <div className="flex flex-wrap gap-3">
          <Link href="/tools/days-between-dates" className="text-sm font-semibold text-teal-600 hover:text-teal-800 bg-teal-50 hover:bg-teal-100 px-4 py-2 rounded-xl transition-colors">
            Days Between Dates Calculator →
          </Link>
          <Link href="/tools/tip-calculator" className="text-sm font-semibold text-lime-600 hover:text-lime-800 bg-lime-50 hover:bg-lime-100 px-4 py-2 rounded-xl transition-colors">
            Tip Calculator →
          </Link>
          <Link href="/tools/age-calculator" className="text-sm font-semibold text-purple-600 hover:text-purple-800 bg-purple-50 hover:bg-purple-100 px-4 py-2 rounded-xl transition-colors">
            Age Calculator →
          </Link>
        </div>
      </div>
    </div>
  );
}
