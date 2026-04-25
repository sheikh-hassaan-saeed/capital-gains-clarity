import Link from "next/link";
import { ArrowLeft as ArrowIcon } from "lucide-react";
import { constructMetadata } from "@/lib/seo";

export const metadata = constructMetadata({
  title: "Academic Disclaimer - AMA Citation Tool | Utilitymania",
  description: "Important information regarding the automated formatting and academic validation of our citation tool.",
  path: "/tools/ama-citation-generator/disclaimer",
});

export default function DisclaimerPage() {
  return (
    <div className="min-h-screen bg-[#F9FAFB] pb-20 pt-16 font-sans text-left theme-research">
      <main className="container mx-auto max-w-4xl px-4 pt-12 md:pt-20">
        <Link href="/tools/ama-citation-generator" className="inline-flex items-center text-sm font-medium text-[#1E3A8A] hover:underline mb-8">
          <ArrowIcon className="mr-2 h-4 w-4" />
          Back to Generator
        </Link>
        <div className="rounded-[2.5rem] border border-[#1E3A8A]/5 bg-white p-10 shadow-xl shadow-[#1E3A8A]/5 md:p-16">
          <h1 className="text-4xl md:text-5xl font-medium tracking-tight text-[#1E3A8A] mb-8">
            Disclaimer
          </h1>
          <div className="space-y-6 text-[#64748B] text-base leading-relaxed font-medium">
            <section className="space-y-2">
              <h2 className="text-xl font-medium text-[#1E3A8A]">Non-Official Tool</h2>
              <p>
                The AMA Citation Generator is an independent tool and is not affiliated with, endorsed by, or sanctioned by the American Medical Association or the JAMA Network. 
              </p>
            </section>
            <section className="space-y-2">
              <h2 className="text-xl font-medium text-[#1E3A8A]">Professional Verification</h2>
              <p>
                Our tool is designed to assist in the formatting process. However, citation requirements can vary significantly between different journals and publishers. Always consult the specific "Instructions for Authors" provided by your target journal.
              </p>
            </section>
            <section className="space-y-2">
              <h2 className="text-xl font-medium text-[#1E3A8A]">No Responsibility</h2>
              <p>
                Utilitymania Research shall not be held liable for any academic or professional consequences resulting from the use of generated citations, including but not limited to rejection of manuscripts or loss of credit.
              </p>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}
