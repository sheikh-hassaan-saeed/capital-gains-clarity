import { constructMetadata } from "@/lib/seo";
import { ArrowLeft, Mail, MessageSquare, Globe } from "lucide-react";
import Link from "next/link";

export const metadata = constructMetadata({
  title: "Contact Fraction to Percentage Team",
  description: "Get in touch for support or feedback regarding our math conversion tools.",
  path: "/tools/fraction-to-percentage-calculator/contact",
});

export default function Contact() {
  const toolBase = "/tools/fraction-to-percentage-calculator";

  return (
    <main className="min-h-screen pb-20 pt-16 md:pt-24 text-left font-sans">
      <div className="container max-w-4xl px-4">
        <Link 
          href={toolBase} 
          className="inline-flex items-center gap-2 text-sm font-bold text-emerald-600 hover:gap-3 transition-all mb-8"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Calculator
        </Link>
        
        <h1 className="text-4xl md:text-6xl font-black tracking-tight text-slate-900 mb-8">
          Contact the <span className="text-emerald-600">Team.</span>
        </h1>

        <p className="text-lg text-slate-600 leading-relaxed mb-12 font-medium">
          Have questions about our mathematical logic, found a recurring decimal discrepancy, or want to suggest a new math tool? Our specialized engineering and education team is here to ensure that UtilityMania remains the gold standard for high-precision conversion utilities.
        </p>

        <div className="grid sm:grid-cols-2 gap-8 mt-12">
          <div className="p-10 rounded-[2.5rem] bg-emerald-50 border-2 border-emerald-100 space-y-6">
            <div className="w-14 h-14 rounded-2xl bg-white flex items-center justify-center shadow-md">
              <Mail className="w-7 h-7 text-emerald-600" />
            </div>
            <h3 className="text-2xl font-bold text-slate-900">Education Support</h3>
            <p className="text-slate-600 font-medium leading-relaxed">
              Are you a teacher or student using our tools in the classroom? Reach out for help with integration, feature requests, or to report any issues with our step-by-step logic.
            </p>
            <a href="mailto:sheikhhassaansaeed@gmail.com" className="inline-block pt-2">
              <button className="h-12 px-8 rounded-xl bg-emerald-600 text-white font-bold text-sm uppercase tracking-widest hover:bg-emerald-700 transition-all shadow-xl shadow-emerald-600/20 active:scale-[0.98]">
                Email Education Team
              </button>
            </a>
          </div>

          <div className="p-10 rounded-[2.5rem] bg-slate-50 border-2 border-slate-100 space-y-6">
            <div className="w-14 h-14 rounded-2xl bg-white flex items-center justify-center shadow-md">
              <MessageSquare className="w-7 h-7 text-slate-600" />
            </div>
            <h3 className="text-2xl font-bold text-slate-900">Algorithm Feedback</h3>
            <p className="text-slate-600 font-medium leading-relaxed">
              Discovered a mathematical edge case we missed? Your feedback is essential for maintaining our "Zero-Error" philosophy. We value input from the global math community.
            </p>
            <a href="mailto:sheikhhassaansaeed@gmail.com" className="inline-block pt-2">
              <button className="h-12 px-8 rounded-xl bg-slate-900 text-white font-bold text-sm uppercase tracking-widest hover:bg-slate-800 transition-all shadow-xl shadow-slate-900/20 active:scale-[0.98]">
                Send Feedback
              </button>
            </a>
          </div>
        </div>

        <div className="mt-16 p-12 rounded-[3rem] border-2 border-slate-100 bg-white shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-full -mr-16 -mt-16 blur-3xl" />
          <h2 className="text-3xl font-bold text-slate-900 mb-6">UtilityMania Global</h2>
          <p className="text-slate-600 mb-8 leading-relaxed font-medium text-lg">
            Our mission is to build the world's most trusted repository of high-precision digital utilities. For general business inquiries, media kit requests, or feature suggestions across our broader tool suite, please contact our central office.
          </p>
          <div className="flex flex-wrap items-center gap-8">
            <div className="flex items-center gap-3 text-emerald-600 font-bold">
              <Globe className="w-6 h-6" />
              <span>www.utilitymania.com</span>
            </div>
            <div className="flex items-center gap-3 text-slate-400 font-medium text-sm">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              Global Response Time: 24 Hours
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
