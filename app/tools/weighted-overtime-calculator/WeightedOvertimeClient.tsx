"use client";

import { useEffect, useMemo, useState } from "react";
import { 
  Plus, 
  Trash2, 
  HelpCircle, 
  Info, 
  RotateCcw, 
  Copy, 
  Check, 
  Share2, 
  Printer,
  DollarSign,
  Briefcase,
  Clock,
  ArrowRight
} from "lucide-react";

interface JobRow {
  id: string;
  name: string;
  rate: number;
  hours: number;
}

export default function WeightedOvertimeClient() {
  // Input states
  const [jobs, setJobs] = useState<JobRow[]>([
    { id: "1", name: "Shift A (Line Cook)", rate: 16, hours: 32 },
    { id: "2", name: "Shift B (Dishwasher)", rate: 12, hours: 12 },
  ]);
  const [bonus, setBonus] = useState<number>(0);
  const [otThreshold, setOtThreshold] = useState<number>(40);

  // UI States
  const [copiedSummary, setCopiedSummary] = useState<boolean>(false);
  const [copiedShare, setCopiedShare] = useState<boolean>(false);

  // Load URL parameters on mount
  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const bonusParam = params.get("bonus");
      const otParam = params.get("threshold");
      const jobsParam = params.get("jobs");

      if (bonusParam) setBonus(Number(bonusParam));
      if (otParam) setOtThreshold(Number(otParam));
      
      if (jobsParam) {
        try {
          const parsed = JSON.parse(jobsParam);
          if (Array.isArray(parsed) && parsed.length > 0) {
            setJobs(parsed);
          }
        } catch (e) {
          console.error("Error parsing jobs from URL", e);
        }
      }
    }
  }, []);

  // Job row handlers
  const handleAddJob = () => {
    const nextChar = String.fromCharCode(65 + jobs.length);
    setJobs([
      ...jobs,
      {
        id: Date.now().toString(),
        name: `Shift ${nextChar}`,
        rate: 15,
        hours: 0,
      }
    ]);
  };

  const handleRemoveJob = (id: string) => {
    if (jobs.length <= 1) return; // Keep at least one job row
    setJobs(jobs.filter((j) => j.id !== id));
  };

  const handleUpdateJob = (id: string, field: "name" | "rate" | "hours", value: any) => {
    setJobs(
      jobs.map((j) => {
        if (j.id === id) {
          return {
            ...j,
            [field]: field === "name" ? value : Number(value),
          };
        }
        return j;
      })
    );
  };

  // Calculations
  const calc = useMemo(() => {
    let totalHours = 0;
    let straightTimeJobPay = 0;
    const jobDetails = jobs.map((job) => {
      const straightTime = job.hours * job.rate;
      totalHours += job.hours;
      straightTimeJobPay += straightTime;
      return {
        ...job,
        straightTime,
      };
    });

    const totalStraightTime = straightTimeJobPay + bonus;
    const regularRate = totalHours > 0 ? totalStraightTime / totalHours : 0;
    const overtimeHours = Math.max(0, totalHours - otThreshold);
    const otPremiumRate = regularRate * 0.5;
    const overtimePay = overtimeHours * otPremiumRate;
    const grossPay = totalStraightTime + overtimePay;

    // Percentages for the breakdown progress bar
    const percentages = jobDetails.map((job) => ({
      name: job.name,
      pct: grossPay > 0 ? (job.straightTime / grossPay) * 100 : 0,
      color: "bg-blue-500",
    }));

    if (bonus > 0) {
      percentages.push({
        name: "Non-discretionary Bonus",
        pct: grossPay > 0 ? (bonus / grossPay) * 100 : 0,
        color: "bg-amber-400",
      });
    }

    if (overtimePay > 0) {
      percentages.push({
        name: "Overtime Premium (0.5x)",
        pct: grossPay > 0 ? (overtimePay / grossPay) * 100 : 0,
        color: "bg-indigo-600",
      });
    }

    return {
      jobDetails,
      totalHours,
      straightTimeJobPay,
      totalStraightTime,
      regularRate,
      overtimeHours,
      otPremiumRate,
      overtimePay,
      grossPay,
      percentages,
    };
  }, [jobs, bonus, otThreshold]);

  // Utility Actions
  const handleCopySummary = () => {
    const currency = (val: number) => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(val);
    const hours = (val: number) => val.toFixed(1);
    
    let summaryText = `Weighted Overtime payroll Summary
--------------------------------------------
`;
    calc.jobDetails.forEach((job) => {
      summaryText += `${job.name}: ${hours(job.hours)} hrs @ ${currency(job.rate)}/hr = ${currency(job.straightTime)}\n`;
    });
    if (bonus > 0) summaryText += `Non-discretionary Bonus: ${currency(bonus)}\n`;
    summaryText += `--------------------------------------------
Total Hours Worked: ${hours(calc.totalHours)} hrs (Overtime: ${hours(calc.overtimeHours)} hrs)
Blended Regular Rate: ${currency(calc.regularRate)}/hr
Overtime Premium Rate (0.5x): ${currency(calc.otPremiumRate)}/hr
Overtime Premium Pay: ${currency(calc.overtimePay)}
Total Gross Pay: ${currency(calc.grossPay)}

Calculated instantly via Utilitymania Weighted Overtime Calculator.`;

    navigator.clipboard.writeText(summaryText);
    setCopiedSummary(true);
    setTimeout(() => setCopiedSummary(false), 2000);
  };

  const handleCopyShare = () => {
    const baseUrl = window.location.origin + window.location.pathname;
    const shareUrl = `${baseUrl}?bonus=${bonus}&threshold=${otThreshold}&jobs=${encodeURIComponent(JSON.stringify(jobs))}`;
    navigator.clipboard.writeText(shareUrl);
    setCopiedShare(true);
    setTimeout(() => setCopiedShare(false), 2000);
  };

  const handlePrint = () => {
    if (typeof window !== "undefined") {
      window.print();
    }
  };

  const handleReset = () => {
    setJobs([
      { id: "1", name: "Shift A", rate: 16, hours: 32 },
      { id: "2", name: "Shift B", rate: 12, hours: 12 },
    ]);
    setBonus(0);
    setOtThreshold(40);
  };

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD"
    }).format(val);
  };

  return (
    <div className="container mx-auto max-w-5xl px-4 py-8 space-y-8">
      {/* Gross Pay Results Banner */}
      <div className="p-8 rounded-3xl border-2 border-blue-200/80 bg-blue-50/70 flex flex-col md:flex-row items-center justify-between gap-6 print:border-slate-300 print:bg-white">
        <div className="space-y-2 text-center md:text-left">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-blue-100 text-blue-800 uppercase tracking-wider">
            <Clock className="w-3.5 h-3.5" />
            FLSA Blended Calculation
          </span>
          <h2 className="text-2xl md:text-3xl font-black text-slate-800 tracking-tight">
            Total Gross Pay: {formatCurrency(calc.grossPay)}
          </h2>
          <p className="text-slate-500 text-sm max-w-xl leading-relaxed">
            Straight-time pay represents {formatCurrency(calc.totalStraightTime)} of the total. 
            {calc.overtimeHours > 0 
              ? ` Overtime hours (${calc.overtimeHours.toFixed(1)} hrs) contributed ${formatCurrency(calc.overtimePay)} in half-time premium pay.`
              : " No overtime hours were worked during this workweek."
            }
          </p>
        </div>
        <div className="text-center md:text-right shrink-0">
          <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Total Paycheck</div>
          <div className="text-4xl md:text-5xl font-black text-blue-600">
            {formatCurrency(calc.grossPay)}
          </div>
          <div className="text-xs text-slate-400 mt-1.5">{calc.totalHours.toFixed(1)} Total Hours worked</div>
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-8 items-start">
        {/* LEFT COLUMN: INPUTS (lg:col-span-5) */}
        <div className="min-w-0 lg:col-span-5 bg-white border-2 border-slate-100 rounded-3xl p-6 shadow-sm space-y-6 print:hidden">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <h2 className="text-base font-bold text-slate-800">Job Rates & Hours</h2>
            <button 
              onClick={handleReset}
              className="text-xs flex items-center gap-1 font-semibold text-slate-400 hover:text-slate-600 transition-colors"
              aria-label="Reset fields"
            >
              <RotateCcw className="w-3 h-3" />
              Reset
            </button>
          </div>

          {/* Dynamic Job Rows */}
          <div className="space-y-4">
            <p className="text-xs font-bold text-slate-500">Hourly Rate Log</p>
            {jobs.map((job, idx) => (
              <div key={job.id} className="bg-slate-50/50 border border-slate-100 rounded-2xl p-4 space-y-3 relative group">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold text-slate-400 uppercase">Job / Shift #{idx + 1}</span>
                  {jobs.length > 1 && (
                    <button 
                      onClick={() => handleRemoveJob(job.id)}
                      className="text-slate-300 hover:text-rose-600 p-1 rounded-md transition-colors"
                      title="Remove this shift"
                      aria-label="Remove shift"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-12 gap-2">
                  <div className="col-span-12 sm:col-span-6 space-y-1">
                    <label className="text-[10px] font-semibold text-slate-500">Shift Name</label>
                    <input
                      type="text"
                      value={job.name}
                      onChange={(e) => handleUpdateJob(job.id, "name", e.target.value)}
                      className="w-full border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs text-slate-800 font-semibold focus:outline-blue-400"
                    />
                  </div>
                  <div className="col-span-6 sm:col-span-3 space-y-1">
                    <label className="text-[10px] font-semibold text-slate-500">Rate ($/hr)</label>
                    <input
                      type="number"
                      value={job.rate}
                      min="0"
                      onChange={(e) => handleUpdateJob(job.id, "rate", e.target.value)}
                      className="w-full border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs text-slate-800 font-semibold focus:outline-blue-400"
                    />
                  </div>
                  <div className="col-span-6 sm:col-span-3 space-y-1">
                    <label className="text-[10px] font-semibold text-slate-500">Hours worked</label>
                    <input
                      type="number"
                      value={job.hours}
                      min="0"
                      onChange={(e) => handleUpdateJob(job.id, "hours", e.target.value)}
                      className="w-full border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs text-slate-800 font-semibold focus:outline-blue-400"
                    />
                  </div>
                </div>
              </div>
            ))}

            <button 
              onClick={handleAddJob}
              className="w-full flex items-center justify-center gap-1.5 py-2.5 border-2 border-dashed border-slate-200 rounded-2xl text-xs font-bold text-slate-500 hover:text-blue-600 hover:border-blue-300 transition-colors bg-white mt-2"
            >
              <Plus className="w-4 h-4" />
              Add Job Rate / Shift
            </button>
          </div>

          {/* Bonuses & Threshold */}
          <div className="border-t border-slate-100 pt-4 space-y-4">
            <div className="space-y-1.5">
              <label htmlFor="bonus-input" className="text-xs font-bold text-slate-600 flex items-center gap-1.5">
                Non-discretionary Bonus ($)
                <div className="group relative">
                  <HelpCircle className="w-3.5 h-3.5 text-slate-300 hover:text-slate-400 cursor-pointer" />
                  <span className="pointer-events-none absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 rounded bg-slate-800 p-2 text-[10px] font-medium text-white shadow-md opacity-0 group-hover:opacity-100 transition-opacity z-10 leading-normal">
                    Attendance incentives, performance payouts, or commissions that are legally part of straight-time earnings under FLSA.
                  </span>
                </div>
              </label>
              <input
                id="bonus-input"
                type="number"
                value={bonus}
                min="0"
                onChange={(e) => setBonus(Number(e.target.value))}
                className="w-full border border-slate-200 rounded-xl py-2 px-3 text-sm text-slate-800 font-semibold focus:outline-none focus:border-blue-400"
                placeholder="0"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="threshold-input" className="text-xs font-bold text-slate-600 flex items-center gap-1.5">
                Overtime Weekly Threshold (Hours)
                <div className="group relative">
                  <HelpCircle className="w-3.5 h-3.5 text-slate-300 hover:text-slate-400 cursor-pointer" />
                  <span className="pointer-events-none absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 rounded bg-slate-800 p-2 text-[10px] font-medium text-white shadow-md opacity-0 group-hover:opacity-100 transition-opacity z-10 leading-normal">
                    The number of hours worked per week after which overtime is due. Standard is 40.
                  </span>
                </div>
              </label>
              <input
                id="threshold-input"
                type="number"
                value={otThreshold}
                min="1"
                onChange={(e) => setOtThreshold(Number(e.target.value))}
                className="w-full border border-slate-200 rounded-xl py-2 px-3 text-sm text-slate-800 font-semibold focus:outline-none focus:border-blue-400"
                placeholder="40"
              />
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: RESULTS (lg:col-span-7) */}
        <div className="min-w-0 lg:col-span-7 space-y-6">
          {/* Toolbar Actions */}
          <div className="flex flex-wrap gap-2 justify-end print:hidden">
            <button 
              onClick={handleCopySummary}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-bold text-slate-600 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 hover:border-slate-300 transition-colors"
            >
              {copiedSummary ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
              {copiedSummary ? "Summary Copied!" : "Copy Summary"}
            </button>
            <button 
              onClick={handleCopyShare}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-bold text-slate-600 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 hover:border-slate-300 transition-colors"
            >
              {copiedShare ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Share2 className="w-3.5 h-3.5" />}
              {copiedShare ? "Link Copied!" : "Share Link"}
            </button>
            <button 
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-bold text-slate-600 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 hover:border-slate-300 transition-colors"
            >
              <Printer className="w-3.5 h-3.5" />
              Print Report
            </button>
          </div>

          {/* Core Rate Cards */}
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-white border border-slate-100 rounded-2xl p-4 shadow-sm text-center">
              <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block mb-1">Blended Rate</span>
              <p className="text-lg font-black text-slate-800">{formatCurrency(calc.regularRate)}/hr</p>
            </div>
            <div className="bg-white border border-slate-100 rounded-2xl p-4 shadow-sm text-center">
              <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block mb-1">OT Premium (0.5x)</span>
              <p className="text-lg font-black text-slate-800">{formatCurrency(calc.otPremiumRate)}/hr</p>
            </div>
            <div className="bg-white border border-slate-100 rounded-2xl p-4 shadow-sm text-center">
              <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block mb-1">Overtime Hours</span>
              <p className="text-lg font-black text-slate-800">{calc.overtimeHours.toFixed(1)} hrs</p>
            </div>
          </div>

          {/* Earnings Breakdown Progress Bar */}
          {calc.grossPay > 0 && (
            <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm space-y-4">
              <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider">Gross Paycheck Breakdown</h3>
              
              {/* Stacked Bar */}
              <div className="h-5 w-full bg-slate-100 rounded-lg overflow-hidden flex">
                {calc.percentages.map((item, idx) => (
                  <div 
                    key={idx}
                    style={{ width: `${item.pct}%` }}
                    className={`${item.color || "bg-blue-400"} h-full hover:brightness-95 transition-all`}
                    title={`${item.name}: ${item.pct.toFixed(1)}%`}
                  />
                ))}
              </div>
              
              {/* Legends */}
              <div className="flex flex-wrap gap-x-4 gap-y-2">
                {calc.jobDetails.map((job) => (
                  <div key={job.id} className="flex items-center gap-1.5 text-[10px] text-slate-500 font-semibold">
                    <div className="w-2.5 h-2.5 rounded bg-blue-500" />
                    <span>{job.name} ({formatCurrency(job.straightTime)})</span>
                  </div>
                ))}
                {bonus > 0 && (
                  <div className="flex items-center gap-1.5 text-[10px] text-slate-500 font-semibold">
                    <div className="w-2.5 h-2.5 rounded bg-amber-400" />
                    <span>Bonus ({formatCurrency(bonus)})</span>
                  </div>
                )}
                {calc.overtimePay > 0 && (
                  <div className="flex items-center gap-1.5 text-[10px] text-slate-500 font-semibold">
                    <div className="w-2.5 h-2.5 rounded bg-indigo-600" />
                    <span>OT Premium ({formatCurrency(calc.overtimePay)})</span>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Side-by-Side detailed table */}
          <div className="bg-white border-2 border-slate-100 rounded-3xl overflow-hidden shadow-sm">
            <div className="p-5 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
              <h3 className="text-sm font-bold text-slate-800">Straight-Time & Overtime Breakdown</h3>
              <span className="text-[10px] font-bold uppercase text-slate-400 bg-white border border-slate-150 px-2 py-0.5 rounded-md">
                Detailed Log
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-slate-500 border-collapse">
                <thead>
                  <tr className="border-b border-slate-150 font-bold text-slate-700 bg-slate-100/50">
                    <th className="p-4">Pay Element</th>
                    <th className="p-4">Hourly Rate</th>
                    <th className="p-4">Hours</th>
                    <th className="p-4 text-right">Straight-Time Pay</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {calc.jobDetails.map((job) => (
                    <tr key={job.id}>
                      <td className="p-4 font-semibold text-slate-700">{job.name}</td>
                      <td className="p-4">{formatCurrency(job.rate)}/hr</td>
                      <td className="p-4">{job.hours.toFixed(1)} hrs</td>
                      <td className="p-4 text-right font-medium text-slate-800">{formatCurrency(job.straightTime)}</td>
                    </tr>
                  ))}
                  {bonus > 0 && (
                    <tr>
                      <td className="p-4 font-semibold text-slate-700">Non-discretionary Bonus</td>
                      <td className="p-4 text-slate-400">—</td>
                      <td className="p-4 text-slate-400">—</td>
                      <td className="p-4 text-right font-medium text-slate-800">{formatCurrency(bonus)}</td>
                    </tr>
                  )}
                  <tr className="bg-slate-50 font-bold">
                    <td className="p-4 text-slate-800" colSpan={3}>Subtotal Straight-Time Earnings</td>
                    <td className="p-4 text-right text-slate-800">{formatCurrency(calc.totalStraightTime)}</td>
                  </tr>
                  
                  {calc.overtimeHours > 0 && (
                    <>
                      <tr>
                        <td className="p-4 font-semibold text-slate-700">
                          Weighted Overtime Premium
                          <span className="block text-[10px] text-slate-400 font-normal">
                            (Blended rate {formatCurrency(calc.regularRate)}/hr × 0.5 premium multiplier)
                          </span>
                        </td>
                        <td className="p-4 text-indigo-700 font-semibold">{formatCurrency(calc.otPremiumRate)}/hr</td>
                        <td className="p-4 text-indigo-700 font-semibold">{calc.overtimeHours.toFixed(1)} hrs</td>
                        <td className="p-4 text-right text-indigo-700 font-bold">{formatCurrency(calc.overtimePay)}</td>
                      </tr>
                    </>
                  )}
                  <tr className="bg-slate-900 text-white font-black text-sm">
                    <td className="p-4" colSpan={3}>Gross Earnings</td>
                    <td className="p-4 text-right text-emerald-400">{formatCurrency(calc.grossPay)}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Interactive Step-by-Step Math Guide */}
          {calc.totalHours > 0 && (
            <div className="bg-slate-50 border border-slate-100 rounded-3xl p-6 space-y-4">
              <h4 className="text-xs font-bold text-slate-700 uppercase tracking-widest">Mathematical Formula Guide</h4>
              <div className="text-xs text-slate-500 space-y-3 leading-relaxed">
                <p>
                  <strong>1. Determine total earnings at straight-time rates:</strong>
                  <br />
                  Add up the earnings from all job rates: 
                  {" "}{calc.jobDetails.map((job) => `(${job.hours.toFixed(1)} hrs × ${formatCurrency(job.rate)})`).join(" + ")} 
                  {bonus > 0 ? ` + ${formatCurrency(bonus)} bonus` : ""} = <strong>{formatCurrency(calc.totalStraightTime)}</strong>.
                </p>
                
                <p>
                  <strong>2. Calculate the blended regular rate of pay:</strong>
                  <br />
                  Divide total straight-time earnings ({formatCurrency(calc.totalStraightTime)}) by total hours worked ({calc.totalHours.toFixed(1)} hrs):
                  <br />
                  <code className="inline-block bg-slate-200/50 px-1.5 py-0.5 rounded font-mono text-[10px] mt-1 text-slate-700">
                    {formatCurrency(calc.totalStraightTime)} ÷ {calc.totalHours.toFixed(1)} hours = {formatCurrency(calc.regularRate)}/hr
                  </code>
                </p>

                {calc.overtimeHours > 0 ? (
                  <>
                    <p>
                      <strong>3. Compute the overtime premium rate:</strong>
                      <br />
                      Multiply the blended regular rate ({formatCurrency(calc.regularRate)}/hr) by 0.5 (half-time premium rate):
                      <br />
                      <code className="inline-block bg-slate-200/50 px-1.5 py-0.5 rounded font-mono text-[10px] mt-1 text-slate-700">
                        {formatCurrency(calc.regularRate)} × 0.5 = {formatCurrency(calc.otPremiumRate)}/hr
                      </code>
                    </p>
                    <p>
                      <strong>4. Compute total overtime premium pay:</strong>
                      <br />
                      Multiply overtime hours ({calc.overtimeHours.toFixed(1)} hrs) by the overtime premium rate ({formatCurrency(calc.otPremiumRate)}/hr):
                      <br />
                      <code className="inline-block bg-slate-200/50 px-1.5 py-0.5 rounded font-mono text-[10px] mt-1 text-slate-700">
                        {calc.overtimeHours.toFixed(1)} overtime hours × {formatCurrency(calc.otPremiumRate)} = {formatCurrency(calc.overtimePay)}
                      </code>
                    </p>
                    <p className="font-semibold text-slate-700">
                      Total Paycheck = Straight-time Subtotal ({formatCurrency(calc.totalStraightTime)}) + Overtime Premium Pay ({formatCurrency(calc.overtimePay)}) = {formatCurrency(calc.grossPay)}.
                    </p>
                  </>
                ) : (
                  <p className="font-semibold text-slate-700">
                    No overtime premium applies since total hours worked ({calc.totalHours.toFixed(1)} hrs) did not exceed the weekly threshold of {otThreshold} hours.
                  </p>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
