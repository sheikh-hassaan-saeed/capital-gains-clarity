"use client";

import Footer from '@/components/Footer';
import Header from '@/components/Header';
import { usePathname } from 'next/navigation';

export default function PrivacyPolicy() {
  const pathname = usePathname();
  const isFraction = pathname?.includes("fraction");

  return (
    <div className="mx-auto max-w-3xl w-full px-4 py-16 text-left">
      <h1 className="text-3xl font-bold text-[#1a1a2e] mb-8">Privacy Policy</h1>
      
      <div className="space-y-6 text-sm leading-relaxed text-slate-600">
        <p>Effective Date: January 1, 2026</p>

        <section className="space-y-2">
          <h2 className="text-lg font-semibold text-[#1a1a2e]">Data Safety for Students and Users</h2>
          <p>
            Your privacy is of the utmost importance. {isFraction ? "Utilitymania does not collect, store, or share the numbers entered into the calculator. All calculations are performed entirely within your browser." : "We collect minimal information necessary to provide you with basic calculator functionalities. Your inputs are processed locally and are not stored on our servers."}
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-semibold text-[#1a1a2e]">Cookies and Tracking</h2>
          <p>
            {isFraction ? "Fraction to Percentage utilizes cookies to enhance user experience and analyze site traffic. Continuing to use the site implies your consent to the usage of essential cookies required for operations." : "Capital Gains Clarity uses cookies to improve navigation and analyze visitor behavior to better serve our users."}
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-semibold text-[#1a1a2e]">Data Protection</h2>
          <p>
            We do not require user logins, email registrations, or any personal information to use our math tools. This ensures a safe and anonymous experience for students, teachers, and professionals alike.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-semibold text-[#1a1a2e]">Google AdSense Disclosure</h2>
          <p>
            We use Google AdSense to display advertisements. Google, as a third-party vendor, uses cookies to serve ads based on your prior visits. You may opt out of interest-based advertising by visiting the <a href="https://myadcenter.google.com/" className="text-primary hover:underline">Google Ads Settings</a>.
          </p>
        </section>
      </div>
    </div>
  );
}
