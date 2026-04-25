import Link from "next/link";
import { ChevronLeft, BookOpen, Clock, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CRCL_BLOG_POSTS } from "@/lib/config";
import { constructMetadata } from "@/lib/seo";

export const metadata = constructMetadata({
  title: "Clinical Guides & Renal Insights",
  description: "Explore high-authority clinical guides on creatinine clearance, obesity dosing, and renal function monitoring.",
  path: "/tools/crcl-calculator/blog",
});

export default function CrClBlogIndex() {
  return (
    <div className="min-h-screen bg-white pb-20 theme-clinical">
      {/* Blog Hero */}
      <div className="bg-slate-50 border-b py-16 md:py-24 mb-16">
        <div className="container mx-auto max-w-4xl px-4 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0056b3]/10 text-[#0056b3] text-xs font-medium uppercase tracking-wider mb-6">
            <BookOpen className="h-3 w-3" /> Clinical Knowledge Base
          </div>
          <h1 
            className="text-4xl md:text-6xl font-bold text-[#1a1a1a] tracking-tight mb-8"
            style={{ lineHeight: '1.2' }}
          >
            CrCl Calculator: <br className="hidden md:block" /> Clinical Hub
          </h1>
          <p className="text-gray-500 text-lg md:text-xl max-w-2xl mx-auto font-medium leading-relaxed mb-12">
            Evidence-based perspectives on renal function, drug dosing nuances, and the latest 2026 clinical standards.
          </p>

          <div className="grid md:grid-cols-2 gap-8 text-left max-w-3xl mx-auto mt-12 p-10 bg-white rounded-[2.5rem] border border-slate-200 shadow-sm">
            <div className="space-y-3">
              <h3 className="font-bold text-gray-900">Precision Methodology</h3>
              <p className="text-sm text-gray-500 leading-relaxed font-medium">
                Our guides are rooted in the Cockcroft-Gault equation and contemporary 2026 renal dosing adjustments for geriatric and obese populations.
              </p>
            </div>
            <div className="space-y-3 border-l border-slate-100 pl-8">
              <h3 className="font-bold text-gray-900">Safety Compliance</h3>
              <p className="text-sm text-gray-500 leading-relaxed font-medium">
                We analyze the pharmacological impact of renal clearance on drug-drug interactions and toxicity management in intensive care settings.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto max-w-4xl px-4">
        <div className="grid grid-cols-1 gap-8">
          {CRCL_BLOG_POSTS.map((post) => (
            <Link key={post.slug} href={post.path} className="group">
              <div className="p-8 border rounded-[2.5rem] bg-white transition-all duration-300 hover:border-[#0056b3] hover:shadow-2xl hover:shadow-blue-50 relative overflow-hidden">
                <div className="relative z-10">
                  <div className="flex flex-wrap items-center gap-4 text-[10px] uppercase tracking-widest text-[#0056b3] font-medium mb-4">
                    <span className="bg-[#0056b3]/10 px-2 py-0.5 rounded">Clinical Guide</span>
                    <span className="flex items-center gap-1 text-gray-400">
                      <Clock className="h-3 w-3" /> 6-8 min read
                    </span>
                  </div>
                  <h2 className="text-2xl md:text-3xl font-medium text-gray-900 group-hover:text-[#0056b3] transition-colors mb-4 leading-tight">
                    {post.title}
                  </h2>
                  <p className="text-gray-500 line-clamp-2 mb-6 font-medium leading-relaxed">
                    Explore the clinical nuances of {post.title.toLowerCase()} and how it impacts modern renal pharmacology and patient safety.
                  </p>
                  <div className="flex items-center gap-2 text-[#0056b3] font-medium text-sm">
                    Read Full Plate <ChevronRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
                {/* Background Accent */}
                <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-slate-50 rounded-full group-hover:bg-blue-50 transition-colors" />
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-20 pt-12 border-t text-center">
          <Link href="/tools/crcl-calculator">
            <Button variant="ghost" className="gap-2 text-[#0056b3] font-medium">
              <ChevronLeft className="h-4 w-4" /> Back to CrCl Calculator
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}

