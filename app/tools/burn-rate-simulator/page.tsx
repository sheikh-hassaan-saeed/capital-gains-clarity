import { burnRateSimulator } from "@/lib/content/tools/burn-rate-simulator";
import { buildContentMetadata } from "@/lib/content/seo-service";
import ToolPageLayout from "@/components/tool-page/ToolPageLayout";
import BurnRateClient from "./BurnRateClient";

export const metadata = buildContentMetadata(burnRateSimulator);

export default function BurnRateSimulatorPage() {
  return (
    <ToolPageLayout
      tool={burnRateSimulator}
      extraContent={
        <>
          {/* Use cases */}
          <section className="space-y-5">
            <h2 className="text-2xl font-bold text-slate-900">When to Use This Calculator</h2>
            <div className="space-y-3">
              {[
                { scenario: "Pre-fundraise planning", detail: "Determine how much time you have before needing to raise and what trajectory gets you to the next milestone." },
                { scenario: "Board reporting", detail: "Show investors a clear monthly cash projection with assumptions documented and visible." },
                { scenario: "Headcount decisions", detail: "Model the impact of a new hire (added to expenses) against the expected revenue contribution." },
                { scenario: "Burn reduction scenarios", detail: "Simulate how cutting expenses by 20% extends runway and changes your fundraising timeline." },
              ].map((item) => (
                <div key={item.scenario} className="flex gap-4 bg-white border border-slate-100 rounded-2xl p-5">
                  <div className="w-1.5 shrink-0 rounded-full bg-rose-400 self-stretch" />
                  <div>
                    <p className="font-bold text-slate-800 text-sm mb-1">{item.scenario}</p>
                    <p className="text-slate-500 text-sm leading-relaxed">{item.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </>
      }
    >
      <div className="container mx-auto max-w-5xl px-4 pt-6 pb-2">
        <div className="bg-rose-50 border border-rose-100 rounded-2xl p-5">
          <p className="text-sm text-rose-800 leading-relaxed">
            <strong>Quick Formulas:</strong> Gross Burn = Total Monthly Expenses. Net Burn = Expenses − Revenue. Static Runway = Cash ÷ Net Burn. A 5% monthly revenue growth rate can extend a 10-month runway to 15+ months by reducing net burn over time.
          </p>
        </div>
      </div>

      <BurnRateClient />
    </ToolPageLayout>
  );
}
