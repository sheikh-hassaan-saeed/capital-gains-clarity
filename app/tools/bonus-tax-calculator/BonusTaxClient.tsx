"use client";

import { useEffect, useMemo, useState } from "react";
import { 
  DollarSign, 
  HelpCircle, 
  AlertTriangle, 
  Check, 
  Copy, 
  Printer, 
  Share2, 
  RotateCcw, 
  Info,
  TrendingUp,
  Percent,
  CheckCircle,
  TrendingDown
} from "lucide-react";

// 2026 Federal tax brackets
const FEDERAL_BRACKETS_2026 = {
  Single: [
    { limit: 12400, rate: 0.10 },
    { limit: 50400, rate: 0.12 },
    { limit: 105700, rate: 0.22 },
    { limit: 201775, rate: 0.24 },
    { limit: 256225, rate: 0.32 },
    { limit: 640600, rate: 0.35 },
    { limit: Infinity, rate: 0.37 },
  ],
  MFJ: [
    { limit: 24800, rate: 0.10 },
    { limit: 100800, rate: 0.12 },
    { limit: 211400, rate: 0.22 },
    { limit: 403550, rate: 0.24 },
    { limit: 512450, rate: 0.32 },
    { limit: 768700, rate: 0.35 },
    { limit: Infinity, rate: 0.37 },
  ],
  HoH: [
    { limit: 17700, rate: 0.10 },
    { limit: 67450, rate: 0.12 },
    { limit: 105700, rate: 0.22 },
    { limit: 201750, rate: 0.24 },
    { limit: 256200, rate: 0.32 },
    { limit: 640600, rate: 0.35 },
    { limit: Infinity, rate: 0.37 },
  ],
};

const STANDARD_DEDUCTIONS_2026 = {
  Single: 16100,
  MFJ: 32200,
  HoH: 24150,
};

function calculateFederalTax(income: number, status: string): number {
  if (income <= 0) return 0;
  const brackets = FEDERAL_BRACKETS_2026[status as keyof typeof FEDERAL_BRACKETS_2026] || FEDERAL_BRACKETS_2026.Single;
  let tax = 0;
  let prevLimit = 0;
  for (const b of brackets) {
    if (income > b.limit) {
      tax += (b.limit - prevLimit) * b.rate;
      prevLimit = b.limit;
    } else {
      tax += (income - prevLimit) * b.rate;
      break;
    }
  }
  return tax;
}

export default function BonusTaxClient() {
  // Input states
  const [bonusAmount, setBonusAmount] = useState<number>(10000);
  const [salary, setSalary] = useState<number>(85000);
  const [filingStatus, setFilingStatus] = useState<string>("Single");
  const [stateName, setStateName] = useState<string>("CA");
  const [otherStateRate, setOtherStateRate] = useState<number>(5);
  const [preTax401k, setPreTax401k] = useState<number>(0); // Percentage 0% to 50%
  const [withholdingMethod, setWithholdingMethod] = useState<string>("Percentage");

  // UI States
  const [copiedSummary, setCopiedSummary] = useState<boolean>(false);
  const [copiedShare, setCopiedShare] = useState<boolean>(false);

  // Load URL parameters on mount
  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const bonus = params.get("bonus");
      const sal = params.get("salary");
      const status = params.get("status");
      const st = params.get("state");
      const method = params.get("method");

      if (bonus) setBonusAmount(Number(bonus));
      if (sal) setSalary(Number(sal));
      if (status && ["Single", "MFJ", "HoH"].includes(status)) setFilingStatus(status);
      if (st) setStateName(st);
      if (method && ["Percentage", "Aggregate"].includes(method)) setWithholdingMethod(method);
    }
  }, []);

  // Main Calculations
  const calc = useMemo(() => {
    const status = filingStatus as "Single" | "MFJ" | "HoH";
    const standardDeduction = STANDARD_DEDUCTIONS_2026[status];
    
    // --- 1. FICA CALCULATIONS ---
    const SS_WAGE_BASE_2026 = 184500;
    const remainingSSCap = Math.max(0, SS_WAGE_BASE_2026 - salary);
    const ssTaxableBonus = Math.min(bonusAmount, remainingSSCap);
    const ssTax = ssTaxableBonus * 0.062;

    const medRegular = bonusAmount * 0.0145;
    
    // Additional Medicare (0.9% tax)
    const addMedicareLimit = status === "MFJ" ? 250000 : 200000;
    const cumulativeWages = salary + bonusAmount;
    let addMedicareTax = 0;

    if (salary >= addMedicareLimit) {
      addMedicareTax = bonusAmount * 0.009;
    } else if (cumulativeWages > addMedicareLimit) {
      addMedicareTax = (cumulativeWages - addMedicareLimit) * 0.009;
    }
    const medTax = medRegular + addMedicareTax;
    const totalFica = ssTax + medTax;

    // --- 2. PRE-TAX RETIREMENT CONTRIBUTIONS ---
    const preTaxDeductions = (preTax401k / 100) * bonusAmount;
    const taxableBonus = Math.max(0, bonusAmount - preTaxDeductions);

    // --- 3. FEDERAL INCOME TAX WITHHOLDING ---
    let fedWithholding = 0;

    if (withholdingMethod === "Percentage") {
      // Percentage Method: flat 22% rate (or 37% if individual supplemental wage exceeds $1M)
      if (taxableBonus > 1000000) {
        fedWithholding = (1000000 * 0.22) + ((taxableBonus - 1000000) * 0.37);
      } else {
        fedWithholding = taxableBonus * 0.22;
      }
    } else {
      // Aggregate Method: progressive tax on aggregate pay check
      // For estimation, we model this as: tax on (Salary + Bonus) minus tax on Salary
      const taxableSalary = Math.max(0, salary - standardDeduction);
      const taxableSalaryAndBonus = Math.max(0, salary + taxableBonus - standardDeduction);
      
      const taxOnSalary = calculateFederalTax(taxableSalary, status);
      const taxOnSalaryAndBonus = calculateFederalTax(taxableSalaryAndBonus, status);
      fedWithholding = Math.max(0, taxOnSalaryAndBonus - taxOnSalary);
    }

    // --- 4. STATE INCOME TAX WITHHOLDING ---
    let stateWithholding = 0;
    if (stateName === "CA") {
      stateWithholding = taxableBonus * 0.1023; // CA flat supplemental rate for bonuses
    } else if (stateName === "NY") {
      stateWithholding = taxableBonus * 0.1170; // NY flat supplemental rate
    } else if (stateName === "IL") {
      stateWithholding = taxableBonus * 0.0495; // IL flat rate
    } else if (stateName === "TX" || stateName === "FL") {
      stateWithholding = 0;
    } else {
      stateWithholding = taxableBonus * (otherStateRate / 100);
    }

    // --- 5. NET TAKE-HOME PAY ---
    const totalTaxWithholdings = totalFica + fedWithholding + stateWithholding;
    const takeHome = Math.max(0, bonusAmount - totalTaxWithholdings - preTaxDeductions);
    const takeHomePct = bonusAmount > 0 ? (takeHome / bonusAmount) * 100 : 0;

    // --- 6. ACTUAL TAX LIABILITY VS WITHHOLDING (Tax Refund Estimator) ---
    // Calculate the actual progressive tax owed on the bonus based on salary
    const actualTaxableSalary = Math.max(0, salary - standardDeduction);
    const actualTaxableSalaryAndBonus = Math.max(0, salary + taxableBonus - standardDeduction);
    const actualTaxOnSalary = calculateFederalTax(actualTaxableSalary, status);
    const actualTaxOnSalaryAndBonus = calculateFederalTax(actualTaxableSalaryAndBonus, status);
    const actualFedTaxOwed = actualTaxOnSalaryAndBonus - actualTaxOnSalary;

    // Find actual marginal tax rate bracket
    const brackets = FEDERAL_BRACKETS_2026[status] || FEDERAL_BRACKETS_2026.Single;
    let marginalBracket = 10;
    for (const b of brackets) {
      if (actualTaxableSalaryAndBonus <= b.limit) {
        marginalBracket = Math.round(b.rate * 100);
        break;
      }
    }

    const difference = fedWithholding - actualFedTaxOwed;
    let discrepancyStatus = "equal";
    if (difference > 1) discrepancyStatus = "refund";
    else if (difference < -1) discrepancyStatus = "deficit";

    // Percentages for the progress bar
    const barPct = {
      takeHome: (takeHome / bonusAmount) * 100,
      preTax: (preTaxDeductions / bonusAmount) * 100,
      fedTax: (fedWithholding / bonusAmount) * 100,
      stateTax: (stateWithholding / bonusAmount) * 100,
      fica: (totalFica / bonusAmount) * 100,
    };

    return {
      ssTax,
      medTax,
      medRegular,
      addMedicareTax,
      totalFica,
      preTaxDeductions,
      taxableBonus,
      fedWithholding,
      stateWithholding,
      totalTaxWithholdings,
      takeHome,
      takeHomePct,
      actualFedTaxOwed,
      marginalBracket,
      difference,
      discrepancyStatus,
      barPct,
    };
  }, [bonusAmount, salary, filingStatus, stateName, otherStateRate, preTax401k, withholdingMethod]);

  // Utility Actions
  const handleCopySummary = () => {
    const currency = (val: number) => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(val);
    const pct = (val: number) => val.toFixed(1) + "%";

    const summaryText = `Bonus Take-Home Paycheck Summary (2026 Rules)
--------------------------------------------
Gross Bonus Amount: ${currency(bonusAmount)}
Annual Base Salary: ${currency(salary)}
Filing Status: ${filingStatus}
State: ${stateName}
Withholding Method: ${withholdingMethod}

TAX & DEDUCTIONS BREAKDOWN:
- Pre-Tax 401k/HSA: ${currency(calc.preTaxDeductions)}
- Social Security Tax (6.2%): ${currency(calc.ssTax)}
- Medicare Tax (incl. 0.9% additional): ${currency(calc.medTax)}
- Federal Tax Withheld: ${currency(calc.fedWithholding)}
- State Tax Withheld: ${currency(calc.stateWithholding)}
--------------------------------------------
Total Taxes Withheld: ${currency(calc.totalTaxWithholdings)}
Net Take-Home Check: ${currency(calc.takeHome)} (${pct(calc.takeHomePct)} of Gross)

REFUND ESTIMATION:
- Actual Tax Owed: ${currency(calc.actualFedTaxOwed)} (based on your ${calc.marginalBracket}% bracket)
- Status: ${
      calc.discrepancyStatus === "refund"
        ? `Overpaid! Projected refund of ${currency(calc.difference)} on your tax return.`
        : calc.discrepancyStatus === "deficit"
        ? `Underpaid! You may owe an additional ${currency(Math.abs(calc.difference))} at tax time.`
        : "Perfectly balanced."
    }

Calculated instantly via Utilitymania Bonus Tax Calculator.`;

    navigator.clipboard.writeText(summaryText);
    setCopiedSummary(true);
    setTimeout(() => setCopiedSummary(false), 2000);
  };

  const handleCopyShare = () => {
    const baseUrl = window.location.origin + window.location.pathname;
    const shareUrl = `${baseUrl}?bonus=${bonusAmount}&salary=${salary}&status=${filingStatus}&state=${stateName}&method=${withholdingMethod}`;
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
    setBonusAmount(10000);
    setSalary(85000);
    setFilingStatus("Single");
    setStateName("CA");
    setOtherStateRate(5);
    setPreTax401k(0);
    setWithholdingMethod("Percentage");
  };

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD"
    }).format(val);
  };

  return (
    <div className="container mx-auto max-w-5xl px-4 py-8 space-y-8">
      {/* Primary payout results banner */}
      <div className="p-8 rounded-3xl border-2 border-amber-200/80 bg-amber-50/70 flex flex-col md:flex-row items-center justify-between gap-6 print:border-slate-300 print:bg-white">
        <div className="space-y-2 text-center md:text-left">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-800 uppercase tracking-wider">
            <TrendingUp className="w-3.5 h-3.5" />
            2026 IRS Supplemental Codes
          </span>
          <h2 className="text-2xl md:text-3xl font-black text-slate-800 tracking-tight">
            Net Bonus Take-Home: {formatCurrency(calc.takeHome)}
          </h2>
          <p className="text-slate-500 text-sm max-w-xl leading-relaxed">
            You keep <strong>{calc.takeHomePct.toFixed(1)}%</strong> of your gross bonus. 
            {" "}Total withholdings (federal, state, and payroll taxes) consumed {formatCurrency(calc.totalTaxWithholdings)}.
            {calc.preTaxDeductions > 0 && ` Pre-tax retirement deductions saved ${formatCurrency(calc.preTaxDeductions)} from income taxes.`}
          </p>
        </div>
        <div className="text-center md:text-right shrink-0">
          <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Net Paycheck</div>
          <div className="text-4xl md:text-5xl font-black text-amber-600">
            {formatCurrency(calc.takeHome)}
          </div>
          <div className="text-xs text-slate-400 mt-1.5">Gross: {formatCurrency(bonusAmount)}</div>
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-8 items-start">
        {/* LEFT COLUMN: INPUTS (lg:col-span-5) */}
        <div className="lg:col-span-5 bg-white border-2 border-slate-100 rounded-3xl p-6 shadow-sm space-y-6 print:hidden">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <h2 className="text-base font-bold text-slate-800">Bonus & Salary Settings</h2>
            <button 
              onClick={handleReset}
              className="text-xs flex items-center gap-1 font-semibold text-slate-400 hover:text-slate-600 transition-colors"
              aria-label="Reset fields"
            >
              <RotateCcw className="w-3 h-3" />
              Reset
            </button>
          </div>

          {/* Bonus Amount */}
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <label htmlFor="bonus-input" className="text-xs font-bold text-slate-600 flex items-center gap-1.5">
                Gross Bonus Amount
                <div className="group relative">
                  <HelpCircle className="w-3.5 h-3.5 text-slate-300 hover:text-slate-400 cursor-pointer" />
                  <span className="pointer-events-none absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 rounded bg-slate-800 p-2 text-[10px] font-medium text-white shadow-md opacity-0 group-hover:opacity-100 transition-opacity z-10 leading-normal">
                    The total dollar amount of the bonus before taxes are withheld.
                  </span>
                </div>
              </label>
              <span className="text-sm font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded-lg border border-amber-100">
                {formatCurrency(bonusAmount)}
              </span>
            </div>
            <input 
              id="bonus-slider"
              type="range"
              min="1000"
              max="100000"
              step="1000"
              value={bonusAmount}
              onChange={(e) => setBonusAmount(Number(e.target.value))}
              className="w-full accent-amber-500 cursor-pointer h-1.5 bg-slate-100 rounded-lg appearance-none"
            />
            <div className="relative rounded-xl border border-slate-200">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <DollarSign className="h-4 w-4 text-slate-400" />
              </div>
              <input
                id="bonus-input"
                type="number"
                value={bonusAmount}
                onChange={(e) => setBonusAmount(Number(e.target.value))}
                className="w-full border-0 focus:ring-0 rounded-xl py-2.5 pl-8 pr-4 text-sm text-slate-800 font-semibold focus:outline-amber-400"
                placeholder="10000"
              />
            </div>
          </div>

          {/* Regular Annual Salary */}
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <label htmlFor="salary-input" className="text-xs font-bold text-slate-600 flex items-center gap-1.5">
                Regular Annual Salary
                <div className="group relative">
                  <HelpCircle className="w-3.5 h-3.5 text-slate-300 hover:text-slate-400 cursor-pointer" />
                  <span className="pointer-events-none absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 rounded bg-slate-800 p-2 text-[10px] font-medium text-white shadow-md opacity-0 group-hover:opacity-100 transition-opacity z-10 leading-normal">
                    Your base annual salary. Required to estimate FICA caps and tax bracket limits.
                  </span>
                </div>
              </label>
              <span className="text-sm font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded-lg border border-amber-100">
                {formatCurrency(salary)}
              </span>
            </div>
            <input 
              id="salary-slider"
              type="range"
              min="20000"
              max="250000"
              step="5000"
              value={salary}
              onChange={(e) => setSalary(Number(e.target.value))}
              className="w-full accent-amber-500 cursor-pointer h-1.5 bg-slate-100 rounded-lg appearance-none"
            />
            <div className="relative rounded-xl border border-slate-200">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <DollarSign className="h-4 w-4 text-slate-400" />
              </div>
              <input
                id="salary-input"
                type="number"
                value={salary}
                onChange={(e) => setSalary(Number(e.target.value))}
                className="w-full border-0 focus:ring-0 rounded-xl py-2.5 pl-8 pr-4 text-sm text-slate-800 font-semibold focus:outline-amber-400"
                placeholder="85000"
              />
            </div>
            {salary >= 184500 && (
              <p className="text-[11px] text-emerald-600 bg-emerald-50 border border-emerald-100/50 p-2 rounded-xl flex gap-1.5 items-start">
                <CheckCircle className="w-3.5 h-3.5 shrink-0 mt-0.5 text-emerald-500" />
                <span>You have crossed the <strong>$184,500 Social Security cap</strong>. Your bonus is exempt from 6.2% SS tax!</span>
              </p>
            )}
          </div>

          {/* Filing Status & State */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label htmlFor="filing-status-select" className="text-xs font-bold text-slate-600">Filing Status</label>
              <select
                id="filing-status-select"
                value={filingStatus}
                onChange={(e) => setFilingStatus(e.target.value)}
                className="w-full border border-slate-200 rounded-xl py-2.5 px-3 text-sm text-slate-800 font-semibold focus:outline-none focus:border-amber-400"
              >
                <option value="Single">Single</option>
                <option value="MFJ">Married Filing Jointly</option>
                <option value="HoH">Head of Household</option>
              </select>
            </div>

            <div className="space-y-2">
              <label htmlFor="state-select" className="text-xs font-bold text-slate-600">State Flat Taxes</label>
              <select
                id="state-select"
                value={stateName}
                onChange={(e) => setStateName(e.target.value)}
                className="w-full border border-slate-200 rounded-xl py-2.5 px-3 text-sm text-slate-800 font-semibold focus:outline-none focus:border-amber-400"
              >
                <option value="CA">California (10.23%)</option>
                <option value="NY">New York (11.70%)</option>
                <option value="IL">Illinois (4.95%)</option>
                <option value="TX">Texas (0%)</option>
                <option value="FL">Florida (0%)</option>
                <option value="Other">Other (Custom %)</option>
              </select>
            </div>
          </div>

          {stateName === "Other" && (
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <label htmlFor="other-state-rate" className="text-xs font-semibold text-slate-500">Custom State Tax Rate (%)</label>
                <span className="text-xs font-bold text-slate-600">{otherStateRate}%</span>
              </div>
              <input
                id="other-state-rate"
                type="range"
                min="0"
                max="10"
                step="0.5"
                value={otherStateRate}
                onChange={(e) => setOtherStateRate(Number(e.target.value))}
                className="w-full accent-slate-500 cursor-pointer h-1.5 bg-slate-100 rounded-lg appearance-none"
              />
            </div>
          )}

          {/* Withholding Method Toggle */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-600">Withholding Payroll Method</label>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => setWithholdingMethod("Percentage")}
                className={`py-2.5 px-3 rounded-xl text-xs font-bold border transition-all ${
                  withholdingMethod === "Percentage"
                    ? "bg-amber-50 text-amber-600 border-amber-250 shadow-sm"
                    : "bg-white text-slate-500 border-slate-200 hover:bg-slate-50"
                }`}
              >
                Percentage Method
                <span className="block text-[8px] font-normal text-slate-400 mt-0.5">22% Flat Federal</span>
              </button>
              <button
                onClick={() => setWithholdingMethod("Aggregate")}
                className={`py-2.5 px-3 rounded-xl text-xs font-bold border transition-all ${
                  withholdingMethod === "Aggregate"
                    ? "bg-amber-50 text-amber-600 border-amber-250 shadow-sm"
                    : "bg-white text-slate-500 border-slate-200 hover:bg-slate-50"
                }`}
              >
                Aggregate Method
                <span className="block text-[8px] font-normal text-slate-400 mt-0.5">Progressive bracket rate</span>
              </button>
            </div>
          </div>

          {/* Pre-tax Deductions 401(k) slider */}
          <div className="space-y-2 border-t border-slate-100 pt-4">
            <div className="flex justify-between items-center">
              <label htmlFor="deductions-slider" className="text-xs font-bold text-slate-600 flex items-center gap-1.5">
                401(k) Pre-Tax Allocation (%)
                <div className="group relative">
                  <HelpCircle className="w-3.5 h-3.5 text-slate-300 hover:text-slate-400 cursor-pointer" />
                  <span className="pointer-events-none absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 rounded bg-slate-800 p-2 text-[10px] font-medium text-white shadow-md opacity-0 group-hover:opacity-100 transition-opacity z-10 leading-normal">
                    Pre-tax 401(k) contribution rate. Reduces federal and state income tax withholding on the bonus (does not reduce FICA).
                  </span>
                </div>
              </label>
              <span className="text-xs font-bold text-slate-600">{preTax401k}%</span>
            </div>
            <input 
              id="deductions-slider"
              type="range"
              min="0"
              max="50"
              step="1"
              value={preTax401k}
              onChange={(e) => setPreTax401k(Number(e.target.value))}
              className="w-full accent-slate-500 cursor-pointer h-1.5 bg-slate-100 rounded-lg appearance-none"
            />
          </div>
        </div>

        {/* RIGHT COLUMN: RESULTS (lg:col-span-7) */}
        <div className="lg:col-span-7 space-y-6">
          {/* Action Toolbar */}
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

          {/* Quick Metrics */}
          <div className="grid grid-cols-3 gap-4 text-center">
            <div className="bg-white border border-slate-100 rounded-2xl p-4 shadow-sm">
              <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block mb-1">Gross Bonus</span>
              <p className="text-lg font-black text-slate-800">{formatCurrency(bonusAmount)}</p>
            </div>
            <div className="bg-white border border-slate-100 rounded-2xl p-4 shadow-sm">
              <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block mb-1">Total Withheld</span>
              <p className="text-lg font-black text-rose-600">{formatCurrency(calc.totalTaxWithholdings)}</p>
            </div>
            <div className="bg-white border border-slate-100 rounded-2xl p-4 shadow-sm">
              <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block mb-1">Take-Home %</span>
              <p className="text-lg font-black text-slate-800">{calc.takeHomePct.toFixed(1)}%</p>
            </div>
          </div>

          {/* Dynamic Withholding vs Actual Tax Liability Card (Refund Estimator) */}
          <div className={`p-6 rounded-3xl border border-dashed flex flex-col gap-3 ${
            calc.discrepancyStatus === "refund"
              ? "bg-emerald-50/50 border-emerald-200 text-emerald-800"
              : calc.discrepancyStatus === "deficit"
              ? "bg-rose-50/50 border-rose-200 text-rose-800"
              : "bg-slate-50 border-slate-200 text-slate-700"
          }`}>
            <div className="flex items-start gap-3">
              {calc.discrepancyStatus === "refund" ? (
                <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              ) : (
                <AlertTriangle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
              )}
              
              <div className="space-y-1.5 text-xs">
                <h4 className="font-bold uppercase tracking-wider text-[11px] text-slate-500">
                  withholding vs. actual tax liability
                </h4>
                <p className="leading-relaxed">
                  {calc.discrepancyStatus === "refund" ? (
                    <span>
                      <strong>Tax Refund Opportunity:</strong> Your progressive marginal federal tax rate is estimated at <strong>{calc.marginalBracket}%</strong>, but your employer is withholding federal taxes at <strong>{withholdingMethod === "Percentage" ? "22%" : `${(calc.fedWithholding / calc.taxableBonus * 100).toFixed(1)}%`}</strong>. You are over-withholding by about {((calc.fedWithholding - calc.actualFedTaxOwed) / calc.taxableBonus * 100).toFixed(0)}%, which will yield a projected <strong>{formatCurrency(calc.difference)} tax refund</strong> when you file your 2026 returns!
                    </span>
                  ) : calc.discrepancyStatus === "deficit" ? (
                    <span>
                      <strong>Tax Underpayment Alert:</strong> Your progressive marginal federal tax rate is estimated at <strong>{calc.marginalBracket}%</strong>, but your employer is only withholding federal taxes at <strong>{withholdingMethod === "Percentage" ? "22%" : `${(calc.fedWithholding / calc.taxableBonus * 100).toFixed(1)}%`}</strong>. You are under-withholding on this bonus by <strong>{formatCurrency(Math.abs(calc.difference))}</strong>, which you may have to pay back when you file.
                    </span>
                  ) : (
                    <span>
                      Your federal withholding matches your actual tax bracket rate. No major refund or tax liability adjustments are expected.
                    </span>
                  )}
                </p>
                <p className="text-[10px] text-slate-400">
                  This comparison assumes you claim the standard deduction and have no other income adjustments.
                </p>
              </div>
            </div>
          </div>

          {/* Breakdown progress bar */}
          {bonusAmount > 0 && (
            <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm space-y-4">
              <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider">Gross Pay allocation</h3>
              
              {/* Progress stack */}
              <div className="h-5 w-full bg-slate-100 rounded-lg overflow-hidden flex">
                <div style={{ width: `${calc.barPct.takeHome}%` }} className="bg-amber-500 h-full" title="Take Home" />
                <div style={{ width: `${calc.barPct.preTax}%` }} className="bg-amber-200 h-full" title="401(k) Contribution" />
                <div style={{ width: `${calc.barPct.fedTax}%` }} className="bg-rose-500 h-full" title="Federal Tax Withholding" />
                <div style={{ width: `${calc.barPct.stateTax}%` }} className="bg-rose-300 h-full" title="State Tax Withholding" />
                <div style={{ width: `${calc.barPct.fica}%` }} className="bg-indigo-600 h-full" title="FICA Tax" />
              </div>
              
              {/* Legends */}
              <div className="flex flex-wrap gap-x-4 gap-y-2 text-[10px] text-slate-400 font-semibold">
                <div className="flex items-center gap-1">
                  <div className="w-2.5 h-2.5 rounded bg-amber-500" />
                  <span>Take Home ({formatCurrency(calc.takeHome)})</span>
                </div>
                {calc.preTaxDeductions > 0 && (
                  <div className="flex items-center gap-1">
                    <div className="w-2.5 h-2.5 rounded bg-amber-200" />
                    <span>401(k) Pre-tax ({formatCurrency(calc.preTaxDeductions)})</span>
                  </div>
                )}
                <div className="flex items-center gap-1">
                  <div className="w-2.5 h-2.5 rounded bg-rose-500" />
                  <span>Federal Tax ({formatCurrency(calc.fedWithholding)})</span>
                </div>
                {calc.stateWithholding > 0 && (
                  <div className="flex items-center gap-1">
                    <div className="w-2.5 h-2.5 rounded bg-rose-300" />
                    <span>State Tax ({formatCurrency(calc.stateWithholding)})</span>
                  </div>
                )}
                <div className="flex items-center gap-1">
                  <div className="w-2.5 h-2.5 rounded bg-indigo-600" />
                  <span>FICA ({formatCurrency(calc.totalFica)})</span>
                </div>
              </div>
            </div>
          )}

          {/* Detailed paycheck calculations table */}
          <div className="bg-white border-2 border-slate-100 rounded-3xl overflow-hidden shadow-sm">
            <div className="p-5 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
              <h3 className="text-sm font-bold text-slate-800">Bonus Withholding Statement</h3>
              <span className="text-[10px] font-bold uppercase text-slate-400 bg-white border border-slate-150 px-2 py-0.5 rounded-md">
                Estimated Pay stub
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-slate-500 border-collapse">
                <thead>
                  <tr className="border-b border-slate-150 font-bold text-slate-700 bg-slate-100/50">
                    <th className="p-4">Pay Check Item</th>
                    <th className="p-4">Withholding Method / Rates</th>
                    <th className="p-4 text-right">Amount</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  <tr>
                    <td className="p-4 font-bold text-slate-800">Gross Bonus Pay</td>
                    <td className="p-4 text-slate-400">—</td>
                    <td className="p-4 text-right font-bold text-slate-800">{formatCurrency(bonusAmount)}</td>
                  </tr>
                  
                  {calc.preTaxDeductions > 0 && (
                    <tr>
                      <td className="p-4 font-semibold text-slate-700">Pre-tax 401(k)/HSA Contribution</td>
                      <td className="p-4">{preTax401k}% allocation</td>
                      <td className="p-4 text-right text-slate-600">−{formatCurrency(calc.preTaxDeductions)}</td>
                    </tr>
                  )}

                  <tr>
                    <td className="p-4 font-semibold text-slate-700">Social Security withholding</td>
                    <td className="p-4">
                      {salary >= 184500 
                        ? "Exempt ($184.5k Cap crossed)" 
                        : `6.2% on taxable base of ${formatCurrency(Math.min(bonusAmount, Math.max(0, 184500 - salary)))}`
                      }
                    </td>
                    <td className="p-4 text-right text-rose-600">−{formatCurrency(calc.ssTax)}</td>
                  </tr>
                  
                  <tr>
                    <td className="p-4 font-semibold text-slate-700">
                      Medicare withholding
                      {calc.addMedicareTax > 0 && (
                        <span className="block text-[10px] text-slate-400 font-normal">
                          Includes {formatCurrency(calc.addMedicareTax)} Additional 0.9% tax
                        </span>
                      )}
                    </td>
                    <td className="p-4">
                      1.45% base rate
                      {calc.addMedicareTax > 0 && ` + 0.9% above threshold`}
                    </td>
                    <td className="p-4 text-right text-rose-600">−{formatCurrency(calc.medTax)}</td>
                  </tr>

                  <tr>
                    <td className="p-4 font-semibold text-slate-700">Federal Tax Withholding</td>
                    <td className="p-4">
                      {withholdingMethod === "Percentage" 
                        ? "Flat 22% rate" 
                        : `Aggregate Progressive method`
                      }
                    </td>
                    <td className="p-4 text-right text-rose-600">−{formatCurrency(calc.fedWithholding)}</td>
                  </tr>

                  {calc.stateWithholding > 0 && (
                    <tr>
                      <td className="p-4 font-semibold text-slate-700">State Tax Withholding</td>
                      <td className="p-4">
                        {stateName === "CA" && "CA flat 10.23% rate"}
                        {stateName === "NY" && "NY flat 11.70% rate"}
                        {stateName === "IL" && "IL flat 4.95% rate"}
                        {stateName === "Other" && `Custom flat ${otherStateRate}% rate`}
                      </td>
                      <td className="p-4 text-right text-rose-600">−{formatCurrency(calc.stateWithholding)}</td>
                    </tr>
                  )}

                  <tr className="bg-slate-50 font-bold border-t border-slate-200">
                    <td className="p-4 text-slate-800" colSpan={2}>Total Tax & Deductions</td>
                    <td className="p-4 text-right text-rose-600 font-bold">
                      −{formatCurrency(calc.totalTaxWithholdings + calc.preTaxDeductions)}
                    </td>
                  </tr>

                  <tr className="bg-slate-900 text-white font-black text-sm">
                    <td className="p-4">Net Bonus Take-Home Pay</td>
                    <td className="p-4 text-[10px] font-normal text-slate-400">
                      Total paycheck allocation
                    </td>
                    <td className="p-4 text-right text-emerald-400 font-black text-sm">
                      {formatCurrency(calc.takeHome)}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
