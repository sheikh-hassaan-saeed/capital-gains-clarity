"use client";

import { usePathname } from 'next/navigation';
import { ShieldCheck, Zap, Globe, Cpu } from "lucide-react";

export default function About() {
  const pathname = usePathname();

  return (
    <main className="mx-auto max-w-4xl w-full px-4 py-16 text-left">
      <h1 className="text-4xl md:text-6xl font-bold text-[#1a1a2e] mb-12 tracking-tight">
        Trusted <span className="text-sky-600">Deterministic</span> Excellence
      </h1>
      
      <div className="space-y-16 text-lg leading-relaxed text-slate-600">
        <section className="space-y-6">
          <p className="lead text-xl text-slate-700 font-medium">
            Utilitymania is a high-precision suite of digital tools designed to simplify complex calculations across finance, medicine, and everyday math. We believe that professional-grade utilities should be fast, free, and accessible to everyone.
          </p>
          <p>
            In an era of AI-generated noise, Utilitymania stands for "Deterministic Excellence." We don't guess; we calculate. Our codebase is audited for mathematical integrity, ensuring that whether you're converting a fraction or estimating capital gains tax, the result is one you can trust for professional use.
          </p>
        </section>

        {/* Meet the Founder - Entity SEO */}
        <section className="bg-slate-50 p-10 md:p-16 rounded-[3rem] border border-slate-100 flex flex-col md:flex-row gap-12 items-center">
          <div className="w-40 h-40 rounded-full bg-sky-600/10 flex items-center justify-center text-sky-600 text-5xl font-bold shrink-0 shadow-inner">
            SH
          </div>
          <div className="space-y-4 text-center md:text-left">
            <h2 className="text-3xl font-bold text-slate-900">Sheikh Hassaan</h2>
            <p className="text-sky-600 font-bold uppercase tracking-widest text-xs">Founder & Lead Engineer</p>
            <p className="text-base text-slate-500 leading-relaxed">
              Sheikh is a Financial Web Developer specializing in high-precision utility engineering. With a background in asset management systems and regulatory compliance, he founded Utilitymania to bridge the gap between complex legal/mathematical formulas and accessible digital tools.
            </p>
            <div className="flex gap-4 pt-2 justify-center md:justify-start">
              <a href="https://linkedin.com/in/sheikh-hassaan" target="_blank" className="text-sm font-bold text-sky-600 hover:underline">LinkedIn</a>
              <a href="https://github.com/shhassaan" target="_blank" className="text-sm font-bold text-slate-400 hover:underline">GitHub</a>
            </div>
          </div>
        </section>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="p-8 rounded-3xl bg-white border border-slate-100 shadow-sm">
            <Zap className="w-8 h-8 text-sky-600 mb-4" />
            <h3 className="text-xl font-bold text-slate-900 mb-2">Instant Execution</h3>
            <p className="text-sm">Our tools are optimized for 2026 performance standards, ensuring zero-latency results even on complex financial or clinical algorithms.</p>
          </div>
          <div className="p-8 rounded-3xl bg-white border border-slate-100 shadow-sm">
            <ShieldCheck className="w-8 h-8 text-emerald-600 mb-4" />
            <h3 className="text-xl font-bold text-slate-900 mb-2">Editorial Integrity</h3>
            <p className="text-sm">Every calculation is fact-checked against official data sources including IRS Publication 550, CDC Clinical Guidelines, and ISO mathematical standards.</p>
          </div>
        </div>
        
        <section className="space-y-6">
          <h2 className="text-2xl font-bold text-[#1a1a2e] flex items-center gap-3">
            <Cpu className="w-6 h-6 text-sky-600" />
            Our Data Methodology
          </h2>
          <p>
            Deterministic excellence means we prioritize transparency in our data sources. Our tax calculators use 2026 projected brackets based on IRS inflation adjustments, while our medical tools utilize peer-reviewed pharmacokinetic formulas. We don't use LLMs to perform math; we use verified hard-coded algorithms that provide the same result, every time, for every user.
          </p>
        </section>

        <section className="p-10 rounded-[2.5rem] bg-slate-900 text-white shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-sky-500 rounded-full -mr-32 -mt-32 blur-[100px] opacity-20" />
          <h2 className="text-2xl font-bold mb-6 !text-white">Professional Support</h2>
          <p className="text-slate-300 mb-8 leading-relaxed">
            While we strive for 100% accuracy, our tools are intended for educational and preliminary planning purposes. For binding financial or medical decisions, we always recommend consulting with a certified professional.
          </p>
          <a 
            href="mailto:sheikh@sheikhhassaan.com" 
            className="inline-flex px-10 py-4 bg-sky-600 text-white font-bold rounded-2xl hover:bg-sky-700 transition-all shadow-xl shadow-sky-600/20"
          >
            Contact Sheikh Hassaan
          </a>
        </section>
      </div>
    </main>
  );
}
