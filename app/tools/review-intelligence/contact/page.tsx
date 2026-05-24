import ReviewIntelligenceLegalLayout from "../LegalLayout";
import { constructMetadata } from "@/lib/seo";
import Link from "next/link";

export const metadata = constructMetadata({
  title: "Contact — Review Intelligence Analyzer",
  description: "Get in touch with the Utilitymania team for feedback or tool suggestions.",
  path: "/tools/review-intelligence/contact",
});

export default function ContactPage() {
  return (
    <ReviewIntelligenceLegalLayout title="Contact Us">
      <p className="text-lg text-slate-600 leading-relaxed font-medium mb-8">
        Do you have questions about our analysis methodology, or have you discovered a new pattern of coordinated review manipulation? The UtilityMania team relies on community insights to improve detection accuracy. Use the channels below to connect.
      </p>

      <div className="mt-12 grid gap-8 md:grid-cols-2">
        <div className="p-10 rounded-[2.5rem] border-2 border-sky-100 bg-sky-50/30 space-y-4">
          <h3 className="text-slate-900 font-black uppercase tracking-tight text-xl">Technical Support</h3>
          <p className="text-slate-600 font-medium leading-relaxed">
            Experiencing technical difficulties with the analyzer, or have a suggestion for improving the detection logic? Our team handles bug reports and tool performance inquiries.
          </p>
          <Link
            href="mailto:sheikh@sheikhhassaan.com"
            className="inline-flex px-8 py-4 bg-sky-600 !text-white font-bold rounded-2xl hover:bg-sky-700 transition-all shadow-lg shadow-sky-200"
          >
            Email Support
          </Link>
        </div>

        <div className="p-10 rounded-[2.5rem] border-2 border-slate-200 bg-slate-50/50 space-y-4">
          <h3 className="text-slate-900 font-black uppercase tracking-tight text-xl">Pattern Reporting</h3>
          <p className="text-slate-600 font-medium leading-relaxed">
            Found a product listing where the reviews follow a suspiciously identical linguistic structure or timestamp pattern? Report these findings to help us calibrate our detection engine.
          </p>
          <Link
            href="mailto:sheikh@sheikhhassaan.com"
            className="inline-flex px-8 py-4 bg-slate-900 !text-white font-bold rounded-2xl hover:bg-slate-800 transition-all shadow-lg shadow-slate-200"
          >
            Submit Pattern Data
          </Link>
        </div>
      </div>

      <div className="mt-16 p-10 rounded-[3rem] bg-amber-50 border-2 border-amber-100">
        <h2 className="text-2xl font-bold text-amber-900 mb-4 tracking-tight">Important Clarification</h2>
        <p className="text-amber-800/80 font-medium leading-relaxed mb-0">
          UtilityMania is a <strong>strictly independent consumer protection utility</strong>. We do not have access to any e-commerce platform&apos;s internal databases, customer accounts, or seller portals. Our mission is limited to the data-driven analysis of public review patterns for educational purposes.
        </p>
      </div>
    </ReviewIntelligenceLegalLayout>
  );
}
