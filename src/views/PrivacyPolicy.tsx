"use client";

import Footer from '@/components/Footer';
import Header from '@/components/Header';
import { usePathname } from 'next/navigation';

export default function PrivacyPolicy() {
  const pathname = usePathname();
  const isFraction = pathname?.includes("fraction");

  return (
    <div className="mx-auto max-w-3xl w-full px-4 py-16 text-left">
      <h1 className="text-3xl font-bold text-[#1a1a2e] mb-8 tracking-tight">Privacy Policy</h1>
      
      <div className="space-y-8 text-sm leading-relaxed text-slate-600">
        <p className="font-medium text-slate-400">Last Updated: April 25, 2026</p>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-[#1a1a2e]">Data Safety & User Privacy</h2>
          <p>
            Your privacy is of the utmost importance. {isFraction ? "Utilitymania does not collect, store, or share the numbers entered into the calculator. All calculations are performed entirely within your browser." : "We collect minimal information necessary to provide you with basic calculator functionalities. Your inputs are processed locally and are not stored on our servers."}
          </p>
          <p>
            We do not require user logins, email registrations, or any personal information to use our tools. This ensures a safe and anonymous experience for students, teachers, and professionals alike.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-[#1a1a2e]">Cookies and Analytics</h2>
          <p>
            We use cookies to improve navigation and analyze visitor behavior to better serve our users. These cookies help us understand which tools are most useful and identify areas for performance improvement.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-[#1a1a2e]">Google AdSense Disclosure</h2>
          <p>
            We use Google AdSense to display advertisements. Google, as a third-party vendor, uses cookies to serve ads based on your prior visits. You may opt out of interest-based advertising by visiting the <a href="https://myadcenter.google.com/" className="text-primary font-medium hover:underline">Google Ads Settings</a>.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-[#1a1a2e]">Third-Party Links</h2>
          <p>
            Our website may contain links to other websites. Please note that we have no control over how your data is collected, stored, or used by other websites and we advise you to check the privacy policies of any such websites before providing any data to them.
          </p>
        </section>

        <section className="space-y-3 border-t border-slate-100 pt-8">
          <h2 className="text-lg font-bold text-[#1a1a2e]">Contact Us</h2>
          <p>
            If you have any questions about this Privacy Policy, please <a href="mailto:sheikhhassaansaeed@gmail.com" className="text-primary font-bold hover:underline">email us</a>.
          </p>
        </section>
      </div>
    </div>
  );
}
