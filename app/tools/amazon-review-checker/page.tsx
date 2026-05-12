import CheckerClient from "./CheckerClient";
import { constructMetadata } from "@/lib/seo";

export const metadata = constructMetadata({
  title: "Amazon Review Checker: Detect Fake Reviews",
  description: "Free AI-powered amazon review analyzer. Detect fake reviews, check sincerity grades, and see adjusted ratings instantly. A faster Fakespot alternative.",
  path: "/tools/amazon-review-checker",
});

export default function Page() {
  return (
    <main className="bg-slate-100/50 min-h-screen">
      <div className="container mx-auto max-w-4xl px-4 pt-12 text-center mb-10">
        <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4 tracking-tight">
          Amazon Review Checker
        </h1>
        <p className="text-slate-500 text-lg font-medium max-w-2xl mx-auto">
          Detect fake reviews and analyze product sincerity instantly with our AI-powered sentiment engine.
        </p>
      </div>
      
      <CheckerClient />

      <div className="container mx-auto max-w-4xl px-4 py-20 space-y-24">
        {/* Comparison Section */}
        <section className="bg-white rounded-[2.5rem] p-8 md:p-12 shadow-xl border border-slate-100">
          <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">Fakespot vs UtilityMania: What's the Difference?</h2>
          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-6">
              <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                <span className="h-8 w-8 rounded-lg bg-sky-100 text-sky-600 flex items-center justify-center text-sm font-bold">1</span>
                Privacy First
              </h3>
              <p className="text-slate-600 leading-relaxed">
                Unlike Fakespot, we don't require account creation or store your browsing history. Our analysis is performed entirely on the fly and deleted immediately.
              </p>
            </div>
            <div className="space-y-6">
              <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                <span className="h-8 w-8 rounded-lg bg-sky-100 text-sky-600 flex items-center justify-center text-sm font-bold">2</span>
                Real-Time NLP
              </h3>
              <p className="text-slate-600 leading-relaxed">
                We use advanced Natural Language Processing to detect "incentivized" phrasing that traditional bot-detectors might miss. We look for unnatural sincerity and repetitive syntax patterns.
              </p>
            </div>
          </div>
        </section>

        {/* Comparison Table */}
        <section>
          <h2 className="text-2xl font-bold text-slate-900 mb-8 text-center">Feature Comparison</h2>
          <div className="overflow-x-auto">
            <div className="inline-block min-w-full align-middle rounded-2xl border border-slate-200 bg-white shadow-lg overflow-hidden">
              <table className="min-w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200">
                    <th className="p-4 font-bold text-slate-900">Feature</th>
                    <th className="p-4 font-bold text-sky-600 text-center">UtilityMania</th>
                    <th className="p-4 font-bold text-slate-400 text-center">Competitors</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  <tr>
                    <td className="p-4 text-slate-700">Speed</td>
                    <td className="p-4 text-center text-emerald-500 font-bold">~2 Seconds</td>
                    <td className="p-4 text-center text-slate-500 font-medium">5-10 Seconds</td>
                  </tr>
                  <tr>
                    <td className="p-4 text-slate-700">Trackers</td>
                    <td className="p-4 text-center text-emerald-500 font-bold">Zero</td>
                    <td className="p-4 text-center text-red-500 font-medium">Multiple</td>
                  </tr>
                  <tr>
                    <td className="p-4 text-slate-700">AI Scoring</td>
                    <td className="p-4 text-center text-emerald-500 font-bold">NLP-Native</td>
                    <td className="p-4 text-center text-slate-500 font-medium">Keyword Only</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

      </div>
    </main>
  );
}


