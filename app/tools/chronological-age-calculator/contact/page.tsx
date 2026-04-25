import Link from "next/link";
import { ArrowLeft, Mail, MessageSquare } from "lucide-react";
import { constructMetadata } from "@/lib/seo";

export const metadata = constructMetadata({
  title: "Contact Age Calculator Support",
  description: "Get in touch with our engineering team for support or feedback on our chronological age tools.",
  path: "/tools/chronological-age-calculator/contact",
});

export default function Contact() {
  const toolBase = "/tools/chronological-age-calculator";
  
  return (
    <main className="min-h-screen pb-20 pt-16 md:pt-24 text-left">
      <div className="container max-w-4xl px-4">
        <Link 
          href={toolBase} 
          className="inline-flex items-center gap-2 text-sm font-bold text-primary hover:gap-3 transition-all mb-8"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Tool
        </Link>
        
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-black tracking-tight text-foreground mb-4">
            Contact the <span className="text-primary-glow">Lab.</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl leading-relaxed">
            Have specialized questions about our calculation methodology, need support with institutional research data, or found a suspicious result in a leap-year calculation? Our engineering team is dedicated to maintaining the absolute precision of our chronological age utilities.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="glass rounded-[2.5rem] p-10 border-primary/20 bg-primary/5 flex flex-col items-center text-center group transition-all hover:bg-primary/10 space-y-4">
            <div className="w-20 h-20 bg-white rounded-3xl flex items-center justify-center shadow-xl shadow-primary/10">
              <Mail className="h-10 w-10 text-primary animate-float" />
            </div>
            <h2 className="text-2xl font-bold text-slate-900">Engineering Support</h2>
            <p className="text-sm text-slate-500 leading-relaxed">
              Best for technical inquiries regarding our Gregorian logic, API requests for educational institutions, or partnership suggestions for our Aura tool suite.
            </p>
            <a 
              href="mailto:contact@utilitymania.com" 
              className="bg-primary text-white px-10 py-4 rounded-full font-bold text-sm shadow-2xl shadow-primary/30 hover:scale-105 active:scale-95 transition-all"
            >
              Email Engineering
            </a>
          </div>

          <div className="glass rounded-[2.5rem] p-10 border-slate-200 flex flex-col items-center text-center group transition-all hover:border-primary/40 space-y-4">
            <div className="w-20 h-20 bg-white rounded-3xl flex items-center justify-center shadow-xl shadow-slate-100">
              <MessageSquare className="h-10 w-10 text-slate-400" />
            </div>
            <h2 className="text-2xl font-bold text-slate-900">Algorithm Feedback</h2>
            <p className="text-sm text-slate-500 leading-relaxed">
              Reporting a potential "borrowing method" error or suggesting a new feature for gestational age correction? Your data helps us improve accuracy for everyone.
            </p>
            <Link href={toolBase} className="text-primary font-bold hover:underline group-hover:gap-2 flex items-center transition-all">
              Submit via Feedback Loop &rarr;
            </Link>
          </div>
        </div>

        <section className="mt-20">
          <h2 className="text-3xl font-black text-slate-900 mb-8 tracking-tight">Our Support Commitment</h2>
          <p className="text-slate-600 mb-8 leading-relaxed font-medium">
            UtilityMania is built on a foundation of data integrity. We understand that medical and educational assessments rely on our math. While we are an independent project, we prioritize emails from clinical professionals and researchers. We typically respond to technical inquiries within 24-48 business hours. 
          </p>
          <div className="space-y-6">
            <div className="p-8 rounded-[2rem] bg-slate-50 border-2 border-slate-100 italic relative overflow-hidden">
              <div className="absolute top-0 left-0 w-2 h-full bg-primary/20" />
              <p className="text-base text-slate-700 leading-relaxed font-semibold">"Can you add a correction for weeks AND days of prematurity?"</p>
              <p className="text-sm text-primary font-bold mt-4 uppercase tracking-widest">— We are currently working on this high-fidelity update for the 2026 release cycle!</p>
            </div>
            <div className="p-8 rounded-[2rem] bg-slate-50 border-2 border-slate-100 italic relative overflow-hidden">
              <div className="absolute top-0 left-0 w-2 h-full bg-slate-200" />
              <p className="text-base text-slate-700 leading-relaxed font-semibold">"Why do my results differ by 1 day from my manual calculation?"</p>
              <p className="text-sm text-slate-400 font-bold mt-4 uppercase tracking-widest">— This usually occurs when borrowing from a month with 28 vs 31 days. Our tool uses consistent ISO-standard logic to eliminate human error.</p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
