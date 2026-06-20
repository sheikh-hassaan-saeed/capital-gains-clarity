"use client";

import { useMemo, useState } from "react";
import { GraduationCap, AlertTriangle, Plus, Trash2 } from "lucide-react";
import Link from "next/link";
import CopyButton from "@/components/tools/CopyButton";

type Mode = "letter" | "percentage";

interface Course {
  id: number;
  name: string;
  grade: string;
  credits: number;
}

const LETTER_TO_POINTS: Record<string, number> = {
  "A+": 4.0, "A": 4.0, "A-": 3.7,
  "B+": 3.3, "B": 3.0, "B-": 2.7,
  "C+": 2.3, "C": 2.0, "C-": 1.7,
  "D+": 1.3, "D": 1.0, "D-": 0.7,
  "F": 0.0,
};

const LETTER_OPTIONS = Object.keys(LETTER_TO_POINTS);

const GPA_SCALE = [
  { letter: "A+ / A", points: "4.0", percent: "93 – 100" },
  { letter: "A-", points: "3.7", percent: "90 – 92" },
  { letter: "B+", points: "3.3", percent: "87 – 89" },
  { letter: "B", points: "3.0", percent: "83 – 86" },
  { letter: "B-", points: "2.7", percent: "80 – 82" },
  { letter: "C+", points: "2.3", percent: "77 – 79" },
  { letter: "C", points: "2.0", percent: "73 – 76" },
  { letter: "C-", points: "1.7", percent: "70 – 72" },
  { letter: "D+", points: "1.3", percent: "67 – 69" },
  { letter: "D", points: "1.0", percent: "63 – 66" },
  { letter: "D-", points: "0.7", percent: "60 – 62" },
  { letter: "F", points: "0.0", percent: "Below 60" },
];

function percentageToPoints(pct: number): number {
  if (pct >= 97) return 4.0;
  if (pct >= 93) return 4.0;
  if (pct >= 90) return 3.7;
  if (pct >= 87) return 3.3;
  if (pct >= 83) return 3.0;
  if (pct >= 80) return 2.7;
  if (pct >= 77) return 2.3;
  if (pct >= 73) return 2.0;
  if (pct >= 70) return 1.7;
  if (pct >= 67) return 1.3;
  if (pct >= 63) return 1.0;
  if (pct >= 60) return 0.7;
  return 0.0;
}

function pointsToLetter(points: number): string {
  if (points >= 3.85) return "A";
  if (points >= 3.5) return "A-";
  if (points >= 3.15) return "B+";
  if (points >= 2.85) return "B";
  if (points >= 2.5) return "B-";
  if (points >= 2.15) return "C+";
  if (points >= 1.85) return "C";
  if (points >= 1.5) return "C-";
  if (points >= 1.15) return "D+";
  if (points >= 0.85) return "D";
  if (points >= 0.5) return "D-";
  return "F";
}

function standingFor(gpa: number): { label: string; color: string } {
  if (gpa >= 3.5) return { label: "Dean's List", color: "bg-emerald-100 text-emerald-700" };
  if (gpa >= 3.0) return { label: "Good Standing", color: "bg-orange-100 text-orange-700" };
  if (gpa >= 2.0) return { label: "Satisfactory", color: "bg-amber-100 text-amber-700" };
  if (gpa >= 1.0) return { label: "Academic Warning", color: "bg-red-100 text-red-700" };
  return { label: "Academic Probation", color: "bg-red-200 text-red-800" };
}

export default function GPAClient() {
  const [mode, setMode] = useState<Mode>("letter");
  const [courses, setCourses] = useState<Course[]>([
    { id: 1, name: "Introduction to Psychology", grade: "A", credits: 3 },
    { id: 2, name: "Calculus I", grade: "B+", credits: 4 },
    { id: 3, name: "English Composition", grade: "A-", credits: 3 },
  ]);

  const addCourse = () => {
    setCourses((prev) => [...prev, { id: Date.now(), name: "", grade: mode === "letter" ? "A" : "90", credits: 3 }]);
  };
  const removeCourse = (id: number) => {
    setCourses((prev) => prev.filter((c) => c.id !== id));
  };
  const updateCourse = (id: number, field: keyof Course, value: string | number) => {
    setCourses((prev) => prev.map((c) => (c.id === id ? { ...c, [field]: value } : c)));
  };

  const result = useMemo(() => {
    if (courses.length === 0) return { error: "Add at least one course." };

    let totalPoints = 0;
    let totalCredits = 0;

    for (const c of courses) {
      if (c.credits <= 0) return { error: `Credit hours for "${c.name || "a course"}" must be greater than zero.` };

      let points: number;
      if (mode === "letter") {
        const key = c.grade.toUpperCase().trim();
        if (!(key in LETTER_TO_POINTS)) return { error: `"${c.grade}" is not a recognized letter grade.` };
        points = LETTER_TO_POINTS[key];
      } else {
        const pct = Number(c.grade);
        if (isNaN(pct) || pct < 0 || pct > 100) return { error: `"${c.grade}" must be a percentage between 0 and 100.` };
        points = percentageToPoints(pct);
      }

      totalPoints += points * c.credits;
      totalCredits += c.credits;
    }

    const gpa = totalPoints / totalCredits;
    const standing = standingFor(gpa);

    return { error: null, gpa, totalCredits, letterEquivalent: pointsToLetter(gpa), standing };
  }, [courses, mode]);

  return (
    <div className="container mx-auto max-w-5xl px-4 py-12 space-y-10">
      <div className="grid lg:grid-cols-3 gap-8 items-start">
        {/* Inputs */}
        <div className="lg:col-span-2 bg-white border-2 border-slate-100 rounded-3xl p-8 shadow-sm space-y-5">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-slate-800">Courses</h2>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setMode("letter")}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${mode === "letter" ? "bg-orange-500 text-white" : "bg-slate-50 text-slate-600 hover:bg-slate-100"}`}
              >
                Letter Grades
              </button>
              <button
                type="button"
                onClick={() => setMode("percentage")}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${mode === "percentage" ? "bg-orange-500 text-white" : "bg-slate-50 text-slate-600 hover:bg-slate-100"}`}
              >
                Percentages
              </button>
            </div>
          </div>

          <div className="space-y-3">
            {courses.map((c) => (
              <div key={c.id} className="flex flex-col sm:flex-row gap-2 items-stretch">
                <input
                  type="text"
                  value={c.name}
                  onChange={(e) => updateCourse(c.id, "name", e.target.value)}
                  placeholder="Course name"
                  className="flex-1 border-2 border-slate-100 rounded-xl py-2.5 px-3 text-slate-800 font-medium focus:outline-none focus:border-orange-400 transition-colors text-sm"
                />
                {mode === "letter" ? (
                  <select
                    value={c.grade}
                    onChange={(e) => updateCourse(c.id, "grade", e.target.value)}
                    className="border-2 border-slate-100 rounded-xl py-2.5 px-3 text-slate-800 font-semibold focus:outline-none focus:border-orange-400 transition-colors text-sm sm:w-24"
                  >
                    {LETTER_OPTIONS.map((l) => <option key={l} value={l}>{l}</option>)}
                  </select>
                ) : (
                  <input
                    type="number"
                    value={c.grade}
                    onChange={(e) => updateCourse(c.id, "grade", e.target.value)}
                    placeholder="90"
                    min={0}
                    max={100}
                    className="border-2 border-slate-100 rounded-xl py-2.5 px-3 text-slate-800 font-semibold focus:outline-none focus:border-orange-400 transition-colors text-sm sm:w-24"
                  />
                )}
                <input
                  type="number"
                  value={c.credits}
                  onChange={(e) => updateCourse(c.id, "credits", Number(e.target.value))}
                  placeholder="Credits"
                  min={0}
                  step={0.5}
                  className="border-2 border-slate-100 rounded-xl py-2.5 px-3 text-slate-800 font-semibold focus:outline-none focus:border-orange-400 transition-colors text-sm sm:w-24"
                />
                <button type="button" onClick={() => removeCourse(c.id)} className="text-slate-400 hover:text-red-500 p-2 self-center">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>

          <button type="button" onClick={addCourse} className="flex items-center gap-1.5 text-sm font-bold text-orange-600 hover:text-orange-800">
            <Plus className="w-4 h-4" /> Add course
          </button>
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
              <div className="border-2 border-orange-200 bg-orange-50 rounded-3xl p-8">
                <div className="flex items-center justify-between mb-5">
                  <div className="flex items-center gap-2">
                    <GraduationCap className="w-5 h-5 text-orange-600" />
                    <span className="text-sm font-bold text-orange-600">GPA</span>
                  </div>
                  <CopyButton value={result.gpa!.toFixed(2)} />
                </div>
                <p className="text-4xl font-bold text-slate-900">{result.gpa!.toFixed(2)}<span className="text-lg font-semibold text-slate-400"> / 4.0</span></p>
                <p className="text-sm text-slate-500 mt-1">Letter equivalent: {result.letterEquivalent} &middot; {result.totalCredits} total credits</p>
              </div>

              <div className={`rounded-2xl p-5 border border-slate-100 ${result.standing!.color}`}>
                <p className="text-xs font-bold uppercase tracking-widest mb-1 opacity-80">Academic Standing</p>
                <p className="text-xl font-bold">{result.standing!.label}</p>
              </div>
            </>
          )}
        </div>
      </div>

      {/* GPA scale reference */}
      <div className="bg-white border-2 border-slate-100 rounded-3xl overflow-hidden shadow-sm">
        <div className="px-8 py-6 border-b border-slate-100">
          <h3 className="text-sm font-bold text-slate-700">GPA Scale Reference</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 border-b border-slate-100">
              <tr>
                {["Letter Grade", "GPA Points", "Percentage"].map((h) => (
                  <th key={h} className="text-left px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {GPA_SCALE.map((row) => (
                <tr key={row.letter} className="hover:bg-slate-50/50">
                  <td className="px-6 py-3 font-semibold text-slate-600">{row.letter}</td>
                  <td className="px-6 py-3 font-mono text-orange-600">{row.points}</td>
                  <td className="px-6 py-3 font-mono text-slate-500">{row.percent}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="bg-slate-50 border border-slate-100 rounded-3xl p-8">
        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Related Tools</p>
        <div className="flex flex-wrap gap-3">
          <Link href="/tools/percentage-increase-calculator" className="text-sm font-semibold text-fuchsia-600 hover:text-fuchsia-800 bg-fuchsia-50 hover:bg-fuchsia-100 px-4 py-2 rounded-xl transition-colors">
            Percentage Increase Calculator →
          </Link>
          <Link href="/tools/days-between-dates" className="text-sm font-semibold text-teal-600 hover:text-teal-800 bg-teal-50 hover:bg-teal-100 px-4 py-2 rounded-xl transition-colors">
            Days Between Dates Calculator →
          </Link>
          <Link href="/tools/decimal-to-fraction-calculator" className="text-sm font-semibold text-yellow-600 hover:text-yellow-800 bg-yellow-50 hover:bg-yellow-100 px-4 py-2 rounded-xl transition-colors">
            Decimal to Fraction Calculator →
          </Link>
        </div>
      </div>
    </div>
  );
}
