"use client";

import { useEffect, useMemo, useState } from "react";
import { Cake, AlertTriangle } from "lucide-react";
import Link from "next/link";
import CopyButton from "@/components/tools/CopyButton";

function todayISO() {
  return new Date().toISOString().slice(0, 10);
}

function daysInMonth(year: number, month: number) {
  return new Date(year, month + 1, 0).getDate();
}

function generationFor(year: number): string {
  if (year >= 2013) return "Generation Alpha";
  if (year >= 1997) return "Generation Z";
  if (year >= 1981) return "Millennial";
  if (year >= 1965) return "Generation X";
  if (year >= 1946) return "Baby Boomer";
  if (year >= 1928) return "Silent Generation";
  return "Greatest Generation";
}

export default function AgeClient() {
  const [dob, setDob] = useState("1995-06-15");
  const [targetDate, setTargetDate] = useState("");

  useEffect(() => {
    setTargetDate(todayISO());
  }, []);

  const result = useMemo(() => {
    const birth = new Date(dob + "T00:00:00");
    const target = new Date(targetDate + "T00:00:00");

    if (isNaN(birth.getTime()) || isNaN(target.getTime())) {
      return { error: "Enter a valid date of birth and target date." };
    }
    if (birth > target) {
      return { error: "Date of birth cannot be after the target date." };
    }

    let years = target.getFullYear() - birth.getFullYear();
    let months = target.getMonth() - birth.getMonth();
    let days = target.getDate() - birth.getDate();

    if (days < 0) {
      months -= 1;
      const prevMonth = target.getMonth() === 0 ? 11 : target.getMonth() - 1;
      const prevYear = target.getMonth() === 0 ? target.getFullYear() - 1 : target.getFullYear();
      days += daysInMonth(prevYear, prevMonth);
    }
    if (months < 0) {
      years -= 1;
      months += 12;
    }

    const msDiff = target.getTime() - birth.getTime();
    const totalDays = Math.floor(msDiff / (1000 * 60 * 60 * 24));
    const totalHours = Math.floor(msDiff / (1000 * 60 * 60));
    const totalMinutes = Math.floor(msDiff / (1000 * 60));

    // Next birthday
    let nextBirthday = new Date(target.getFullYear(), birth.getMonth(), birth.getDate());
    if (nextBirthday.getTime() < target.getTime()) {
      nextBirthday = new Date(target.getFullYear() + 1, birth.getMonth(), birth.getDate());
    }
    const daysToNextBirthday = Math.ceil((nextBirthday.getTime() - target.getTime()) / (1000 * 60 * 60 * 24));

    // Day of week born
    const dayOfWeek = birth.toLocaleDateString("en-US", { weekday: "long" });

    // Weekends lived (count Saturdays + Sundays)
    let weekendDays = 0;
    const cursor = new Date(birth);
    for (let i = 0; i <= totalDays; i++) {
      const dow = cursor.getDay();
      if (dow === 0 || dow === 6) weekendDays++;
      cursor.setDate(cursor.getDate() + 1);
    }

    const generation = generationFor(birth.getFullYear());

    return {
      error: null,
      years,
      months,
      days,
      totalDays,
      totalHours,
      totalMinutes,
      daysToNextBirthday,
      dayOfWeek,
      weekendDays,
      generation,
    };
  }, [dob, targetDate]);

  return (
    <div className="container mx-auto max-w-5xl px-4 py-12 space-y-10">
      <div className="grid lg:grid-cols-2 gap-8 items-start">
        {/* Inputs */}
        <div className="bg-white border-2 border-slate-100 rounded-3xl p-8 shadow-sm space-y-6">
          <h2 className="text-base font-bold text-slate-800">Dates</h2>

          <div>
            <label className="block text-xs font-semibold text-slate-500 mb-2">Date of Birth</label>
            <input
              type="date"
              value={dob}
              onChange={(e) => setDob(e.target.value)}
              className="w-full border-2 border-slate-100 rounded-xl py-3 px-4 text-slate-800 font-semibold focus:outline-none focus:border-purple-400 transition-colors"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-500 mb-2">Calculate Age As Of</label>
            <input
              type="date"
              value={targetDate}
              onChange={(e) => setTargetDate(e.target.value)}
              className="w-full border-2 border-slate-100 rounded-xl py-3 px-4 text-slate-800 font-semibold focus:outline-none focus:border-purple-400 transition-colors"
            />
            <p className="text-[11px] text-slate-400 mt-1.5">Defaults to today. Change it to calculate age on any date.</p>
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
              <div className="border-2 border-purple-200 bg-purple-50 rounded-3xl p-8">
                <div className="flex items-center justify-between mb-5">
                  <div className="flex items-center gap-2">
                    <Cake className="w-5 h-5 text-purple-600" />
                    <span className="text-sm font-bold text-purple-600">Exact Age</span>
                  </div>
                  <CopyButton value={`${result.years} years, ${result.months} months, ${result.days} days`} />
                </div>
                <p className="text-4xl font-bold text-slate-900">{result.years}<span className="text-lg font-semibold text-slate-400"> yrs</span> {result.months}<span className="text-lg font-semibold text-slate-400"> mo</span> {result.days}<span className="text-lg font-semibold text-slate-400"> days</span></p>
                <p className="text-sm text-slate-500 mt-1">Next birthday in {result.daysToNextBirthday} days</p>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div className="bg-white rounded-2xl p-4 border border-slate-100">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Total Days</p>
                  <p className="text-lg font-bold text-slate-800">{result.totalDays!.toLocaleString()}</p>
                </div>
                <div className="bg-white rounded-2xl p-4 border border-slate-100">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Total Hours</p>
                  <p className="text-lg font-bold text-slate-800">{result.totalHours!.toLocaleString()}</p>
                </div>
                <div className="bg-white rounded-2xl p-4 border border-slate-100">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Total Minutes</p>
                  <p className="text-lg font-bold text-slate-800">{result.totalMinutes!.toLocaleString()}</p>
                </div>
              </div>

              <div className="bg-white border-2 border-slate-100 rounded-3xl p-8 shadow-sm">
                <h3 className="text-sm font-bold text-slate-700 mb-4">Fun Facts</h3>
                <div className="space-y-2 text-sm">
                  <p className="text-slate-600">Born on a <strong className="text-slate-800">{result.dayOfWeek}</strong></p>
                  <p className="text-slate-600">Lived through approximately <strong className="text-slate-800">{result.weekendDays!.toLocaleString()}</strong> weekend days</p>
                  <p className="text-slate-600">Belongs to <strong className="text-slate-800">{result.generation}</strong></p>
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      <div className="bg-slate-50 border border-slate-100 rounded-3xl p-8">
        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Related Tools</p>
        <div className="flex flex-wrap gap-3">
          <Link href="/tools/days-between-dates" className="text-sm font-semibold text-teal-600 hover:text-teal-800 bg-teal-50 hover:bg-teal-100 px-4 py-2 rounded-xl transition-colors">
            Days Between Dates Calculator →
          </Link>
          <Link href="/tools/work-hours-calculator" className="text-sm font-semibold text-blue-600 hover:text-blue-800 bg-blue-50 hover:bg-blue-100 px-4 py-2 rounded-xl transition-colors">
            Work Hours Calculator →
          </Link>
          <Link href="/tools/bmi-calculator" className="text-sm font-semibold text-pink-600 hover:text-pink-800 bg-pink-50 hover:bg-pink-100 px-4 py-2 rounded-xl transition-colors">
            BMI Calculator →
          </Link>
        </div>
      </div>
    </div>
  );
}
