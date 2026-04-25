"use client";

import { usePathname } from 'next/navigation';
import { ShieldCheck, Zap, Globe, Cpu } from "lucide-react";

export default function About() {
  const pathname = usePathname();

  return (
    <main className="mx-auto max-w-4xl w-full px-4 py-16 text-left">
      <h1 className="text-4xl font-bold text-[#1a1a2e] mb-8 tracking-tight">About Utilitymania</h1>
      
      <div className="space-y-10 text-lg leading-relaxed text-slate-600">
        <p className="lead text-xl text-slate-700 font-medium">
          Utilitymania is a high-precision suite of digital tools designed to simplify complex calculations across finance, medicine, and everyday math. We believe that professional-grade utilities should be fast, free, and accessible to everyone without the clutter of traditional "tool hub" websites.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 my-16">
          <div className="p-8 rounded-3xl bg-slate-50 border border-slate-100">
            <Zap className="w-8 h-8 text-sky-600 mb-4" />
            <h3 className="text-xl font-bold text-slate-900 mb-2">Instant Execution</h3>
            <p className="text-sm">Our tools are optimized for 2026 performance standards, ensuring zero-latency results even on complex financial or clinical algorithms.</p>
          </div>
          <div className="p-8 rounded-3xl bg-slate-50 border border-slate-100">
            <ShieldCheck className="w-8 h-8 text-emerald-600 mb-4" />
            <h3 className="text-xl font-bold text-slate-900 mb-2">Data Sovereignty</h3>
            <p className="text-sm">We prioritize user privacy. Utilitymania processes calculations locally whenever possible, ensuring your sensitive data never leaves your device.</p>
          </div>
        </div>
        
        <section className="space-y-6">
          <h2 className="text-2xl font-bold text-[#1a1a2e] flex items-center gap-3">
            <Cpu className="w-6 h-6 text-sky-600" />
            Our Engineering Philosophy
          </h2>
          <p>
            Every tool in the Utilitymania ecosystem is built on a foundation of precision-engineered logic. Whether it's our clinical calculators for medical professionals, which adhere to strict pharmacokinetic formulas like Cockcroft-Gault, or our SaaS unit economics dashboard for founders, we prioritize accuracy over aesthetics—though we strive for both.
          </p>
          <p>
            In an era of AI-generated noise, Utilitymania stands for "Deterministic Excellence." We don't guess; we calculate. Our codebase is audited for mathematical integrity, ensuring that whether you're converting a fraction or estimating capital gains tax, the result is one you can trust for professional use.
          </p>
        </section>

        <section className="space-y-6">
          <h2 className="text-2xl font-bold text-[#1a1a2e] flex items-center gap-3">
            <Globe className="w-6 h-6 text-sky-600" />
            Our Global Mission
          </h2>
          <p>
            Our mission is to provide transparent, easy-to-use tools that empower students, professionals, and investors to make informed decisions with data-driven confidence. We aim to bridge the gap between complex academic formulas and daily practical application.
          </p>
          <p>
            By 2027, we plan to expand our "Tool Island" architecture to include over 50 specialized calculators, each living in its own optimized environment to prevent cross-tool performance degradation. This decoupled approach allows us to maintain a "lightweight" feel regardless of how large the overall ecosystem grows.
          </p>
        </section>

        <section className="p-10 rounded-[2.5rem] bg-slate-900 text-white mt-16 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-sky-500 rounded-full -mr-32 -mt-32 blur-[100px] opacity-20" />
          <h2 className="text-2xl font-bold mb-6 !text-white">Get in Touch</h2>
          <p className="text-slate-300 mb-8 leading-relaxed">
            We are constantly improving our tools. If you have feedback, find a bug, or have suggestions for new features that could help your workflow, our engineering team is ready to listen.
          </p>
          <a 
            href="mailto:sheikhhassaansaeed@gmail.com" 
            className="inline-flex px-10 py-4 bg-sky-600 text-white font-bold rounded-2xl hover:bg-sky-700 transition-all shadow-xl shadow-sky-600/20"
          >
            Email Engineering Team
          </a>
        </section>
      </div>
    </main>
  );
}
