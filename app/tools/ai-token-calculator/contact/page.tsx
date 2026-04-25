import { constructMetadata } from "@/lib/seo";
import LegalLayout from "../LegalLayout";

export const metadata = constructMetadata({
  title: "Contact AI Token Support",
  description: "Get in touch for technical support or to report model pricing discrepancies on our AI cost calculator.",
  path: "/tools/ai-token-calculator/contact",
});
import { Mail, MessageSquare, Globe } from "lucide-react";

export default function Contact() {
  return (
    <LegalLayout title="Contact AI Token Support">
      <p className="text-xl text-slate-700 leading-relaxed mb-8 font-medium">
        Precision is the foundation of the AI Token Calculator. Whether you're an LLM researcher auditing model efficiency, a startup founder forecasting your 2026 inference budget, or a developer debugging tokenizer logic, our support lab is here to assist.
      </p>
      <p className="text-lg text-slate-600 leading-relaxed mb-8">
        We understand that AI pricing is a moving target. If you notice a discrepancy in our Claude 3.7 or GPT-5 price benchmarks, or if you've discovered a new specialized model that deserves a spot in our cost comparison engine, your feedback is invaluable. Our mission is to maintain the most accurate, zero-latency financial utility for the generative AI sector.
      </p>

      <div className="grid sm:grid-cols-2 gap-8 mt-12">
        <div className="p-8 rounded-[2rem] bg-indigo-50 border-2 border-indigo-100 space-y-6">
          <div className="w-14 h-14 rounded-2xl bg-white flex items-center justify-center shadow-md">
            <Mail className="w-7 h-7 text-indigo-600" />
          </div>
          <h3 className="text-2xl font-bold text-slate-900">Technical Support & API Lab</h3>
          <p className="text-slate-600 font-medium leading-relaxed">
            Are you integrating our logic into your own internal dashboards? Reach out for detailed documentation, technical support regarding our word-to-token multipliers, or to report any unexpected tool behavior. We prioritize developers who are building at scale.
          </p>
          <a href="mailto:sheikhhassaansaeed@gmail.com" className="inline-block pt-2">
            <button className="h-12 px-8 rounded-xl bg-indigo-600 text-white font-bold text-sm uppercase tracking-widest hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-600/20 active:scale-[0.98]">
              Email Engineering
            </button>
          </a>
        </div>

        <div className="p-8 rounded-[2rem] bg-slate-50 border-2 border-slate-100 space-y-6">
          <div className="w-14 h-14 rounded-2xl bg-white flex items-center justify-center shadow-md">
            <MessageSquare className="w-7 h-7 text-slate-600" />
          </div>
          <h3 className="text-2xl font-bold text-slate-900">Price Update Reporting</h3>
          <p className="text-slate-600 font-medium leading-relaxed">
            The AI landscape moves fast. If you've discovered a new model rate, a major API price drop, or a specialized tokenizer change that isn't reflected in our current 2026 repository, please let us know. Your contributions help maintain the highest accuracy for the entire community.
          </p>
          <a href="mailto:sheikhhassaansaeed@gmail.com" className="inline-block pt-2">
            <button className="h-12 px-8 rounded-xl bg-slate-900 text-white font-bold text-sm uppercase tracking-widest hover:bg-slate-800 transition-all shadow-xl shadow-slate-900/20 active:scale-[0.98]">
              Send Rate Feedback
            </button>
          </a>
        </div>
      </div>

      <div className="mt-16 p-12 rounded-[3rem] border-2 border-slate-100 bg-white shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/5 rounded-full -mr-16 -mt-16 blur-3xl" />
        <h2 className="text-3xl font-bold text-slate-900 mb-6">General Business & Partnerships</h2>
        <p className="text-slate-600 mb-8 leading-relaxed font-medium text-lg">
          UtilityMania is a global platform dedicated to high-precision software and specialized data tools. For general business inquiries, media kit requests, or enterprise partnership opportunities, please contact our central office. We are always looking for collaboration opportunities with research labs and financial news outlets who value data integrity.
        </p>
        <div className="flex flex-wrap items-center gap-8">
          <div className="flex items-center gap-3 text-indigo-600 font-bold">
            <Globe className="w-6 h-6" />
            <span>www.utilitymania.com</span>
          </div>
          <div className="flex items-center gap-3 text-slate-400 font-medium text-sm">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            Typical Response Time: 12-24 Hours
          </div>
        </div>
      </div>
    </LegalLayout>
  );
}
