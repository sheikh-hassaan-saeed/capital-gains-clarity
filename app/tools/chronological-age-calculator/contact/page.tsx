import Link from "next/link";
import { ArrowLeft, Mail, MessageSquare } from "lucide-react";
import { constructMetadata } from "@/lib/seo";

export const metadata = constructMetadata({
  title: "Contact Age Calculator Support | Utilitymania",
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
            Contact Us
          </h1>
          <p className="text-lg text-muted-foreground">
            Have questions about our calculation methodology or found a bug? We're here to help.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="glass rounded-[2.5rem] p-10 border-primary/20 bg-primary/5 flex flex-col items-center text-center group transition-all hover:bg-primary/10">
            <Mail className="h-12 w-12 text-primary mb-6 animate-float" />
            <h2 className="text-xl font-bold text-slate-900 mb-2">Email Us</h2>
            <p className="text-sm text-slate-500 mb-8">Best for technical inquiries or feature requests.</p>
            <a 
              href="mailto:contact@utilitymania.com" 
              className="bg-primary text-white px-8 py-3 rounded-full font-bold text-sm shadow-xl shadow-primary/20 hover:scale-105 active:scale-95 transition-all"
            >
              contact@utilitymania.com
            </a>
          </div>

          <div className="glass rounded-[2.5rem] p-10 border-slate-200 flex flex-col items-center text-center group transition-all hover:border-primary/40">
            <MessageSquare className="h-12 w-12 text-slate-400 mb-6" />
            <h2 className="text-xl font-bold text-slate-900 mb-2">Algorithm Bug Repo</h2>
            <p className="text-sm text-slate-500 mb-8">Reporting a leap year or borrowing method error?</p>
            <Link href={toolBase} className="text-primary font-bold hover:underline">
              Submit via Feedback Loop &rarr;
            </Link>
          </div>
        </div>

        <section className="mt-20">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">Frequently Asked Contact Questions</h2>
          <div className="space-y-6">
            <div className="p-6 rounded-3xl bg-slate-50 border border-slate-100 italic">
              <p className="text-sm text-slate-700">"Can you add a correction for weeks AND days of prematurity?"</p>
              <p className="text-xs text-primary font-bold mt-2">— We are currently working on this for the next update!</p>
            </div>
            <div className="p-6 rounded-3xl bg-slate-50 border border-slate-100 italic">
              <p className="text-sm text-slate-700">"Why do my results differ by 1 day from my manual calculation?"</p>
              <p className="text-xs text-primary font-bold mt-2">— Check if you are borrowing 30 or 31 days. Our tool uses consistent algorithmic logic.</p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
