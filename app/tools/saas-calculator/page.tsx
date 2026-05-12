import SaaSCalculatorView from "@/views/SaaSCalculatorView";
import { constructMetadata } from "@/lib/seo";

export const metadata = constructMetadata({
  title: "SaaS Unit Economics: LTV, CAC & Churn",
  description: "Master your SaaS growth with 2026's most accurate financial utilities. Calculate LTV:CAC ratio, churn impact, and valuation in seconds.",
  path: "/tools/saas-calculator",
});

export default function SaaSCalculatorPage() {
  return (
    <main className="bg-[#0f172a] min-h-screen">
      <div className="container mx-auto max-w-7xl px-4 pt-12 text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4 tracking-tight">
          SaaS <span className="text-emerald-400">Unit Economics</span> Dashboard
        </h1>
        <p className="text-slate-400 text-lg max-w-2xl mx-auto">
          Master your SaaS growth with 2026's most accurate financial utilities. Track CAC, LTV, and Payback periods in real-time.
        </p>
      </div>
      <SaaSCalculatorView />
    </main>
  );
}

