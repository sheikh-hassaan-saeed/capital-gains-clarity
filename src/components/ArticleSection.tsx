"use client";

import { ChevronDown } from 'lucide-react';
import { useState } from 'react';

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-border last:border-0">
      <button onClick={() => setOpen(!open)} className="flex w-full items-center justify-between py-4 text-left text-sm font-semibold text-foreground transition-colors hover:text-primary">
        {q}
        <ChevronDown size={16} className={`shrink-0 text-muted-foreground transition-transform ${open ? 'rotate-180' : ''}`} aria-hidden="true" />
      </button>
      {open && <p className="pb-4 text-sm leading-relaxed text-muted-foreground">{a}</p>}
    </div>
  );
}

const faqs = [
  { q: 'What qualifies as a long-term capital gain?', a: 'Assets held for more than one year before selling qualify for long-term capital gains rates, which are generally lower than ordinary income tax rates (0%, 15%, or 20% depending on your taxable income and filing status).' },
  { q: 'Do I have to pay NJ state tax on capital gains?', a: 'Yes. New Jersey taxes capital gains as ordinary income. The average effective rate is approximately 6.37%, though your actual rate may vary based on total income.' },
  { q: 'How are short-term capital gains taxed?', a: 'Short-term capital gains (assets held ≤ 1 year) are taxed at your ordinary federal income tax rate, which ranges from 10% to 37% depending on your bracket.' },
  { q: 'Can I offset gains with losses?', a: 'Yes. Capital losses can offset capital gains dollar-for-dollar. If losses exceed gains, you can deduct up to $3,000 ($1,500 if married filing separately) against ordinary income per year, carrying any remainder forward.' },
  { q: 'Do I owe tax if I sold my home at a profit?', a: 'If the home was your primary residence for at least 2 of the last 5 years, you likely won\'t owe any tax on the first $250,000 of profit (or $500,000 if you are married). This is one of the biggest tax breaks available for NJ homeowners.' },
  { q: 'What if I sold my asset at a loss?', a: 'Good news: you can use your losses to \'cancel out\' your gains. If your total losses are more than your gains, you can even use up to $3,000 of that loss to reduce your other taxable income for the year.' },
  { q: 'Is Cryptocurrency taxed the same way?', a: 'Yes. The IRS and NJ treat Bitcoin, Ethereum, and other digital assets as property. If you sell or trade your crypto for a profit, you owe capital gains tax based on how long you held it.' },
  { q: 'How can I lower my tax bill legally?', a: 'The simplest way is to hold your investments for at least one year and one day. This moves you from \'Short-term\' (high tax) to \'Long-term\' (low tax). For many people, this can cut their tax rate in half.' },
];

export default function ArticleSection() {
  return (
    <section id="general" className="mx-auto max-w-3xl space-y-12 px-4 py-16 scroll-mt-20">
      {/* Articles */}
      <article className="space-y-4">
        <h2 className="text-2xl font-bold text-foreground">How is Capital Gains Tax Calculated in 2026?</h2>
        <p className="text-sm leading-relaxed text-muted-foreground">
          Capital gains tax is triggered when you sell a 'capital asset' (like <a href="/blog/crypto-and-stock-capital-gains-tax-2026" className="text-primary hover:underline">stocks, crypto</a>, or <a href="/blog/capital-gains-tax-on-real-estate-guide" className="text-primary hover:underline">real estate</a>) for more than its <strong>adjusted cost basis</strong>. In 2026, the tax rate depends heavily on your 'Holding Period'. Assets held for 365 days or less are 'Short-term' and taxed at ordinary federal income rates (10% to 37%). Assets held for over a year qualify for 'Long-term' rates, which are significantly lower (0%, 15%, or 20%).
        </p>
      </article>

      <article className="space-y-4">
        <h2 className="text-2xl font-bold text-foreground">New Jersey (NJ) Capital Gains Tax Rules</h2>
        <p className="text-sm leading-relaxed text-muted-foreground">
          Unlike the federal government, New Jersey does not offer a discounted rate for long-term investments. In NJ, all capital gains are treated as 'Ordinary Income' and taxed at the state's progressive brackets, ranging from 1.4% to 10.75%. If you are a high-earner in NJ, your combined state and federal long-term rate can exceed 26%. <a href="https://www.nj.gov/treasury/taxation/njit11.shtml" rel="noopener noreferrer" target="_blank" className="text-primary hover:underline font-medium">Source: NJ Division of Taxation</a>. For comparisons, see our guide on <a href="/blog/understanding-capital-gains-taxes-2026" className="text-primary hover:underline">states with no capital gains tax</a>.
        </p>
      </article>

      <article className="space-y-4">
        <h2 className="text-2xl font-bold text-foreground">2026 Federal Long-Term Tax Brackets</h2>
        <p className="text-sm leading-relaxed text-muted-foreground">
          For the 2026 tax year, the 0% long-term rate applies to Single filers earning up to $49,450 and Married couples earning up to $98,900. The 15% rate applies to the majority of taxpayers, while the 20% rate is reserved for top-tier earners. <a href="https://www.irs.gov/taxtopics/tc409" rel="noopener noreferrer" target="_blank" className="text-primary hover:underline font-medium">Source: IRS Topic No. 409</a>
        </p>
      </article>

      {/* FAQ */}
      <div id="faq" className="space-y-4 scroll-mt-20">
        <h2 className="text-2xl font-bold text-foreground">Frequently Asked Questions</h2>
        <div className="rounded-xl border border-border px-4">
          {faqs.map((f, i) => <FAQItem key={i} q={f.q} a={f.a} />)}
        </div>
      </div>

      {/* JSON-LD FAQ Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: faqs.map(f => ({
              '@type': 'Question',
              name: f.q,
              acceptedAnswer: { '@type': 'Answer', text: f.a },
            })),
          }),
        }}
      />
    </section>
  );
}
