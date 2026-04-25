import { Metadata } from "next";
import Link from "next/link";
import { ChevronLeft, Mail, MessageSquare, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Contact Us – UtilityMania Clinical Hub",
  description: "Get in touch with the UtilityMania team for clinical tool support, feedback, or collaborations.",
  alternates: {
    canonical: "https://www.utilitymania.com/tools/crcl-calculator/contact",
  },
};

export default function ContactUs() {
  return (
    <article className="min-h-screen bg-white pb-20 theme-clinical">
      <div className="bg-slate-50 border-b py-12 md:py-20 mb-12">
        <div className="container mx-auto max-w-3xl px-4 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0056b3]/10 text-[#0056b3] text-xs font-medium uppercase tracking-wider mb-6">
            <Mail className="h-3 w-3" /> Get in Touch
          </div>
          <h1 
            className="text-4xl md:text-5xl font-medium text-[#1a1a1a] tracking-tight"
            style={{ lineHeight: '1.3' }}
          >
            Contact the Hub
          </h1>
        </div>
      </div>

      <div className="container mx-auto max-w-3xl px-4">
        <div className="prose prose-slate prose-lg max-w-none space-y-12 font-medium text-gray-600 leading-relaxed">
          <p className="text-center text-lg leading-relaxed max-w-2xl mx-auto">
            Do you have specific questions about our Cockcroft-Gault implementation, or have you identified a pharmacokinetic nuance we should address? The UtilityMania Clinical Hub relies on feedback from the global healthcare community to maintain the absolute precision of our renal assessment utilities.
          </p>

          <div className="grid md:grid-cols-2 gap-8 my-16">
            <div className="p-10 border-2 rounded-[3rem] bg-white shadow-xl hover:shadow-2xl transition-all border-slate-100 flex flex-col items-center text-center group">
              <div className="bg-[#0056b3]/10 w-20 h-20 rounded-[2rem] flex items-center justify-center mb-8 group-hover:scale-110 transition-transform shadow-inner">
                <Mail className="h-10 w-10 text-[#0056b3]" />
              </div>
              <h3 className="text-gray-900 font-bold text-2xl mb-4 tracking-tight">Clinical Support</h3>
              <p className="text-sm text-gray-500 mb-8 font-medium leading-relaxed">
                For technical inquiries regarding our mathematical engine, obesity-aware logic, or integration requests for medical institutions.
              </p>
              <a href="mailto:sheikhhassaansaeed@gmail.com" className="w-full">
                <Button className="w-full bg-[#0056b3] hover:bg-[#004494] text-white h-14 rounded-2xl font-bold uppercase tracking-widest text-xs shadow-xl hover:shadow-[#0056b3]/20 transition-all">
                  Email Engineering
                </Button>
              </a>
            </div>

            <div className="p-10 border-2 rounded-[3rem] bg-slate-50 shadow-soft hover:shadow-xl transition-all border-slate-200 flex flex-col items-center text-center group">
              <div className="bg-white w-20 h-20 rounded-[2rem] flex items-center justify-center mb-8 group-hover:rotate-12 transition-transform shadow-sm">
                <MessageSquare className="h-10 w-10 text-slate-400" />
              </div>
              <h3 className="text-gray-900 font-bold text-2xl mb-4 tracking-tight">Algorithm Feedback</h3>
              <p className="text-sm text-gray-500 mb-8 font-medium leading-relaxed">
                Found a rounding discrepancy or a specific clinical edge case? Your feedback is essential for maintaining our high-precision standards.
              </p>
              <a href="mailto:sheikhhassaansaeed@gmail.com" className="w-full">
                <Button variant="outline" className="w-full border-slate-300 text-slate-600 h-14 rounded-2xl font-bold uppercase tracking-widest text-xs hover:bg-slate-900 hover:text-white transition-all">
                  Submit Feedback
                </Button>
              </a>
            </div>
          </div>

          <section className="bg-[#0056b3]/5 p-10 rounded-[2.5rem] border-2 border-[#0056b3]/10 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#0056b3]/5 rounded-full -mr-16 -mt-16 blur-3xl" />
            <h2 className="text-2xl text-gray-900 mb-6 font-bold tracking-tight flex items-center gap-3">
              <Globe className="h-6 w-6 text-[#0056b3]" /> Global Support Commitment
            </h2>
            <p className="text-base font-medium leading-relaxed text-gray-600 mb-0">
              As of 2026, UtilityMania handles thousands of clinical calculations daily. While we are an independent digital workshop, we prioritize inquiries from verified medical researchers and educational institutions. We strive to provide professional-grade responses to all clinical validation requests within 24-48 business hours. Please ensure your subject line includes "CrCl Island Support" to ensure your message is routed to our medical data engineering team immediately.
            </p>
          </section>

          <div className="pt-12 border-t text-center">
            <Link href="/tools/crcl-calculator">
              <Button variant="ghost" className="gap-2 text-[#0056b3] font-bold hover:bg-slate-50 h-12 px-6 rounded-xl">
                <ChevronLeft className="h-4 w-4" /> Back to Clinical Calculator
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}

