import AmazonLegalLayout from "../LegalLayout";
import { constructMetadata } from "@/lib/seo";

export const metadata = constructMetadata({
  title: "Contact Amazon Security Lab | Utilitymania",
  description: "Get in touch with the team behind the Amazon Review Checker for feedback or tool suggestions.",
  path: "/tools/amazon-review-checker/contact",
});
import Link from "next/link";

export default function ContactPage() {
  return (
    <AmazonLegalLayout title="Contact Security Team">
      <p>
        Have questions about our analysis methodology or want to report a new pattern of fake reviews? Use the information below to get in touch with the UtilityMania Security Pro team.
      </p>
      
      <div className="mt-12 grid gap-8 md:grid-cols-2">
        <div className="p-8 rounded-3xl border border-slate-200 bg-slate-50">
          <h3 className="text-slate-900 font-black uppercase tracking-tight mb-2">Technical Support</h3>
          <p className="text-sm text-slate-500 font-medium leading-relaxed mb-6">For issues using the tool, API inquiries, or reporting bugs.</p>
          <Link 
            href="mailto:sheikhhassaansaeed@gmail.com" 
            className="inline-flex px-6 py-3 bg-sky-600 !text-white font-medium rounded-xl hover:bg-sky-700 transition-colors"
          >
            Email Support Team
          </Link>
        </div>
        
        <div className="p-8 rounded-3xl border border-slate-200 bg-slate-50">
          <h3 className="text-slate-900 font-black uppercase tracking-tight mb-2">Pattern Reporting</h3>
          <p className="text-sm text-slate-500 font-medium leading-relaxed mb-6">Found a sophisticated new bot pattern? Share it with our lab.</p>
          <Link 
            href="mailto:sheikhhassaansaeed@gmail.com" 
            className="inline-flex px-6 py-3 bg-slate-900 !text-white font-medium rounded-xl hover:bg-slate-800 transition-colors"
          >
            Report a Pattern
          </Link>
        </div>
      </div>

      <p className="mt-12 text-sm text-slate-400 italic">
        Please note: We are an independent consumer protection utility. We cannot assist with Amazon order issues, returns, or seller disputes.
      </p>
    </AmazonLegalLayout>
  );
}
