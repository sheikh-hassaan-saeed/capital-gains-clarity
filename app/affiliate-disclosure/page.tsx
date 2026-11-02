import Link from "next/link";
import { constructMetadata } from "@/lib/seo";

export const metadata = constructMetadata({
  title: "Affiliate Disclosure",
  description: "How Utilitymania earns money: some links to payroll and time-tracking services are affiliate links. Here is what that means for you.",
  path: "/affiliate-disclosure",
});

export default function AffiliateDisclosurePage() {
  return (
    <main className="mx-auto max-w-3xl w-full px-4 py-16 text-left">
      <h1 className="text-4xl md:text-5xl font-bold text-[#1a1a2e] mb-8 tracking-tight">Affiliate Disclosure</h1>
      <div className="space-y-6 text-slate-600 leading-relaxed">
        <p>
          Utilitymania&apos;s calculators are free to use. We earn a commission if you sign up for a payroll or time-tracking service through our links, at no cost to you.
        </p>
        <h2 className="text-xl font-bold text-slate-900">What this means</h2>
        <ul className="list-disc pl-6 space-y-2">
          <li>Affiliate links are marked as sponsored, and a short disclosure appears next to them.</li>
          <li>The price you pay is the same whether or not you use our link.</li>
          <li>Our calculators and the explanations around them are written to be accurate first. A commission never changes a result or a formula.</li>
          <li>We only point to services that fit the question a page answers, such as payroll software on a payroll page.</li>
        </ul>
        <h2 className="text-xl font-bold text-slate-900">Advertising</h2>
        <p>
          We also show display advertising, which pays us per view or click. Ads are separate from our calculations and recommendations. See our <Link href="/privacy-policy" className="text-primary font-medium hover:underline">Privacy Policy</Link> for how advertising partners handle data.
        </p>
        <h2 className="text-xl font-bold text-slate-900">Not professional advice</h2>
        <p>
          Our results are estimates, not legal, tax, or payroll advice. Read the full <Link href="/disclaimer" className="text-primary font-medium hover:underline">Disclaimer</Link>.
        </p>
        <p className="text-sm text-slate-400">Questions about this disclosure? Use the <Link href="/contact" className="underline hover:text-slate-600">contact page</Link>.</p>
      </div>
    </main>
  );
}
