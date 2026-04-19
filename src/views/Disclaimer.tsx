import Footer from '@/components/Footer';
import Link from 'next/link';
import { Calculator } from 'lucide-react';

export default function Disclaimer() {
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
        <h1 className="text-3xl font-bold text-foreground mb-8">Disclaimer</h1>
        
        <div className="space-y-6 text-base leading-relaxed text-muted-foreground p-6 bg-accent rounded-xl border border-border">
          <h2 className="text-xl font-semibold text-foreground">Regulatory & Tax Disclaimer</h2>
          <p className="font-medium text-foreground">
            The results provided by this calculator are estimates for educational purposes only and do not constitute professional tax or legal advice.
          </p>
          <p className="text-sm">
            Tax codes and brackets operate using complex, nuanced legislature that changes frequently. Neither Capital Gains Clarity nor its creators assume any responsibility for actions taken as a result of using this software. Prior to making financial decisions or filing your taxes, ALWAYS consult with a certified public accountant (CPA), registered financial advisor, or qualified tax attorney.
          </p>
        </div>
      </main>

      <Footer />
    </div>
  );
}
