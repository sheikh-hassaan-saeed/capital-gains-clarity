import Footer from '@/components/Footer';
import Link from 'next/link';
import { Calculator } from 'lucide-react';

export default function TermsOfService() {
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
        <h1 className="text-3xl font-bold text-foreground mb-8">Terms of Service</h1>
        
        <div className="space-y-6 text-sm leading-relaxed text-muted-foreground">
          <p>Effective Date: January 1, 2026</p>

          <section className="space-y-2">
            <h2 className="text-lg font-semibold text-foreground">Acceptance of Terms</h2>
            <p>
              By accessing and using Capital Gains Clarity, you agree to be bound by these Terms of Service. If you disagree with any part of these terms, you may not use our service.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-semibold text-foreground">User Responsibility</h2>
            <p>
              Capital Gains Clarity is an estimation tool designed for informational purposes only. The user is solely and entirely responsible for their own tax filings, calculations, and compliance with local and federal regulations.
            </p>
            <p>
              You understand and agree that any actions taken based on estimates provided by our software are strictly at your own financial and legal risk.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-semibold text-foreground">Limitations of Liability</h2>
            <p>
              Under no circumstances shall Capital Gains Clarity, its developers, or affiliates be liable for direct, indirect, incidental, special, or consequential damages resulting from the use or inability to use our estimations.
            </p>
          </section>

        </div>
      </main>

      <Footer />
    </div>
  );
}
