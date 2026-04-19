"use client";

import { Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { usePathname } from 'next/navigation';

export default function ContactUs() {
  const pathname = usePathname();
  const isFraction = pathname?.includes("fraction");

  const handleEmailClick = () => {
    const email = "sheikhhassaansaeed@gmail.com";
    const subject = isFraction ? "Query from Fraction Calculator User" : "Query from Tax Calculator User";
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${email}&su=${encodeURIComponent(subject)}`;
    window.open(gmailUrl, '_blank');
  };

  const accentColor = isFraction ? "#6c63ff" : "hsl(var(--primary))";
  const accentLight = isFraction ? "rgba(108, 99, 255, 0.1)" : "hsl(var(--primary) / 0.1)";

  return (
    <main className="mx-auto max-w-3xl w-full px-4 py-16 text-center">
      <h1 className="text-3xl font-bold text-[#1a1a2e] mb-8">Contact Us</h1>
      
      <p className="text-slate-500 mb-12 max-w-2xl mx-auto">
        If you have questions, feedback, or suggestions for new tools, feel free to reach out. We are always actively looking to improve our resources for our users.
      </p>

      <div className="mx-auto max-w-md p-10 rounded-3xl bg-white border border-slate-100 shadow-soft flex flex-col items-center">
        <div 
          className="h-16 w-16 rounded-2xl flex items-center justify-center mb-6"
          style={{ backgroundColor: accentLight, color: accentColor }}
        >
          <Mail size={32} />
        </div>
        <h2 className="text-2xl font-bold text-[#1a1a2e] mb-2">Send us a Message</h2>
        <p className="text-sm text-slate-500 mb-8 max-w-[280px]">
          Click the button below to compose an email in Gmail. We typically respond within 24–48 hours.
        </p>
        
        <Button 
          onClick={handleEmailClick}
          className="h-14 px-10 rounded-xl text-white font-bold text-lg shadow-lg transition-all"
          style={{ backgroundColor: accentColor }}
        >
          Email us
        </Button>
      </div>
    </main>
  );
}
