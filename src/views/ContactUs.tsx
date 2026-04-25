"use client";

import { Mail, MessageSquare, Briefcase, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { usePathname } from 'next/navigation';

export default function ContactUs() {
  const pathname = usePathname();
  const isSaas = pathname?.includes("saas");
  const isFraction = pathname?.includes("fraction");

  const handleEmailClick = () => {
    const email = "sheikhhassaansaeed@gmail.com";
    const subject = isSaas ? "Query from SaaS Calculator" : isFraction ? "Query from Fraction Calculator" : "Query from Utilitymania User";
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${email}&su=${encodeURIComponent(subject)}`;
    window.open(gmailUrl, '_blank');
  };

  return (
    <main className="mx-auto max-w-5xl w-full px-4 py-24 text-center">
      <h1 className="text-5xl font-extrabold text-[#1a1a2e] mb-6 tracking-tight">Contact the Team</h1>
      
      <p className="text-slate-500 mb-20 max-w-2xl mx-auto text-xl leading-relaxed">
        Whether you're a student, professional, or developer, we're here to help you get the most out of our tools.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
        <div className="p-8 rounded-[2rem] bg-white border border-slate-100 shadow-sm text-left">
          <MessageSquare className="w-10 h-10 text-sky-600 mb-4" />
          <h3 className="text-xl font-bold text-slate-900 mb-3">Feature Requests</h3>
          <p className="text-slate-500 text-sm leading-relaxed">
            Have an idea for a new calculator or an improvement to an existing one? We prioritize our roadmap based on community feedback.
          </p>
        </div>
        <div className="p-8 rounded-[2rem] bg-white border border-slate-100 shadow-sm text-left">
          <Briefcase className="w-10 h-10 text-emerald-600 mb-4" />
          <h3 className="text-xl font-bold text-slate-900 mb-3">Partnerships</h3>
          <p className="text-slate-500 text-sm leading-relaxed">
            Interested in integrating our high-precision calculation engines into your own platform? Contact us for API or enterprise inquiries.
          </p>
        </div>
        <div className="p-8 rounded-[2rem] bg-white border border-slate-100 shadow-sm text-left">
          <Zap className="w-10 h-10 text-amber-600 mb-4" />
          <h3 className="text-xl font-bold text-slate-900 mb-3">Technical Support</h3>
          <p className="text-slate-500 text-sm leading-relaxed">
            Found a mathematical edge case or a UI glitch? Our engineering team investigates all bug reports within 48 hours.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-2xl p-12 rounded-[3rem] bg-slate-900 text-white shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-sky-500 rounded-full -mr-32 -mt-32 blur-[100px] opacity-20" />
        <div className="relative z-10">
          <div className="h-24 w-24 rounded-3xl flex items-center justify-center mx-auto mb-8 bg-sky-500/20 text-sky-400">
            <Mail size={48} />
          </div>
          <h2 className="text-3xl font-bold mb-4 !text-white">Send us a Message</h2>
          <p className="text-slate-300 mb-10 max-w-md mx-auto text-lg leading-relaxed">
            Compose an email to our engineering team. We typically respond within 24–48 hours to all verified inquiries.
          </p>
          
          <Button 
            onClick={handleEmailClick}
            className="h-16 px-16 rounded-2xl bg-sky-600 text-white font-bold text-xl shadow-xl shadow-sky-600/20 hover:bg-sky-700 hover:scale-[1.02] transition-all duration-300"
          >
            Email us
          </Button>
          
          <p className="mt-8 text-sm text-slate-500 font-medium italic">
            Direct channel: <a href="mailto:sheikhhassaansaeed@gmail.com" className="text-sky-400 hover:underline">sheikhhassaansaeed@gmail.com</a>
          </p>
        </div>
      </div>

      <div className="mt-20 max-w-3xl mx-auto text-slate-500 text-sm leading-relaxed border-t border-slate-100 pt-10 text-left space-y-6">
        <h2 className="text-xl font-bold text-slate-900">UtilityMania Global Engineering</h2>
        <p>
          Our engineering headquarters are dedicated to maintaining the mathematical integrity of every tool in the UtilityMania ecosystem. We understand that our users rely on these calculators for high-stakes decisions in finance, medicine, and research. Therefore, we treat every support ticket as a priority.
        </p>
        <p>
          Please note: For medical calculators (like CrCl), we provide technical assistance regarding the Cockcroft-Gault implementation but cannot offer medical advice or patient-specific dosing recommendations. Our tools are designed for qualified professionals. For financial tools (like SaaS or Capital Gains), our tools provide estimates based on 2026 tax standards and should be used in conjunction with professional financial advice.
        </p>
        <p>
          Our typical response cycle involves an initial triage within 12 hours, followed by a detailed technical review if a logic error is suspected. We appreciate the community's role in helping us maintain the world's most precise collection of digital utilities.
        </p>
      </div>
    </main>
  );
}
