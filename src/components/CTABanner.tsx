import { ExternalLink } from 'lucide-react';

export default function CTABanner() {
  return (
    <section id="get-a-website" className="bg-accent scroll-mt-20">
      <div className="mx-auto flex max-w-3xl flex-col items-center gap-4 px-4 py-14 text-center">
        <h2 className="text-2xl font-bold text-foreground sm:text-3xl">
          Starting an Investment LLC or Business in NJ?
        </h2>
        <p className="max-w-md text-sm text-muted-foreground">
          A professional website is your best tax-deductible asset for 2026. We build high-converting, SEO-optimized business websites for just $449.
        </p>
        <a
          href="https://www.sheikhhassaan.com/consultation"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
        >
          Get Your Express Website
          <ExternalLink size={15} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
