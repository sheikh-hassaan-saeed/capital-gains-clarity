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
          <div className="flex justify-center my-12">
            <div className="p-10 border rounded-[2.5rem] bg-white shadow-xl hover:shadow-2xl transition-all border-slate-100 text-center max-w-sm w-full group">
              <div className="bg-[#0056b3]/10 w-16 h-16 rounded-3xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                <Mail className="h-8 w-8 text-[#0056b3]" />
              </div>
              <h3 className="text-gray-900 font-medium text-xl mb-3">Email Support</h3>
              <p className="text-sm text-gray-500 mb-8 font-medium">Have questions or feedback on the CrCl Island? Reach out to our technical team directly.</p>
              
              <a href="mailto:sheikhhassaansaeed@gmail.com">
                <Button className="w-full bg-[#0056b3] hover:bg-[#004494] text-white h-12 rounded-full font-medium shadow-lg hover:shadow-blue-100 transition-all">
                  Contact Support
                </Button>
              </a>
            </div>
          </div>

          <section className="bg-slate-50 p-8 rounded-2xl border border-slate-100">
            <h2 className="text-xl text-gray-900 mb-4 font-medium flex items-center gap-2">
              <Globe className="h-5 w-5 text-[#0056b3]" /> Response Time
            </h2>
            <p className="text-sm font-medium">
              We strive to respond to all clinical inquiries within 24-48 business hours. Our team is constantly monitoring literature to ensure the CrCl Island remains up-to-date with 2026 standards.
            </p>
          </section>

          <div className="pt-12 border-t text-center">
            <Link href="/tools/crcl-calculator">
              <Button variant="ghost" className="gap-2 text-[#0056b3] font-medium">
                <ChevronLeft className="h-4 w-4" /> Back to Calculator
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}

