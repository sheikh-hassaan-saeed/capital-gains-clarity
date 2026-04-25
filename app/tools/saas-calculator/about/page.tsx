import { constructMetadata } from "@/lib/seo";
import { ArrowLeft, BarChart3, ShieldCheck, Zap } from "lucide-react";
import Link from "next/link";

export const metadata = constructMetadata({
  title: "About Our SaaS Economics Dashboard",
  description: "Learn about the methodology and mission behind our professional SaaS unit economics calculators.",
  path: "/tools/saas-calculator/about",
});

export default function About() {
  const toolBase = "/tools/saas-calculator";

  return (
    <main className="min-h-screen pb-20 pt-16 md:pt-24 text-left">
      <div className="container max-w-4xl px-4 font-sans">
        <Link 
          href={toolBase} 
          className="inline-flex items-center gap-2 text-sm font-bold text-indigo-600 hover:gap-3 transition-all mb-8"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Dashboard
        </Link>
        
        <h1 className="text-4xl md:text-6xl font-black tracking-tight text-slate-900 mb-12">
          About the SaaS <span className="text-indigo-600">Lab.</span>
        </h1>

        <div className="prose prose-slate max-w-none text-slate-600 leading-relaxed font-medium space-y-12">
          <section className="space-y-6">
            <p className="text-xl text-slate-900 font-semibold leading-relaxed">
              UtilityMania’s SaaS Economics Dashboard was engineered to provide founders, VCs, and finance teams with a professional-grade environment for modeling unit economics without the complexity of traditional spreadsheets.
            </p>
            <p>
              In the modern "Growth at any Cost" era, many startups overlook the fundamental math of unit economics. Our tool aims to change that by providing instant, high-fidelity visualizations of LTV, CAC, Churn, and Magic Number metrics. We believe that when founders can see their financial health in real-time, they make better decisions for their employees, their customers, and their investors.
            </p>
          </section>

          <div className="grid md:grid-cols-3 gap-8 my-16">
            <div className="p-8 rounded-[2.5rem] bg-indigo-50 border-2 border-indigo-100">
              <BarChart3 className="w-8 h-8 text-indigo-600 mb-4" />
              <h3 className="text-lg font-bold text-slate-900 mb-2">Real-Time Modeling</h3>
              <p className="text-sm">Instant visual feedback as you adjust CAC or ARPU variables.</p>
            </div>
            <div className="p-8 rounded-[2.5rem] bg-slate-50 border-2 border-slate-100">
              <ShieldCheck className="w-8 h-8 text-slate-600 mb-4" />
              <h3 className="text-lg font-bold text-slate-900 mb-2">VC-Standard Formulas</h3>
              <p className="text-sm">We use the exact math used by leading Silicon Valley venture firms.</p>
            </div>
            <div className="p-8 rounded-[2.5rem] bg-indigo-50 border-2 border-indigo-100">
              <Zap className="w-8 h-8 text-indigo-600 mb-4" />
              <h3 className="text-lg font-bold text-slate-900 mb-2">No-Install Flow</h3>
              <p className="text-sm">A professional financial suite that lives entirely in your browser.</p>
            </div>
          </div>

          <section className="space-y-6">
            <h2 className="text-3xl font-bold text-slate-900 tracking-tight">Our Financial Methodology</h2>
            <p>
              Accuracy in financial modeling is paramount. Our dashboard utilizes the following industry-standard logic:
            </p>
            <ul className="space-y-4">
              <li><strong>LTV Calculation:</strong> We use the standard (ARPU × Gross Margin) / Churn Rate formula to ensure your Lifetime Value reflects realistic profit margins, not just top-line revenue.</li>
              <li><strong>CAC Payback Period:</strong> Our engine calculates the months to recover CAC by dividing total sales and marketing spend by new MRR multiplied by gross margin.</li>
              <li><strong>SaaS Magic Number:</strong> We provide insights into sales efficiency by comparing net new MRR growth against previous quarter S&M spend.</li>
            </ul>
          </section>

          <section className="space-y-6">
            <h2 className="text-3xl font-bold text-slate-900 tracking-tight">Radical Transparency</h2>
            <p>
              Unlike many "free" financial tools, UtilityMania does not sell your data or gate-keep professional formulas. We are 100% independent and funded by our commitment to providing high-quality digital utilities to the global startup ecosystem. Your inputs are processed locally and are never stored on our servers, ensuring your sensitive financial projections remain your intellectual property.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
