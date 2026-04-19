"use client";

import { usePathname } from 'next/navigation';

export default function TermsOfService() {
  const pathname = usePathname();
  const isFraction = pathname?.includes("fraction");

  return (
    <main className="mx-auto max-w-3xl w-full px-4 py-16 text-left">
      <h1 className="text-3xl font-bold text-[#1a1a2e] mb-8">Terms of Service</h1>
      
      <div className="space-y-6 text-sm leading-relaxed text-slate-600">
        <section className="space-y-2">
          <h2 className="text-lg font-semibold text-[#1a1a2e]">1. Acceptance of Terms</h2>
          <p>
            By accessing or using the {isFraction ? "Fraction to Percent Calculator" : "Capital Gains Clarity tools"}, you agree to be bound by these Terms of Service and all applicable laws and regulations.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-semibold text-[#1a1a2e]">2. Permitted Use</h2>
          <p>
            Our mathematical tools are free for educational, personal, and professional use. You may use the calculations for academic research, financial planning, or individual learning.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-semibold text-[#1a1a2e]">3. Intellectual Property</h2>
          <p>
            The calculator logic, design, and website content are the intellectual property of Utilitymania. Any redistribution or commercial extraction of the underlying logic is prohibited.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-semibold text-[#1a1a2e]">4. Termination</h2>
          <p>
            Utilitymania reserves the right to update, modify, or remove the tools at any time without prior notice.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-semibold text-[#1a1a2e]">5. Disclaimer</h2>
          <p>
            The materials are provided on an 'as is' basis. We make no warranties, expressed or implied, regarding the commercial fitness or absolute precision of any generated results.
          </p>
        </section>
      </div>
    </main>
  );
}
