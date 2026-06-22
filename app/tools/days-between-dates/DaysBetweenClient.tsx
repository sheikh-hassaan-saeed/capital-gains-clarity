"use client";

import { useEffect, useMemo, useState } from "react";
import { CalendarRange, AlertTriangle } from "lucide-react";
import Link from "next/link";
import CopyButton from "@/components/tools/CopyButton";

function todayISO() {
  return new Date().toISOString().slice(0, 10);
}

function daysInMonth(year: number, month: number) {
  return new Date(year, month + 1, 0).getDate();
}

const MONTH_NAMES = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export default function DaysBetweenClient() {
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  useEffect(() => {
    setStartDate(todayISO());
    const d = new Date();
    d.setMonth(d.getMonth() + 3);
    setEndDate(d.toISOString().slice(0, 10));
  }, []);

  const result = useMemo(() => {
    const start = new Date(startDate + "T00:00:00");
    const end = new Date(endDate + "T00:00:00");

    if (isNaN(start.getTime()) || isNaN(end.getTime())) {
      return { error: "Enter a valid start date and end date." };
    }
    if (start > end) {
      return { error: "Start date must be before the end date." };
    }

    const totalDays = Math.round((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));

    let businessDays = 0;
    const cursor = new Date(start);
    for (let i = 0; i <= totalDays; i++) {
      const dow = cursor.getDay();
      if (dow !== 0 && dow !== 6) businessDays++;
      cursor.setDate(cursor.getDate() + 1);
    }

    const weeks = Math.floor(totalDays / 7);
    const remainderDays = totalDays % 7;

    let months = end.getFullYear() * 12 + end.getMonth() - (start.getFullYear() * 12 + start.getMonth());
    let dayRemainder = end.getDate() - start.getDate();
    if (dayRemainder < 0) {
      months -= 1;
      const prevMonth = end.getMonth() === 0 ? 11 : end.getMonth() - 1;
      const prevYear = end.getMonth() === 0 ? end.getFullYear() - 1 : end.getFullYear();
      dayRemainder += daysInMonth(prevYear, prevMonth);
    }

    // Month-by-month breakdown
    const breakdown: { label: string; days: number }[] = [];
    const monthCursor = new Date(start.getFullYear(), start.getMonth(), 1);
    while (monthCursor <= end) {
      const year = monthCursor.getFullYear();
      const month = monthCursor.getMonth();
      const monthStart = new Date(year, month, 1);
      const monthEnd = new Date(year, month + 1, 0);

      const rangeStart = monthStart < start ? start : monthStart;
      const rangeEnd = monthEnd > end ? end : monthEnd;

      const daysInRange = Math.round((rangeEnd.getTime() - rangeStart.getTime()) / (1000 * 60 * 60 * 24)) + 1;
      breakdown.push({ label: `${MONTH_NAMES[month]} ${year}`, days: daysInRange });

      monthCursor.setMonth(monthCursor.getMonth() + 1);
    }

    return {
      error: null,
      totalDays,
      businessDays,
      weeks,
      remainderDays,
      months,
      dayRemainder,
      breakdown,
    };
  }, [startDate, endDate]);

  return (
    <div className="container mx-auto max-w-5xl px-4 py-12 space-y-10">
      <div className="grid lg:grid-cols-2 gap-8 items-start">
        {/* Inputs */}
        <div className="bg-white border-2 border-slate-100 rounded-3xl p-8 shadow-sm space-y-6">
          <h2 className="text-base font-bold text-slate-800">Date Range</h2>

          <div>
            <label className="block text-xs font-semibold text-slate-500 mb-2">Start Date</label>
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="w-full border-2 border-slate-100 rounded-xl py-3 px-4 text-slate-800 font-semibold focus:outline-none focus:border-teal-400 transition-colors"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-500 mb-2">End Date</label>
            <input
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="w-full border-2 border-slate-100 rounded-xl py-3 px-4 text-slate-800 font-semibold focus:outline-none focus:border-teal-400 transition-colors"
            />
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
              <div className="border-2 border-teal-200 bg-teal-50 rounded-3xl p-8">
                <div className="flex items-center justify-between mb-5">
                  <div className="flex items-center gap-2">
                    <CalendarRange className="w-5 h-5 text-teal-600" />
                    <span className="text-sm font-bold text-teal-600">Total Days</span>
                  </div>
                  <CopyButton value={`${result.totalDays} days`} />
                </div>
                <p className="text-4xl font-bold text-slate-900">{result.totalDays}<span className="text-lg font-semibold text-slate-400"> days</span></p>
                <p className="text-sm text-slate-500 mt-1">{result.months} months, {result.dayRemainder} days &middot; {result.weeks} weeks, {result.remainderDays} days</p>
              </div>

              <div className="bg-white rounded-2xl p-5 border border-slate-100">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Business Days (Excludes Weekends)</p>
                <p className="text-2xl font-bold text-slate-800">{result.businessDays}<span className="text-sm font-medium text-slate-400"> days</span></p>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Month-by-month breakdown */}
      {!result.error && (
        <div className="bg-white border-2 border-slate-100 rounded-3xl overflow-hidden shadow-sm">
          <div className="px-8 py-6 border-b border-slate-100">
            <h3 className="text-sm font-bold text-slate-700">Month-by-Month Breakdown</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-slate-50 border-b border-slate-100">
                <tr>
                  {["Month", "Days in Range"].map((h) => (
                    <th key={h} className="text-left px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {result.breakdown!.map((row) => (
                  <tr key={row.label} className="hover:bg-slate-50/50">
                    <td className="px-6 py-3 font-semibold text-slate-600">{row.label}</td>
                    <td className="px-6 py-3 font-mono text-teal-600">{row.days}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <div className="bg-slate-50 border border-slate-100 rounded-3xl p-8">
        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Related Tools</p>
        <div className="flex flex-wrap gap-3">
          <Link href="/tools/age-calculator" className="text-sm font-semibold text-purple-600 hover:text-purple-800 bg-purple-50 hover:bg-purple-100 px-4 py-2 rounded-xl transition-colors">
            Age Calculator →
          </Link>
          <Link href="/tools/work-hours-calculator" className="text-sm font-semibold text-blue-600 hover:text-blue-800 bg-blue-50 hover:bg-blue-100 px-4 py-2 rounded-xl transition-colors">
            Work Hours Calculator →
          </Link>
          <Link href="/tools/gpa-calculator" className="text-sm font-semibold text-orange-600 hover:text-orange-800 bg-orange-50 hover:bg-orange-100 px-4 py-2 rounded-xl transition-colors">
            GPA Calculator →
          </Link>
        </div>
      </div>
    </div>
  );
}
