import AmazonLegalLayout from "../../LegalLayout";
import { constructMetadata } from "@/lib/seo";
import { Flag, FileSearch, Mail, ShieldCheck, AlertCircle } from "lucide-react";

export const metadata = constructMetadata({
  title: "How to Report Fake Amazon Sellers and Reviews (2026 Guide)",
  description: "Take action against fraud. Learn the step-by-step process to report review manipulation and malicious sellers to Amazon's integrity team.",
  path: "/tools/amazon-review-checker/guides/report-fake-sellers",
});

export default function ReportFakeSellers() {
  return (
    <AmazonLegalLayout title="How to Report Fake Sellers to Amazon">
      <div className="prose prose-slate max-w-none text-left">
        <p className="lead text-xl text-slate-600 font-medium leading-relaxed mb-12">
          Spotting a fake is only the first step. In the 2026 consumer ecosystem, the sheer volume of bot-generated feedback means that Amazon's automated systems sometimes need a "human nudge" to prioritize a removal. By reporting these sellers, you help protect the entire shopping community from predatory practices.
        </p>

        <section className="space-y-6 mb-16">
          <div className="flex items-center gap-4 text-sky-600">
            <FileSearch className="w-8 h-8" />
            <h2 className="text-3xl font-bold text-slate-900 m-0">Step 1: Build Your Case with Data</h2>
          </div>
          <p className="text-slate-600 leading-relaxed text-lg">
            Before reporting, use our <strong>amazon review analyzer</strong> to identify the specific pattern of abuse. Look for "Review Velocity Spikes"—sudden influxes of 100+ reviews in a single weekend—or "Sentiment Mismatch" where the review text doesn't match the product.
          </p>
          <div className="p-6 bg-slate-50 border-l-4 border-sky-500 rounded-r-2xl italic text-slate-600">
            "Generic reports are often ignored. Including specific data about 'Review Velocity' or 'Incentivized Disclosures' significantly increases the chance of a manual review by Amazon staff."
          </div>
        </section>

        <section className="space-y-6 mb-16">
          <div className="flex items-center gap-4 text-sky-600">
            <Flag className="w-8 h-8" />
            <h2 className="text-3xl font-bold text-slate-900 m-0">Step 2: Use the In-App Abuse Link</h2>
          </div>
          <p className="text-slate-600 leading-relaxed text-lg">
            On any individual review that looks suspicious, click the "Report Abuse" link found just below the review text. 
          </p>
          <ul className="space-y-4">
            <li className="flex gap-3">
              <ShieldCheck className="w-6 h-6 text-emerald-500 flex-shrink-0" />
              <span className="text-slate-600">Select <strong>"This review is fake or incentivized"</strong> from the dropdown menu.</span>
            </li>
            <li className="flex gap-3">
              <ShieldCheck className="w-6 h-6 text-emerald-500 flex-shrink-0" />
              <span className="text-slate-600">Briefly explain that the velocity of feedback is unnatural based on the product's launch date.</span>
            </li>
          </ul>
        </section>

        <section className="space-y-6 mb-16">
          <div className="flex items-center gap-4 text-sky-600">
            <Mail className="w-8 h-8" />
            <h2 className="text-3xl font-bold text-slate-900 m-0">Step 3: Escalating to Community Integrity</h2>
          </div>
          <p className="text-slate-600 leading-relaxed text-lg">
            For serious "Review Hijacking" cases—where a seller has taken over an old listing—you should email Amazon's community integrity team directly at <code>community-help@amazon.com</code>.
          </p>
          <div className="bg-sky-50 p-8 rounded-[2.5rem] border border-sky-100">
            <h4 className="text-sky-900 font-bold mb-4 flex items-center gap-2">
              <AlertCircle className="w-5 h-5" /> Recommended Email Format:
            </h4>
            <div className="text-sm font-mono text-slate-700 space-y-2">
              <p><strong>Subject:</strong> Urgent: Review Hijacking Detected - ASIN [INSERT ASIN]</p>
              <p><strong>Body:</strong> I am reporting listing [URL] for review manipulation. This listing has been merged with a defunct product to inherit 5,000 irrelevant reviews. Our analysis using UtilityMania's Review Checker shows a 90% suspicion rate based on velocity and sentiment mismatch.</p>
            </div>
          </div>
        </section>

        <p className="text-center text-slate-500 italic text-sm mt-12">
          By taking five minutes to report a scam, you help maintain the integrity of the 2026 marketplace for everyone.
        </p>
      </div>
    </AmazonLegalLayout>
  );
}
