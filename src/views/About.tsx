import Footer from '@/components/Footer';
import Link from 'next/link';
import { Calculator } from 'lucide-react';

export default function About() {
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
        <h1 className="text-3xl font-bold text-foreground mb-8">About Capital Gains Clarity</h1>
        
        <div className="space-y-6 text-sm leading-relaxed text-muted-foreground">
          <p className="text-base font-medium text-foreground">
            Capital Gains Clarity's mission is to provide transparent, easy-to-use tax estimation tools for investors. We built this platform to demystify state and federal capital gains so you can plan your financial future with confidence.
          </p>
          <p>
            Whether you're selling stocks, cryptocurrencies, or real estate assets, knowing your estimated tax burden accurately allows you to reinvest smarter. Designed with clarity and simplicity in mind, our tools rely on up-to-date IRS and specific state legislative tax brackets.
          </p>
        </div>
      </main>

      <Footer />
    </div>
  );
}
