"use client";

import { useEffect, useMemo, useState } from "react";
import { 
  Scale, 
  DollarSign, 
  HelpCircle, 
  AlertTriangle, 
  Check, 
  Copy, 
  Printer, 
  Share2, 
  RotateCcw, 
  TrendingUp, 
  ChevronDown, 
  ChevronUp, 
  Info 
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

// 2026 Standard deductions
const STANDARD_DEDUCTIONS_2026 = {
  Single: 16100,
  MFJ: 32200,
  HoH: 24150,
};

// 2026 QBI phase-in ranges
const QBI_PHASE_IN_2026 = {
  Single: { start: 201750, end: 276750, range: 75000 },
  HoH: { start: 201750, end: 276750, range: 75000 },
  MFJ: { start: 403500, end: 553500, range: 150000 },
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

export default function SCorpClient() {
  // Input states
  const [netIncome, setNetIncome] = useState<number>(120000);
  const [salary, setSalary] = useState<number>(60000);
  const [filingStatus, setFilingStatus] = useState<string>("Single");
  const [stateName, setStateName] = useState<string>("CA");
  const [stateTaxRate, setStateTaxRate] = useState<number>(5);
  const [otherHouseholdIncome, setOtherHouseholdIncome] = useState<number>(0);
  
  // S Corp specific expenses
  const [payrollService, setPayrollService] = useState<number>(600);
  const [taxPrep, setTaxPrep] = useState<number>(1000);
  const [bookkeeping, setBookkeeping] = useState<number>(400);

  // Other employees toggle
  const [hasOtherEmployees, setHasOtherEmployees] = useState<boolean>(false);
  const [otherW2Wages, setOtherW2Wages] = useState<number>(0);

  // UI States
  const [showAdvanced, setShowAdvanced] = useState<boolean>(false);
  const [copiedSummary, setCopiedSummary] = useState<boolean>(false);
  const [copiedShare, setCopiedShare] = useState<boolean>(false);

  // Set initial params from URL if present
  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const inc = params.get("income");
      const sal = params.get("salary");
      const status = params.get("status");
      const st = params.get("state");
      const otherInc = params.get("other_income");

      if (inc) setNetIncome(Number(inc));
      if (sal) setSalary(Number(sal));
      if (status && ["Single", "MFJ", "HoH"].includes(status)) setFilingStatus(status);
      if (st) setStateName(st);
      if (otherInc) setOtherHouseholdIncome(Number(otherInc));
    }
  }, []);

  // Update salary suggestions when net business income changes
  const handleNetIncomeChange = (val: number) => {
    setNetIncome(val);
    // Suggest 60% salary as a reasonable starting point
    const suggestedSalary = Math.round(val * 0.60 / 1000) * 1000;
    setSalary(Math.min(suggestedSalary, val));
  };

  // 2026 Calculations
  const calc = useMemo(() => {
    const status = filingStatus as "Single" | "MFJ" | "HoH";
    const standardDeduction = STANDARD_DEDUCTIONS_2026[status];
    
    // --- 1. SOLE PROPRIETORSHIP / SINGLE-MEMBER LLC ---
    const spNetIncome = netIncome;
    const spSeEarnings = spNetIncome * 0.9235;
    
    // 2026 FICA rules
    const SS_WAGE_BASE_2026 = 184500;
    const spSSTax = 0.124 * Math.min(spSeEarnings, SS_WAGE_BASE_2026);
    const spMedicareTax = 0.029 * spSeEarnings;
    
    // Additional Medicare tax (0.9% above threshold)
    const addMedicareLimit = status === "MFJ" ? 250000 : 200000;
    const spAddMedicareTax = 0.009 * Math.max(0, spSeEarnings - addMedicareLimit);
    const spTotalSeTax = spSSTax + spMedicareTax + spAddMedicareTax;
    
    // Half of self-employment tax deduction (excluding add. Medicare)
    const spSeDeduction = 0.5 * (spSSTax + spMedicareTax);
    
    // Adjusted Gross Income (AGI)
    const spAgi = spNetIncome + otherHouseholdIncome - spSeDeduction;
    const spTaxableIncomeBeforeQBI = Math.max(0, spAgi - standardDeduction);
    
    // QBI Calculation (Sole Prop)
    // QBI = Net business income minus SE deduction
    const spQbi = Math.max(0, spNetIncome - spSeDeduction);
    let spQbiDeduction = 0.20 * spQbi;
    
    // W-2 wage limitations for QBI
    const qbiLimits = QBI_PHASE_IN_2026[status];
    const spW2WagesLimit = hasOtherEmployees ? otherW2Wages : 0;
    
    if (spTaxableIncomeBeforeQBI > qbiLimits.start) {
      const fullQbiDeduction = 0.20 * spQbi;
      const wageLimit = 0.50 * spW2WagesLimit; // 50% of W-2 wages (no property component for simplicity)
      
      if (spTaxableIncomeBeforeQBI >= qbiLimits.end) {
        // Fully phased out to W-2 limit
        spQbiDeduction = Math.min(fullQbiDeduction, wageLimit);
      } else {
        // In phase-in zone
        const excess = spTaxableIncomeBeforeQBI - qbiLimits.start;
        const fraction = excess / qbiLimits.range;
        const diff = Math.max(0, fullQbiDeduction - wageLimit);
        spQbiDeduction = fullQbiDeduction - (diff * fraction);
      }
    }
    // Limited to 20% of taxable income before QBI
    spQbiDeduction = Math.min(spQbiDeduction, 0.20 * spTaxableIncomeBeforeQBI);
    // Minimum QBI deduction of $400 if active and has positive QBI (2026 OBBBA rule)
    if (spQbi > 1000 && spQbiDeduction < 400) {
      spQbiDeduction = 400;
    }
    
    const spTaxableIncome = Math.max(0, spTaxableIncomeBeforeQBI - spQbiDeduction);
    const spFederalIncomeTax = calculateFederalTax(spTaxableIncome, status);
    
    // State Income Tax estimation
    const spStateTax = (stateTaxRate / 100) * spTaxableIncomeBeforeQBI;
    const spTotalCost = spTotalSeTax + spFederalIncomeTax + spStateTax;
    const spTakeHome = spNetIncome - spTotalCost;

    // --- 2. S CORPORATION ELECTION ---
    // Salary capped at net business income
    const scSalary = Math.min(salary, netIncome);
    
    // Employer Payroll Taxes
    const scEmployerSS = 0.062 * Math.min(scSalary, SS_WAGE_BASE_2026);
    const scEmployerMedicare = 0.0145 * scSalary;
    const scEmployerFica = scEmployerSS + scEmployerMedicare;
    
    // FUTA (0.6% on first $7,000) & SUTA (estimated 2.7% on first $10,000)
    const scFuta = 0.006 * Math.min(scSalary, 7000);
    const scSuta = 0.027 * Math.min(scSalary, 10000);
    const scFutaSuta = scFuta + scSuta;
    
    // S Corp Admin Expenses
    const scAdminExpenses = payrollService + taxPrep + bookkeeping;
    
    // State Entity Level taxes
    let scStateCorpFee = 0;
    const profitBeforeStateCorp = Math.max(0, netIncome - scSalary - scEmployerFica - scFutaSuta - scAdminExpenses);
    
    if (stateName === "CA") {
      // CA Franchise Tax: 1.5% of net profit, minimum $800
      scStateCorpFee = Math.max(800, 0.015 * profitBeforeStateCorp);
    } else if (stateName === "IL") {
      // IL Replacement Tax: 1.5%
      scStateCorpFee = 0.015 * profitBeforeStateCorp;
    } else if (stateName === "NY") {
      // NY Receipts Tax estimate based on net income bracket
      if (netIncome < 100000) scStateCorpFee = 25;
      else if (netIncome < 250000) scStateCorpFee = 75;
      else if (netIncome < 500000) scStateCorpFee = 175;
      else scStateCorpFee = 325;
    } else if (stateName === "TX" || stateName === "FL") {
      scStateCorpFee = 0;
    }
    
    // K-1 Net Pass-through profit
    const scK1Profit = Math.max(0, netIncome - scSalary - scEmployerFica - scFutaSuta - scAdminExpenses - scStateCorpFee);
    
    // Employee Payroll Taxes
    const scEmployeeSS = 0.062 * Math.min(scSalary, SS_WAGE_BASE_2026);
    const scEmployeeMedicare = 0.0145 * scSalary;
    
    // Employee Additional Medicare
    const employeeTotalWages = scSalary + otherHouseholdIncome;
    const scEmployeeAddMedicare = 0.009 * Math.max(0, employeeTotalWages - addMedicareLimit);
    const scEmployeeFica = scEmployeeSS + scEmployeeMedicare + scEmployeeAddMedicare;
    const scTotalFicaPaid = scEmployeeFica + scEmployerFica;

    // S Corp Personal AGI = W-2 salary + K-1 profit + other household income
    const scAgi = scSalary + scK1Profit + otherHouseholdIncome;
    const scTaxableIncomeBeforeQBI = Math.max(0, scAgi - standardDeduction);
    
    // S Corp QBI Deduction
    // QBI = K-1 profit (salary is excluded)
    const scQbi = scK1Profit;
    let scQbiDeduction = 0.20 * scQbi;
    
    // W-2 wage limits apply. W-2 salary paid to owner counts as wages!
    const scTotalW2PaidByCorp = scSalary + (hasOtherEmployees ? otherW2Wages : 0);
    
    if (scTaxableIncomeBeforeQBI > qbiLimits.start) {
      const fullQbiDeduction = 0.20 * scQbi;
      const wageLimit = 0.50 * scTotalW2PaidByCorp;
      
      if (scTaxableIncomeBeforeQBI >= qbiLimits.end) {
        scQbiDeduction = Math.min(fullQbiDeduction, wageLimit);
      } else {
        const excess = scTaxableIncomeBeforeQBI - qbiLimits.start;
        const fraction = excess / qbiLimits.range;
        const diff = Math.max(0, fullQbiDeduction - wageLimit);
        scQbiDeduction = fullQbiDeduction - (diff * fraction);
      }
    }
    scQbiDeduction = Math.min(scQbiDeduction, 0.20 * scTaxableIncomeBeforeQBI);
    if (scQbi > 1000 && scQbiDeduction < 400) {
      scQbiDeduction = 400;
    }

    const scTaxableIncome = Math.max(0, scTaxableIncomeBeforeQBI - scQbiDeduction);
    const scFederalIncomeTax = calculateFederalTax(scTaxableIncome, status);
    
    // State Income Tax estimation
    const scStateTax = (stateTaxRate / 100) * scTaxableIncomeBeforeQBI;
    
    // Total combined tax + expense cost under S Corp
    const scTotalCost = scEmployeeFica + scEmployerFica + scFutaSuta + scAdminExpenses + scStateCorpFee + scFederalIncomeTax + scStateTax;
    const scTakeHome = netIncome - scTotalCost;

    // --- 3. COMPARISON METRICS ---
    const netSavings = spTotalCost - scTotalCost;
    
    // Break-even is roughly netIncome >= $70,000 (standard recommendation)
    const isBreakEven = netIncome >= 70000;

    // Suggested salary bounds (reasonable compensation)
    // Minimally 30% or $40,000 (whichever is higher), suggested 60%
    const minSalaryLimit = Math.max(40000, netIncome * 0.30);
    const maxSalaryLimit = netIncome * 0.70;
    
    return {
      sp: {
        seTax: spTotalSeTax,
        agi: spAgi,
        qbi: spQbiDeduction,
        taxable: spTaxableIncome,
        fedTax: spFederalIncomeTax,
        stateTax: spStateTax,
        totalCost: spTotalCost,
        takeHome: spTakeHome,
      },
      sc: {
        w2Salary: scSalary,
        fica: scTotalFicaPaid,
        employeeFica: scEmployeeFica,
        employerFica: scEmployerFica,
        futaSuta: scFutaSuta,
        stateCorpFee: scStateCorpFee,
        admin: scAdminExpenses,
        k1: scK1Profit,
        agi: scAgi,
        qbi: scQbiDeduction,
        taxable: scTaxableIncome,
        fedTax: scFederalIncomeTax,
        stateTax: scStateTax,
        totalCost: scTotalCost,
        takeHome: scTakeHome,
      },
      netSavings,
      isBreakEven,
      salaryBounds: {
        min: Math.min(minSalaryLimit, netIncome),
        max: Math.min(maxSalaryLimit, netIncome),
        suggested: Math.min(Math.round(netIncome * 0.60 / 1000) * 1000, netIncome),
      }
    };
  }, [
    netIncome, 
    salary, 
    filingStatus, 
    stateName, 
    stateTaxRate, 
    otherHouseholdIncome, 
    payrollService, 
    taxPrep, 
    bookkeeping, 
    hasOtherEmployees, 
    otherW2Wages
  ]);

  // Copy textual summary to clipboard
  const handleCopySummary = () => {
    const currency = (val: number) => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(val);
    
    const summaryText = `S Corp Tax Savings Summary (2026 Rules)
--------------------------------------------
Net Business Income: ${currency(netIncome)}
Proposed Owner Salary: ${currency(salary)}
Filing Status: ${filingStatus}
State: ${stateName}

SOLE PROPRIETORSHIP / LLC:
- Self-Employment Tax: ${currency(calc.sp.seTax)}
- Federal Income Tax: ${currency(calc.sp.fedTax)}
- Estimated State Tax: ${currency(calc.sp.stateTax)}
- Total Combined Cost: ${currency(calc.sp.totalCost)}
- Take-Home Profit: ${currency(calc.sp.takeHome)}

S CORPORATION:
- Owner W-2 Salary: ${currency(calc.sc.w2Salary)}
- Total Payroll Taxes (FICA): ${currency(calc.sc.fica)}
- State Corp Tax/Franchise Fees: ${currency(calc.sc.stateCorpFee)}
- Administrative Costs: ${currency(calc.sc.admin)}
- Federal Income Tax: ${currency(calc.sc.fedTax)}
- Estimated State Tax: ${currency(calc.sc.stateTax)}
- Total Combined Cost: ${currency(calc.sc.totalCost)}
- Take-Home Profit: ${currency(calc.sc.takeHome)}

RESULT:
- Estimated Annual S Corp Savings: ${calc.netSavings >= 0 ? '+' : ''}${currency(calc.netSavings)}
Calculated instantly via Utilitymania S Corp Tax Calculator.`;

    navigator.clipboard.writeText(summaryText);
    setCopiedSummary(true);
    setTimeout(() => setCopiedSummary(false), 2000);
  };

  // Copy shareable URL link
  const handleCopyShare = () => {
    const baseUrl = window.location.origin + window.location.pathname;
    const shareUrl = `${baseUrl}?income=${netIncome}&salary=${salary}&status=${filingStatus}&state=${stateName}&other_income=${otherHouseholdIncome}`;
    navigator.clipboard.writeText(shareUrl);
    setCopiedShare(true);
    setTimeout(() => setCopiedShare(false), 2000);
  };

  // Print function
  const handlePrint = () => {
    if (typeof window !== "undefined") {
      window.print();
    }
  };

  // Reset inputs
  const handleReset = () => {
    setNetIncome(120000);
    setSalary(60000);
    setFilingStatus("Single");
    setStateName("CA");
    setStateTaxRate(5);
    setOtherHouseholdIncome(0);
    setPayrollService(600);
    setTaxPrep(1000);
    setBookkeeping(400);
    setHasOtherEmployees(false);
    setOtherW2Wages(0);
  };

  // Helper formatting function
  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0
    }).format(val);
  };

  // Salary compliance levels
  const isSalaryLow = salary < calc.salaryBounds.min;
  const isSalaryHigh = salary > calc.salaryBounds.max;

  return (
    <div className="container mx-auto max-w-5xl px-4 py-8 space-y-8">
      {/* Dynamic Savings Card Banner */}
      <div className={`p-8 rounded-3xl border-2 transition-all flex flex-col md:flex-row items-center justify-between gap-6 print:border-slate-300 print:bg-white ${
        calc.netSavings >= 0 
          ? "bg-emerald-50/70 border-emerald-200/80" 
          : "bg-rose-50/70 border-rose-200/80"
      }`}>
        <div className="space-y-2 text-center md:text-left">
          <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
            calc.netSavings >= 0 ? "bg-emerald-100 text-emerald-800" : "bg-rose-100 text-rose-800"
          }`}>
            <TrendingUp className="w-3.5 h-3.5" />
            2026 Estimate
          </span>
          <h2 className="text-2xl md:text-3xl font-black text-slate-800 tracking-tight">
            {calc.netSavings >= 0 
              ? `Estimated Annual Savings: ${formatCurrency(calc.netSavings)}`
              : `S Corp Election Net Loss: ${formatCurrency(Math.abs(calc.netSavings))}`
            }
          </h2>
          <p className="text-slate-500 text-sm max-w-xl leading-relaxed">
            {calc.netSavings >= 0 
              ? "Operating as an S Corp is projected to lower your overall taxes. Savings are primarily driven by shielding your distributions from self-employment taxes."
              : "At your current income and salary allocations, the corporate administrative expenses and state franchise taxes outweigh the self-employment tax savings."
            }
          </p>
        </div>
        <div className="text-center md:text-right shrink-0">
          <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Tax Savings</div>
          <div className={`text-4xl md:text-5xl font-black ${calc.netSavings >= 0 ? "text-emerald-600" : "text-rose-600"}`}>
            {calc.netSavings >= 0 ? "+" : ""}{formatCurrency(calc.netSavings)}
          </div>
          <div className="text-xs text-slate-400 mt-1.5">yearly post-overhead estimate</div>
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-8 items-start">
        {/* LEFT COLUMN: INPUTS (lg:col-span-5) */}
        <div className="lg:col-span-5 bg-white border-2 border-slate-100 rounded-3xl p-6 shadow-sm space-y-6 print:hidden">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <h2 className="text-base font-bold text-slate-800">Calculator Settings</h2>
            <button 
              onClick={handleReset}
              className="text-xs flex items-center gap-1 font-semibold text-slate-400 hover:text-slate-600 transition-colors"
              aria-label="Reset fields"
            >
              <RotateCcw className="w-3 h-3" />
              Reset
            </button>
          </div>

          {/* 1. Net Business Income */}
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <label htmlFor="net-income-input" className="text-xs font-bold text-slate-600 flex items-center gap-1.5">
                Net Business Income
                <div className="group relative">
                  <HelpCircle className="w-3.5 h-3.5 text-slate-300 hover:text-slate-400 cursor-pointer" />
                  <span className="pointer-events-none absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 rounded bg-slate-800 p-2 text-[10px] font-medium text-white shadow-md opacity-0 group-hover:opacity-100 transition-opacity z-10 leading-normal">
                    Your company's net revenue (receipts minus standard business expenses) before paying yourself.
                  </span>
                </div>
              </label>
              <span className="text-sm font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-lg border border-emerald-100">
                {formatCurrency(netIncome)}
              </span>
            </div>
            <input 
              id="net-income-slider"
              type="range"
              min="20000"
              max="500000"
              step="5000"
              value={netIncome}
              onChange={(e) => handleNetIncomeChange(Number(e.target.value))}
              className="w-full accent-emerald-500 cursor-pointer h-1.5 bg-slate-100 rounded-lg appearance-none"
            />
            <div className="relative rounded-xl border border-slate-200">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <DollarSign className="h-4 w-4 text-slate-400" />
              </div>
              <input
                id="net-income-input"
                type="number"
                value={netIncome}
                onChange={(e) => handleNetIncomeChange(Number(e.target.value))}
                className="w-full border-0 focus:ring-0 rounded-xl py-2.5 pl-8 pr-4 text-sm text-slate-800 font-semibold focus:outline-emerald-400"
                placeholder="120000"
              />
            </div>
            {netIncome < 70000 && (
              <p className="text-[11px] text-amber-600 bg-amber-50 border border-amber-100/50 p-2.5 rounded-xl leading-relaxed flex gap-1.5 items-start">
                <AlertTriangle className="w-3.5 h-3.5 shrink-0 mt-0.5 text-amber-500" />
                S Corp overhead fees usually exceed tax savings for net business incomes under $70,000.
              </p>
            )}
          </div>

          {/* 2. Proposed Salary */}
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <label htmlFor="salary-input" className="text-xs font-bold text-slate-600 flex items-center gap-1.5">
                W-2 Owner Salary
                <div className="group relative">
                  <HelpCircle className="w-3.5 h-3.5 text-slate-300 hover:text-slate-400 cursor-pointer" />
                  <span className="pointer-events-none absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 rounded bg-slate-800 p-2 text-[10px] font-medium text-white shadow-md opacity-0 group-hover:opacity-100 transition-opacity z-10 leading-normal">
                    The salary you pay yourself as an employee. Must be 'reasonable compensation' according to IRS.
                  </span>
                </div>
              </label>
              <button 
                onClick={() => setSalary(calc.salaryBounds.suggested)}
                className="text-[11px] font-bold text-emerald-600 hover:text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md hover:bg-emerald-100 border border-emerald-100 transition-colors"
                title="Set to 60% of net income"
              >
                Suggested (60%): {formatCurrency(calc.salaryBounds.suggested)}
              </button>
            </div>
            <input 
              id="salary-slider"
              type="range"
              min="10000"
              max={netIncome}
              step="2000"
              value={salary}
              onChange={(e) => setSalary(Math.min(Number(e.target.value), netIncome))}
              className="w-full accent-emerald-500 cursor-pointer h-1.5 bg-slate-100 rounded-lg appearance-none"
            />
            <div className="relative rounded-xl border border-slate-200">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <DollarSign className="h-4 w-4 text-slate-400" />
              </div>
              <input
                id="salary-input"
                type="number"
                value={salary}
                max={netIncome}
                onChange={(e) => setSalary(Math.min(Number(e.target.value), netIncome))}
                className="w-full border-0 focus:ring-0 rounded-xl py-2.5 pl-8 pr-4 text-sm text-slate-800 font-semibold focus:outline-emerald-400"
                placeholder="60000"
              />
            </div>
            
            {/* Reasonable Compensation Warning Indicators */}
            {isSalaryLow && (
              <p className="text-[11px] text-rose-600 bg-rose-50 border border-rose-100/50 p-2.5 rounded-xl leading-relaxed flex gap-1.5 items-start">
                <AlertTriangle className="w-3.5 h-3.5 shrink-0 mt-0.5 text-rose-500" />
                <span><strong>Salary Low:</strong> Salary is less than 30% of business profits. This increases your IRS audit risk for undercompensating yourself.</span>
              </p>
            )}
            {isSalaryHigh && (
              <p className="text-[11px] text-amber-600 bg-amber-50 border border-amber-100/50 p-2.5 rounded-xl leading-relaxed flex gap-1.5 items-start">
                <Info className="w-3.5 h-3.5 shrink-0 mt-0.5 text-amber-500" />
                <span><strong>Salary High:</strong> Salary is over 70% of business profits. While completely compliant, setting salary this high reduces your potential tax savings.</span>
              </p>
            )}
          </div>

          {/* 3. Filing Status & State */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label htmlFor="filing-status-select" className="text-xs font-bold text-slate-600">Filing Status</label>
              <select
                id="filing-status-select"
                value={filingStatus}
                onChange={(e) => setFilingStatus(e.target.value)}
                className="w-full border border-slate-200 rounded-xl py-2.5 px-3 text-sm text-slate-800 font-semibold focus:outline-none focus:border-emerald-400"
              >
                <option value="Single">Single</option>
                <option value="MFJ">Married Filing Jointly</option>
                <option value="HoH">Head of Household</option>
              </select>
            </div>

            <div className="space-y-2">
              <label htmlFor="state-select" className="text-xs font-bold text-slate-600">State S Corp Rules</label>
              <select
                id="state-select"
                value={stateName}
                onChange={(e) => setStateName(e.target.value)}
                className="w-full border border-slate-200 rounded-xl py-2.5 px-3 text-sm text-slate-800 font-semibold focus:outline-none focus:border-emerald-400"
              >
                <option value="CA">California (1.5%, $800 min)</option>
                <option value="IL">Illinois (1.5% Replacement)</option>
                <option value="NY">New York (Receipts Tax)</option>
                <option value="TX">Texas (No corp income tax)</option>
                <option value="FL">Florida (No corp income tax)</option>
                <option value="Other">Other / No Corp Fee</option>
              </select>
            </div>
          </div>

          {/* Advanced / Collapsible Section */}
          <div className="border-t border-slate-100 pt-4">
            <button
              onClick={() => setShowAdvanced(!showAdvanced)}
              className="w-full flex items-center justify-between text-xs font-bold text-slate-500 hover:text-slate-700 transition-colors"
              aria-expanded={showAdvanced}
            >
              <span>ADVANCED SETTINGS (State Taxes & Admin)</span>
              {showAdvanced ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>

            {showAdvanced && (
              <div className="space-y-4 pt-4 mt-2 border-t border-dashed border-slate-100">
                {/* State Tax Rate */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <label htmlFor="state-tax-rate" className="text-xs font-semibold text-slate-500">Est. State Income Tax Rate (%)</label>
                    <span className="text-xs font-bold text-slate-600">{stateTaxRate}%</span>
                  </div>
                  <input
                    id="state-tax-rate"
                    type="range"
                    min="0"
                    max="12"
                    step="0.5"
                    value={stateTaxRate}
                    onChange={(e) => setStateTaxRate(Number(e.target.value))}
                    className="w-full accent-slate-500 cursor-pointer h-1 bg-slate-100 rounded-lg appearance-none"
                  />
                  <p className="text-[10px] text-slate-400">Personal state tax rate. Helps calculate state-level AGI deduction savings.</p>
                </div>

                {/* Other Household Income */}
                <div className="space-y-2">
                  <label htmlFor="other-household" className="text-xs font-semibold text-slate-500">Other Household Income ($)</label>
                  <input
                    id="other-household"
                    type="number"
                    value={otherHouseholdIncome}
                    onChange={(e) => setOtherHouseholdIncome(Number(e.target.value))}
                    className="w-full border border-slate-200 rounded-xl py-2 px-3 text-sm text-slate-800 font-semibold focus:outline-none focus:border-emerald-400"
                    placeholder="0"
                  />
                  <p className="text-[10px] text-slate-400">Spouse salary or other income. Helps estimate your progressive marginal tax brackets.</p>
                </div>

                {/* S Corp Admin Fees Breakdown */}
                <div className="space-y-3 pt-2">
                  <p className="text-xs font-bold text-slate-600 border-b border-slate-100 pb-1">Annual S Corp Overhead Expenses</p>
                  
                  <div className="grid grid-cols-3 gap-2">
                    <div className="space-y-1">
                      <label htmlFor="payroll-fee" className="text-[10px] font-semibold text-slate-400">Payroll Service</label>
                      <input
                        id="payroll-fee"
                        type="number"
                        value={payrollService}
                        onChange={(e) => setPayrollService(Number(e.target.value))}
                        className="w-full border border-slate-200 rounded-lg p-1.5 text-xs text-slate-800 font-semibold focus:outline-none"
                      />
                    </div>
                    <div className="space-y-1">
                      <label htmlFor="tax-prep-fee" className="text-[10px] font-semibold text-slate-400">Corporate CPA</label>
                      <input
                        id="tax-prep-fee"
                        type="number"
                        value={taxPrep}
                        onChange={(e) => setTaxPrep(Number(e.target.value))}
                        className="w-full border border-slate-200 rounded-lg p-1.5 text-xs text-slate-800 font-semibold focus:outline-none"
                      />
                    </div>
                    <div className="space-y-1">
                      <label htmlFor="bookkeeping-fee" className="text-[10px] font-semibold text-slate-400">Legal/State Fees</label>
                      <input
                        id="bookkeeping-fee"
                        type="number"
                        value={bookkeeping}
                        onChange={(e) => setBookkeeping(Number(e.target.value))}
                        className="w-full border border-slate-200 rounded-lg p-1.5 text-xs text-slate-800 font-semibold focus:outline-none"
                      />
                    </div>
                  </div>
                </div>

                {/* Other W2 Wages paid by business */}
                <div className="space-y-2 pt-2">
                  <div className="flex items-center justify-between">
                    <label htmlFor="has-other-w2" className="text-xs font-semibold text-slate-500">Do you pay wages to other employees?</label>
                    <input 
                      id="has-other-w2"
                      type="checkbox"
                      checked={hasOtherEmployees}
                      onChange={(e) => setHasOtherEmployees(e.target.checked)}
                      className="accent-emerald-500 rounded border-slate-300"
                    />
                  </div>
                  {hasOtherEmployees && (
                    <div className="space-y-1.5 mt-2">
                      <label htmlFor="other-w2-amount" className="text-[10px] font-bold text-slate-400">Total W-2 Wages for Other Employees ($)</label>
                      <input
                        id="other-w2-amount"
                        type="number"
                        value={otherW2Wages}
                        onChange={(e) => setOtherW2Wages(Number(e.target.value))}
                        className="w-full border border-slate-200 rounded-xl py-2 px-3 text-sm text-slate-800 font-semibold focus:outline-none"
                        placeholder="0"
                      />
                      <p className="text-[9px] text-slate-400 leading-normal">Required if your taxable income exceeds $201,750, as it increases your 2026 QBI deduction limit.</p>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* RIGHT COLUMN: RESULTS (lg:col-span-7) */}
        <div className="lg:col-span-7 space-y-6">
          {/* Action Buttons Toolbar */}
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

          {/* Quick Comparison Highlights */}
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm space-y-1">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Sole Proprietorship / LLC</span>
              <p className="text-2xl font-black text-slate-800">{formatCurrency(calc.sp.totalCost)}</p>
              <p className="text-xs text-slate-400 leading-normal">
                Includes {formatCurrency(calc.sp.seTax)} self-employment tax + {formatCurrency(calc.sp.fedTax)} federal income tax.
              </p>
            </div>
            
            <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm space-y-1 border-l-4 border-l-emerald-500">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">S Corporation Election</span>
              <p className="text-2xl font-black text-slate-800">{formatCurrency(calc.sc.totalCost)}</p>
              <p className="text-xs text-slate-400 leading-normal">
                Includes {formatCurrency(calc.sc.fica)} payroll tax + {formatCurrency(calc.sc.stateCorpFee + calc.sc.admin)} overhead + {formatCurrency(calc.sc.fedTax)} income tax.
              </p>
            </div>
          </div>

          {/* Side-by-Side Detailed Breakdown Table */}
          <div className="bg-white border-2 border-slate-100 rounded-3xl overflow-hidden shadow-sm">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
              <h3 className="text-sm font-bold text-slate-800">Side-by-Side Tax Comparison</h3>
              <span className="text-[10px] font-bold uppercase text-slate-400 bg-white border border-slate-150 px-2 py-0.5 rounded-md">
                2026 Rules
              </span>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-slate-500 border-collapse">
                <thead>
                  <tr className="border-b border-slate-150 font-bold text-slate-700 bg-slate-100/50">
                    <th className="p-4">Tax Metric</th>
                    <th className="p-4">Sole Proprietor / LLC</th>
                    <th className="p-4 bg-emerald-50/40 text-slate-800">S Corporation</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  <tr>
                    <td className="p-4 font-semibold text-slate-700">Gross Business Net Income</td>
                    <td className="p-4">{formatCurrency(netIncome)}</td>
                    <td className="p-4 bg-emerald-50/20 font-medium text-slate-800">{formatCurrency(netIncome)}</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-semibold text-slate-700">W-2 Owner Salary (Paid to You)</td>
                    <td className="p-4 text-slate-400">— ($0)</td>
                    <td className="p-4 bg-emerald-50/20 font-bold text-emerald-700">{formatCurrency(calc.sc.w2Salary)}</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-semibold text-slate-700">
                      Self-Employment Tax / W-2 FICA
                      <div className="text-[10px] text-slate-400 font-normal">Social Security & Medicare</div>
                    </td>
                    <td className="p-4 font-medium text-rose-600">{formatCurrency(calc.sp.seTax)}</td>
                    <td className="p-4 bg-emerald-50/20 font-medium text-slate-800">
                      {formatCurrency(calc.sc.fica)}
                      <span className="block text-[10px] text-slate-400 font-normal">
                        ({formatCurrency(calc.sc.employerFica)} employer + {formatCurrency(calc.sc.employeeFica)} employee)
                      </span>
                    </td>
                  </tr>
                  <tr>
                    <td className="p-4 font-semibold text-slate-700">Corporate Administrative Overhead</td>
                    <td className="p-4 text-slate-400">— ($0)</td>
                    <td className="p-4 bg-emerald-50/20 font-medium text-slate-800">
                      {formatCurrency(calc.sc.admin + calc.sc.futaSuta)}
                      <span className="block text-[9px] text-slate-400 font-normal">
                        (Software, CPA + {formatCurrency(calc.sc.futaSuta)} SUTA/FUTA)
                      </span>
                    </td>
                  </tr>
                  <tr>
                    <td className="p-4 font-semibold text-slate-700">State S-Corp Entity Tax / Fees</td>
                    <td className="p-4 text-slate-400">— ($0)</td>
                    <td className="p-4 bg-emerald-50/20 font-medium text-slate-800">{formatCurrency(calc.sc.stateCorpFee)}</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-semibold text-slate-700">
                      Schedule K-1 Profit
                      <div className="text-[10px] text-slate-400 font-normal">Pass-through business distributions</div>
                    </td>
                    <td className="p-4">{formatCurrency(netIncome)}</td>
                    <td className="p-4 bg-emerald-50/20 font-medium text-slate-800">{formatCurrency(calc.sc.k1)}</td>
                  </tr>
                  <tr className="bg-slate-50/50">
                    <td className="p-4 font-bold text-slate-800">Section 199A QBI Deduction</td>
                    <td className="p-4 text-emerald-600 font-bold">{formatCurrency(calc.sp.qbi)}</td>
                    <td className="p-4 bg-emerald-50/30 text-emerald-700 font-bold">{formatCurrency(calc.sc.qbi)}</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-semibold text-slate-700">Taxable Personal Income</td>
                    <td className="p-4">{formatCurrency(calc.sp.taxable)}</td>
                    <td className="p-4 bg-emerald-50/20">{formatCurrency(calc.sc.taxable)}</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-semibold text-slate-700">Federal Personal Income Tax</td>
                    <td className="p-4">{formatCurrency(calc.sp.fedTax)}</td>
                    <td className="p-4 bg-emerald-50/20">{formatCurrency(calc.sc.fedTax)}</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-semibold text-slate-700">Est. State Personal Income Tax</td>
                    <td className="p-4">{formatCurrency(calc.sp.stateTax)}</td>
                    <td className="p-4 bg-emerald-50/20">{formatCurrency(calc.sc.stateTax)}</td>
                  </tr>
                  <tr className="border-t border-slate-200 bg-slate-100 font-black text-slate-900 text-sm">
                    <td className="p-4">Total Combined Tax & Overhead</td>
                    <td className="p-4 text-rose-600">{formatCurrency(calc.sp.totalCost)}</td>
                    <td className="p-4 bg-emerald-100 text-emerald-800">{formatCurrency(calc.sc.totalCost)}</td>
                  </tr>
                  <tr className="bg-slate-900 font-black text-white text-sm">
                    <td className="p-4">Estimated Take-Home Profit</td>
                    <td className="p-4 text-slate-300">{formatCurrency(calc.sp.takeHome)}</td>
                    <td className="p-4 text-emerald-400 bg-slate-950">{formatCurrency(calc.sc.takeHome)}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Interactive Calculation Explanation & Important Notes */}
          <div className="bg-slate-50 border border-slate-100 rounded-3xl p-6 space-y-4">
            <h4 className="text-xs font-bold text-slate-700 uppercase tracking-widest">Calculations Breakdown & Explanation</h4>
            <div className="text-xs text-slate-500 space-y-3 leading-relaxed">
              <p>
                <strong>Self-Employment Tax Savings:</strong> Under the Sole Proprietorship, you pay self-employment tax on 92.35% of the total profit, amounting to <strong>{formatCurrency(calc.sp.seTax)}</strong>. Under the S Corporation election, you only pay payroll FICA taxes on your W-2 wages, totaling <strong>{formatCurrency(calc.sc.fica)}</strong>. This saves you <strong>{formatCurrency(Math.max(0, calc.sp.seTax - calc.sc.fica))}</strong> in Social Security and Medicare taxes.
              </p>
              <p>
                <strong>The QBI Deduction Offset:</strong> Because W-2 wages are deducted from corporate net profit, your S Corp Qualified Business Income (QBI) decreases from <strong>{formatCurrency(calc.sp.agi + calc.sp.seTax/2 - otherHouseholdIncome)}</strong> as a sole proprietor to <strong>{formatCurrency(calc.sc.k1)}</strong>. Consequently, your QBI deduction drops from <strong>{formatCurrency(calc.sp.qbi)}</strong> to <strong>{formatCurrency(calc.sc.qbi)}</strong>, which increases your federal personal income tax liability by <strong>{formatCurrency(Math.max(0, calc.sc.fedTax - calc.sp.fedTax))}</strong>. 
              </p>
              <p>
                <strong>Overhead and Entity Fees:</strong> Maintaining the S Corp requires payroll and CPA services (set to <strong>{formatCurrency(calc.sc.admin)}</strong>) plus {stateName !== "Other" ? `${stateName} state taxes/franchise fees of ${formatCurrency(calc.sc.stateCorpFee)}` : "no state corporate franchise fees"}.
              </p>
              <p className="font-semibold text-slate-700">
                Net Saving Equation: SE Tax Saved ({formatCurrency(Math.max(0, calc.sp.seTax - calc.sc.fica))}) − QBI Loss ({formatCurrency(Math.max(0, calc.sp.qbi - calc.sc.qbi))}) − Admin Costs ({formatCurrency(calc.sc.admin)}) − State Entity Fees ({formatCurrency(calc.sc.stateCorpFee)}) = {calc.netSavings >= 0 ? "Net Saving" : "Net Loss"} of {formatCurrency(calc.netSavings)}.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
