"use client";

import { AlertTriangle, ShieldCheck, Scale, Info } from "lucide-react";

export default function Disclaimer() {
  return (
    <main className="mx-auto max-w-4xl w-full px-4 py-16 text-left">
      <div className="flex items-center gap-4 mb-8">
        <div className="h-12 w-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center">
          <Scale size={28} />
        </div>
        <h1 className="text-4xl font-bold text-[#1a1a2e] tracking-tight m-0">Legal Disclaimer</h1>
      </div>
      
      <div className="space-y-10 text-lg leading-relaxed text-slate-600">
        <section className="p-8 rounded-[2rem] bg-amber-50/50 border border-amber-100 flex gap-6">
          <AlertTriangle className="w-8 h-8 text-amber-600 shrink-0 mt-1" />
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-amber-900 m-0">Informational Purposes Only</h2>
            <p className="text-amber-800/80 leading-relaxed">
              The content, calculators, and algorithmic outputs provided on Utilitymania are for general informational and educational purposes only. They do NOT constitute professional mathematical, financial, clinical, legal, or academic advice. 
            </p>
          </div>
        </section>

        <section className="space-y-4">
          <div className="flex items-center gap-3">
            <ShieldCheck className="w-6 h-6 text-emerald-600" />
            <h2 className="text-2xl font-bold text-[#1a1a2e]">Accuracy & Precision Warning</h2>
          </div>
          <p>
            While our engineering team strives to ensure the highest degree of precision in our calculation logic, all results are provided "as is" and without warranty of any kind, express or implied. Mathematics is a deterministic field, but software implementation can be subject to rounding errors, architectural limitations, or data entry mistakes by the user.
          </p>
          <p>
            Users should independently verify any critical results—especially those related to taxation (Capital Gains), clinical medicine (CrCl), or long-term financial planning (SaaS Economics)—with a qualified professional such as a Certified Public Accountant, a licensed physician, or a registered financial advisor.
          </p>
        </section>

        <section className="space-y-4">
          <div className="flex items-center gap-3">
            <Info className="w-6 h-6 text-sky-600" />
            <h2 className="text-2xl font-bold text-[#1a1a2e]">No Professional-Client Relationship</h2>
          </div>
          <p>
            The use of these tools does not establish any professional relationship (including but not limited to client-advisor, patient-clinician, or student-mentor relationships) between you and the developers of Utilitymania. Any reliance you place on information obtained through this website is strictly at your own risk. Utilitymania will not be liable for any losses or damages in connection with the use of our website.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-[#1a1a2e]">AdSense & Third-Party Content</h2>
          <p>
            Utilitymania may display advertisements via Google AdSense or other third-party networks. We do not exercise control over the specific content of these advertisements, and their presence on our site does not constitute an endorsement of the products, services, or companies being advertised. We are not responsible for the accuracy or legality of any content hosted on external sites linked through these advertisements.
          </p>
        </section>

        <section className="space-y-4 border-t border-slate-100 pt-10">
          <h2 className="text-2xl font-bold text-[#1a1a2e]">Geographical Limitations</h2>
          <p>
            The financial and legal logic used in tools like the Capital Gains or SaaS calculators may be based on specific regional standards (e.g., US Federal Tax Brackets for 2026). It is the user's responsibility to ensure that the calculation parameters are applicable to their specific jurisdiction or local regulatory requirements.
          </p>
        </section>

        <div className="mt-16 text-sm text-slate-400 italic">
          Last Updated: April 25, 2026. Utilitymania reserves the right to modify this disclaimer at any time without prior notice.
        </div>
      </div>
    </main>
  );
}
