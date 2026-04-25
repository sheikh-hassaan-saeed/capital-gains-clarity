import AmazonLegalLayout from "../LegalLayout";
import { constructMetadata } from "@/lib/seo";

export const metadata = constructMetadata({
  title: "Contact Amazon Security Lab",
  description: "Get in touch with the team behind the Amazon Review Checker for feedback or tool suggestions.",
  path: "/tools/amazon-review-checker/contact",
});
import Link from "next/link";

export default function ContactPage() {
  return (
    <AmazonLegalLayout title="Contact Security Team">
      <p className="text-lg text-slate-600 leading-relaxed font-medium mb-8">
        Do you have specific questions about our sincerity analysis methodology, or have you discovered a sophisticated new pattern of bot-generated feedback that our engine missed? The UtilityMania Amazon Security Lab relies on community insights to stay ahead of deceptive marketing tactics. Use the channels below to connect with our researchers and engineering team.
      </p>
      
      <div className="mt-12 grid gap-8 md:grid-cols-2">
        <div className="p-10 rounded-[2.5rem] border-2 border-sky-100 bg-sky-50/30 space-y-4">
          <h3 className="text-slate-900 font-black uppercase tracking-tight text-xl">Technical Support & API Lab</h3>
          <p className="text-slate-600 font-medium leading-relaxed">
            Are you experiencing technical difficulties with our analysis interface, or are you a researcher interested in our heuristic API? Our technical support team handles bug reports, tool performance inquiries, and documentation requests for our consumer protection suite.
          </p>
          <Link 
            href="mailto:sheikhhassaansaeed@gmail.com" 
            className="inline-flex px-8 py-4 bg-sky-600 !text-white font-bold rounded-2xl hover:bg-sky-700 transition-all shadow-lg shadow-sky-200"
          >
            Email Support Team
          </Link>
        </div>
        
        <div className="p-10 rounded-[2.5rem] border-2 border-slate-200 bg-slate-50/50 space-y-4">
          <h3 className="text-slate-900 font-black uppercase tracking-tight text-xl">Bot Pattern Reporting</h3>
          <p className="text-slate-600 font-medium leading-relaxed">
            Have you found a product listing where the reviews follow a suspiciously identical linguistic structure or timestamp pattern? Report these findings to our security lab. Your data helps us calibrate our "Sincerity Grade" engine to better detect the next generation of AI-driven review manipulation.
          </p>
          <Link 
            href="mailto:sheikhhassaansaeed@gmail.com" 
            className="inline-flex px-8 py-4 bg-slate-900 !text-white font-bold rounded-2xl hover:bg-slate-800 transition-all shadow-lg shadow-slate-200"
          >
            Submit Pattern Data
          </Link>
        </div>
      </div>

      <div className="mt-16 p-10 rounded-[3rem] bg-amber-50 border-2 border-amber-100">
        <h2 className="text-2xl font-bold text-amber-900 mb-4 tracking-tight">Important Clarification</h2>
        <p className="text-amber-800/80 font-medium leading-relaxed mb-0">
          UtilityMania is a <strong>strictly independent consumer protection utility</strong>. We do not have access to Amazon's internal databases, customer accounts, or seller portals. Please note that we cannot assist with specific Amazon order issues, shipping delays, refund statuses, or individual seller disputes. For these matters, you must contact Amazon Customer Service directly. Our mission is limited to the data-driven analysis of public review patterns for educational purposes.
        </p>
      </div>
    </AmazonLegalLayout>
  );
}
