import Link from "next/link";
import { ShieldCheck, Zap, FileText } from "lucide-react";

export default function About() {
  return (
    <main className="mx-auto max-w-4xl w-full px-4 py-16 text-left">
      <h1 className="text-4xl md:text-6xl font-bold text-[#1a1a2e] mb-12 tracking-tight">
        About <span className="text-sky-600">Utilitymania</span>
      </h1>

      <div className="space-y-14 text-lg leading-relaxed text-slate-600">
        <section className="space-y-5">
          <p className="lead text-xl text-slate-700 font-medium">
            Utilitymania builds free calculators for the money questions of American work life: overtime pay, take-home pay, timesheets, PTO, and work hours.
          </p>
          <p>
            Payroll rules are easy to get slightly wrong and expensive to get wrong at scale. Overtime for someone paid two different rates, daily overtime in California, what a bonus really nets after withholding: these are the questions workers, managers, and small business owners search for, and they deserve an answer that shows its work. Every calculator on this site shows the formula with your numbers filled in, so you can check the result yourself.
          </p>
        </section>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-7 rounded-3xl bg-white border border-slate-100 shadow-sm">
            <Zap className="w-7 h-7 text-sky-600 mb-4" />
            <h2 className="text-lg font-bold text-slate-900 mb-2">Private and instant</h2>
            <p className="text-sm">Calculations run in your browser. Your pay, hours, and hourly rate are never sent anywhere, and there is nothing to sign up for.</p>
          </div>
          <div className="p-7 rounded-3xl bg-white border border-slate-100 shadow-sm">
            <ShieldCheck className="w-7 h-7 text-emerald-600 mb-4" />
            <h2 className="text-lg font-bold text-slate-900 mb-2">Built on public rules</h2>
            <p className="text-sm">Overtime follows the Fair Labor Standards Act and U.S. Department of Labor guidance. Tax figures follow IRS inflation adjustments and Social Security Administration limits.</p>
          </div>
          <div className="p-7 rounded-3xl bg-white border border-slate-100 shadow-sm">
            <FileText className="w-7 h-7 text-violet-600 mb-4" />
            <h2 className="text-lg font-bold text-slate-900 mb-2">Honest about limits</h2>
            <p className="text-sm">Results are estimates. Where a calculation simplifies something, such as state tax deductions, the page says so.</p>
          </div>
        </div>

        <section className="space-y-5">
          <h2 className="text-2xl font-bold text-[#1a1a2e]">Where the numbers come from</h2>
          <ul className="list-disc pl-6 space-y-2 text-base">
            <li><strong>Overtime and regular rate:</strong> the Fair Labor Standards Act and U.S. Department of Labor Wage and Hour Division guidance.</li>
            <li><strong>California overtime:</strong> California Labor Code section 510.</li>
            <li><strong>Federal income tax:</strong> the 2026 brackets and standard deductions from IRS Revenue Procedure 2025-32.</li>
            <li><strong>Payroll taxes:</strong> Social Security (6.2% up to the 2026 wage base of $184,500) and Medicare (1.45%, plus 0.9% above $200,000 in wages).</li>
            <li><strong>State income tax:</strong> 2026 state rates and brackets as compiled by the Tax Foundation.</li>
          </ul>
        </section>

        <section className="space-y-5">
          <h2 className="text-2xl font-bold text-[#1a1a2e]">Who builds it</h2>
          <p>
            Utilitymania is built and maintained by Sheikh Hassaan. If you find a mistake or an outdated figure, please tell us. Corrections are checked against the original source and fixed on the page.
          </p>
        </section>

        <section className="p-10 rounded-[2.5rem] bg-slate-900 text-white shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-sky-500 rounded-full -mr-32 -mt-32 blur-[100px] opacity-20" />
          <h2 className="text-2xl font-bold mb-6 !text-white">Not professional advice</h2>
          <p className="text-slate-300 mb-8 leading-relaxed">
            Our tools are for education and preliminary planning. For binding payroll, tax, or legal decisions, confirm the numbers with your employer, your payroll provider, or a qualified professional.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              href="/contact"
              className="inline-flex px-8 py-3.5 bg-sky-600 text-white font-bold rounded-2xl hover:bg-sky-700 transition-all shadow-xl shadow-sky-600/20"
            >
              Contact Us
            </Link>
            <Link
              href="/affiliate-disclosure"
              className="inline-flex px-8 py-3.5 border border-slate-600 text-slate-200 font-semibold rounded-2xl hover:bg-slate-800 transition-all"
            >
              Affiliate Disclosure
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
