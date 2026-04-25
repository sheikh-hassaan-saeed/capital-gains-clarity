"use client";

import { usePathname } from 'next/navigation';

export default function TermsOfService() {
  const pathname = usePathname();
  const isFraction = pathname?.includes("fraction");

  return (
    <main className="mx-auto max-w-3xl w-full px-4 py-16 text-left">
      <h1 className="text-3xl font-bold text-[#1a1a2e] mb-8 tracking-tight">Terms of Service</h1>
      
      <div className="space-y-8 text-sm leading-relaxed text-slate-600">
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-[#1a1a2e]">1. Acceptance of Terms</h2>
          <p>
            By accessing or using the {isFraction ? "Fraction to Percent Calculator" : "Utilitymania suite of tools"}, you agree to be bound by these Terms of Service and all applicable laws and regulations.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-[#1a1a2e]">2. Permitted Use</h2>
          <p>
            Our tools are free for educational, personal, and professional use. You may use the calculations for academic research, financial planning, or individual learning. Any automated scraping or systematic data extraction is strictly prohibited.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-[#1a1a2e]">3. Intellectual Property</h2>
          <p>
            The calculator logic, design, brand assets, and website content are the intellectual property of Utilitymania. Any redistribution, commercial extraction, or re-hosting of the underlying logic without written consent is prohibited.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-[#1a1a2e]">4. Disclaimer of Warranties</h2>
          <p>
            The materials and tools provided on this website are provided on an 'as is' basis. Utilitymania makes no warranties, expressed or implied, regarding the commercial fitness or absolute precision of any generated results. Calculations should be verified independently for critical applications.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-[#1a1a2e]">5. Limitation of Liability</h2>
          <p>
            In no event shall Utilitymania or its partners be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on our website.
          </p>
        </section>

        <section className="space-y-3 border-t border-slate-100 pt-8">
          <h2 className="text-lg font-bold text-[#1a1a2e]">6. Contact Us</h2>
          <p>
            If you have any questions regarding these terms, please <a href="mailto:sheikhhassaansaeed@gmail.com" className="text-primary font-bold hover:underline">email us</a>.
          </p>
        </section>
      </div>
    </main>
  );
}
