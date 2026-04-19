import Footer from '@/components/Footer';
import Link from 'next/link';
import { Calculator } from 'lucide-react';

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="border-b border-border bg-card">
        <div className="mx-auto flex max-w-5xl items-center px-4 py-5">
          <Link href="/" className="flex items-center gap-3 hover:opacity-90">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
              <Calculator size={18} className="text-primary-foreground" aria-hidden="true" />
            </div>
            <h1 className="text-lg font-bold text-foreground">Capital Gains Clarity</h1>
          </Link>
        </div>
      </header>

      <main className="flex-1 mx-auto max-w-3xl w-full px-4 py-16">
        <h1 className="text-3xl font-bold text-foreground mb-8">Privacy Policy</h1>
        
        <div className="space-y-6 text-sm leading-relaxed text-muted-foreground">
          <p>Effective Date: January 1, 2026</p>

          <section className="space-y-2">
            <h2 className="text-lg font-semibold text-foreground">Information Collection and Use</h2>
            <p>
              We collect minimal information necessary to provide you with basic calculator functionalities. Data such as the values you input for capital gains estimations are processed entirely on your local machine and are not stored on our servers.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-semibold text-foreground">Cookies and Tracking</h2>
            <p>
              Capital Gains Clarity utilizes cookies to enhance user experience and analyze site traffic. Continuing to use the site implies your consent to the usage of essential cookies required for operations.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-semibold text-foreground">Google AdSense Disclosure</h2>
            <p>
              We use Google AdSense to display advertisements on our website. Google, as a third-party vendor, uses cookies (such as the DoubleClick cookie) to serve ads based on your prior visits to our website or other websites on the Internet.
            </p>
            <p>
              You may opt out of the use of the DoubleClick cookie for interest-based advertising by visiting the <a href="https://myadcenter.google.com/" className="text-primary">Google Ads Settings</a> page.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-semibold text-foreground">Changes to This Privacy Policy</h2>
            <p>
              We may update our Privacy Policy from time to time. This page will always reflect the latest revisions.
            </p>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
