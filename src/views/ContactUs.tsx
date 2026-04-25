"use client";

import { Mail } from 'lucide-react';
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
    <main className="mx-auto max-w-3xl w-full px-4 py-24 text-center">
      <h1 className="text-4xl font-extrabold text-[#1a1a2e] mb-6 tracking-tight">Get in Touch</h1>
      
      <p className="text-slate-500 mb-12 max-w-2xl mx-auto text-lg leading-relaxed">
        Have questions about our tools, feedback for improvement, or a suggestion for a new calculator? We'd love to hear from you.
      </p>

      <div className="mx-auto max-w-md p-10 rounded-[2.5rem] bg-white border border-slate-100 shadow-xl shadow-slate-200/50 flex flex-col items-center">
        <div 
          className="h-20 w-20 rounded-3xl flex items-center justify-center mb-8 bg-primary/10 text-primary"
        >
          <Mail size={40} />
        </div>
        <h2 className="text-2xl font-bold text-[#1a1a2e] mb-3">Send us a Message</h2>
        <p className="text-sm text-slate-500 mb-10 max-w-[300px] leading-relaxed">
          Click the button below to compose an email. We typically respond within 24–48 hours to all inquiries.
        </p>
        
        <Button 
          onClick={handleEmailClick}
          className="h-16 px-12 rounded-2xl text-white font-bold text-xl shadow-xl shadow-primary/20 hover:scale-[1.02] transition-all duration-300"
        >
          Email us
        </Button>
        
        <p className="mt-8 text-xs text-slate-400 font-medium italic">
          Direct contact: <a href="mailto:sheikhhassaansaeed@gmail.com" className="text-primary hover:underline">email us</a>
        </p>
      </div>
    </main>
  );
}
