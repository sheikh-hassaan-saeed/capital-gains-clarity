import { constructMetadata, BASE_URL } from "@/lib/seo";
import { ALL_BLOG_POSTS } from "@/lib/config";
import JsonLd from "@/components/JsonLd";
import BlogArticleLayout from "@/components/BlogArticleLayout";
import BlogToolCTA from "@/components/BlogToolCTA";

const post = ALL_BLOG_POSTS.find((p) => p.slug === "understanding-capital-gains-taxes-2026")!;

export const metadata = constructMetadata({
  title: post.title,
  description: post.description,
  path: post.path,
});

const faqs = [
  {
    q: "What is the 2026 long term capital gains rate?",
    a: "For the 2026 tax year, the federal long-term capital gains tax rates are 0%, 15%, and 20%. The rate applied depends on your filing status and your total taxable income (including ordinary income and capital gains stacked together).",
  },
  {
    q: "Does the standard deduction reduce capital gains tax?",
    a: "The standard deduction does not directly subtract from your capital gains, but it reduces your ordinary taxable income. Since capital gains are 'stacked' on top of ordinary income, a lower ordinary income baseline helps keep more of your capital gains in the lower tax brackets (like 0% or 15%).",
  },
  {
    q: "How long do you have to hold an asset to qualify for long-term capital gains?",
    a: "You must hold the asset for more than one year (at least one year and one day) before selling. If you hold it for exactly one year or less, it is classified as a short-term capital gain and taxed at your regular progressive ordinary income tax rates.",
  },
  {
    q: "How can I avoid capital gains tax on stock sales?",
    a: "Strategies to minimize or avoid capital gains tax on stocks include: (1) holding assets longer than one year for the lower long-term rates, (2) using tax-loss harvesting to offset gains with losses, (3) investing through tax-advantaged accounts like IRAs or 401(k)s, and (4) donating appreciated stock directly to charities.",
  },
  {
    q: "What is the Net Investment Income Tax (NIIT)?",
    a: "The Net Investment Income Tax (NIIT) is an additional 3.8% tax applied to investment income for higher-income taxpayers. It triggers when your Modified Adjusted Gross Income (MAGI) exceeds $200,000 for single filers or $250,000 for married couples filing jointly.",
  },
];

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": post.title,
    "description": post.description,
    "datePublished": post.publishedAt,
    "dateModified": post.publishedAt,
    "author": { "@type": "Person", "name": "Sheikh Hassaan", "url": "https://www.sheikhhassaan.com" },
    "publisher": { "@type": "Organization", "name": "Utilitymania", "url": BASE_URL },
    "mainEntityOfPage": `${BASE_URL}${post.path}`,
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": BASE_URL },
      { "@type": "ListItem", "position": 2, "name": "Guides", "item": `${BASE_URL}/blog` },
      { "@type": "ListItem", "position": 3, "name": post.title, "item": `${BASE_URL}${post.path}` },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map((f) => ({
      "@type": "Question",
      "name": f.q,
      "acceptedAnswer": { "@type": "Answer", "text": f.a },
    })),
  },
];

export default function Page() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <BlogArticleLayout post={post}>
        <p>
          Whether you are selling stock, liquidating cryptocurrency, or offloading a business asset, capital gains taxes represent a significant chunk of your final transaction return. If you have been tracking your investment returns, preparing for the tax impact is just as crucial as executing the trade itself. 
        </p>
        <p>
          For the <strong>2026 tax year</strong>, the IRS has adjusted the income thresholds for capital gains tax brackets to reflect inflation. Understanding how these brackets stack, how holding periods are calculated, and how to utilize tax strategies will help you keep a larger portion of your investments. Let's break down the rules, rates, and minimization strategies for 2026.
        </p>

        <h2>Short-Term vs. Long-Term Capital Gains</h2>
        <p>
          The IRS categorizes your capital gains based on how long you held the asset before selling it. This distinction is the single largest factor in determining your tax rate:
        </p>
        <ul>
          <li>
            <strong>Short-Term Capital Gains:</strong> Assets held for <strong>one year or less</strong>. These gains do not receive any tax benefits. Instead, they are treated as ordinary income and taxed according to your regular progressive federal income tax bracket (ranging from 10% to 37% in 2026).
          </li>
          <li>
            <strong>Long-Term Capital Gains:</strong> Assets held for <strong>more than one year</strong> (at least one year and one day). These gains qualify for preferential tax rates: <strong>0%, 15%, or 20%</strong>. 
          </li>
        </ul>
        <p>
          Because long-term rates are substantially lower than ordinary income tax brackets, planning your exit dates to cross the one-year threshold is a simple, high-impact strategy.
        </p>

        <h2>Federal Long-Term Capital Gains Tax Brackets (2026)</h2>
        <p>
          For 2026, the long-term capital gains tax brackets are based on your filing status and taxable income:
        </p>

        <table>
          <thead>
            <tr>
              <th>Tax Rate</th>
              <th>Single Filers</th>
              <th>Married Filing Jointly (MFJ)</th>
              <th>Head of Household (HoH)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="font-bold text-teal-600">0%</td>
              <td>$0 to $49,450</td>
              <td>$0 to $98,900</td>
              <td>$0 to $66,250</td>
            </tr>
            <tr>
              <td className="font-bold text-teal-600">15%</td>
              <td>$49,451 to $545,500</td>
              <td>$98,901 to $613,700</td>
              <td>$66,251 to $579,350</td>
            </tr>
            <tr>
              <td className="font-bold text-teal-600">20%</td>
              <td>$545,501 or more</td>
              <td>$613,701 or more</td>
              <td>$579,351 or more</td>
            </tr>
          </tbody>
        </table>

        <h2>The 'Stacking' Mechanism Explained</h2>
        <p>
          Many taxpayers mistakenly believe that if their total income is $150,000, all of their capital gains are taxed at 15%. However, capital gains tax is calculated using a stacking method:
        </p>
        <ol>
          <li>Your ordinary income (W-2 salary, freelance earnings, interest) is placed in the tax brackets first.</li>
          <li>Your capital gains are stacked <strong>on top</strong> of that ordinary income.</li>
          <li>The capital gains rate is applied based on where the gains fall in the stacking order relative to the thresholds.</li>
        </ol>
        <div className="bg-slate-50 border border-slate-200 p-6 rounded-2xl my-6">
          <p className="font-bold text-slate-800 mb-2">Example of Stacking:</p>
          <p className="text-slate-600 leading-relaxed text-sm">
            Imagine you are a Single filer in 2026. Your ordinary taxable income (after standard deductions) is $40,000, and you sell stock yielding a long-term capital gain of $20,000. 
            <br /><br />
            First, your $40,000 ordinary income fills the bottom of the stack. Next, your $20,000 capital gain stacks on top. 
            The first $9,450 of your capital gain (bringing total income to the $49,450 threshold) is taxed at <strong>0%</strong>. The remaining $10,550 of the gain sits above the threshold and is taxed at <strong>15%</strong>.
          </p>
        </div>

        <h2>Additional Taxes: Net Investment Income Tax (NIIT)</h2>
        <p>
          If you are a higher-income earner, your capital gains may also trigger the <strong>Net Investment Income Tax (NIIT)</strong>. This is a flat <strong>3.8% surcharge</strong> that applies to the lesser of your net investment income or the amount by which your modified adjusted gross income (MAGI) exceeds the following statutory thresholds:
        </p>
        <ul>
          <li><strong>Single & Head of Household:</strong> $200,000</li>
          <li><strong>Married Filing Jointly:</strong> $250,000</li>
        </ul>
        <p>
          When combined with the maximum 20% long-term capital gains bracket, the federal tax rate on investments for high earners can reach <strong>23.8%</strong> (excluding state and local taxes).
        </p>

        <BlogToolCTA
          toolName="S Corp Tax Savings Calculator"
          toolPath="/tools/s-corp-tax-calculator"
          blurb="If you run a business or offer services, electing S Corporation status can minimize self-employment taxes and optimize how business distributions are categorized. Use our free calculator to model your 2026 savings."
        />

        <h2>Strategies to Minimize Capital Gains Taxes</h2>
        <p>
          High tax rates do not mean you cannot plan around them. Here are five legitimate tax planning strategies to help minimize your capital gains tax bill:
        </p>
        
        <h3>1. Tax-Loss Harvesting</h3>
        <p>
          Tax-loss harvesting involves selling underperforming investments that have lost value to realize a capital loss. You can use these losses to offset your capital gains dollar-for-dollar. If your total losses exceed your capital gains, you can use up to $3,000 of the excess losses to offset your ordinary taxable income, carrying any remaining balance forward to future tax years.
        </p>
        <p>
          <em>Watch out for the Wash-Sale Rule:</em> The IRS disallows a tax write-off for a loss if you purchase the same or a 'substantially identical' asset within 30 days before or after the sale.
        </p>

        <h3>2. Maximize Tax-Advantaged Accounts</h3>
        <p>
          Investing through traditional tax-deferred accounts (like a traditional 401(k) or traditional IRA) or tax-free accounts (like a Roth IRA or HSA) allows your assets to grow without annual capital gains taxes. Contributions to Roth IRAs grow completely tax-free, and qualifying distributions in retirement are exempt from both income and capital gains taxes.
        </p>

        <h3>3. Hold Assets for More Than One Year</h3>
        <p>
          As detailed above, transitioning a gain from short-term to long-term by waiting until day 366 before selling can cut your federal tax rate on the sale by more than half (e.g. dropping from a 32% ordinary marginal bracket down to 15% long-term).
        </p>

        <h3>4. Primary Residence Exclusion (Section 121)</h3>
        <p>
          If you are selling your home, you may qualify for the primary residence gain exclusion. Under IRC Section 121, you can exclude up to <strong>$250,000</strong> of capital gains (single filers) or <strong>$500,000</strong> (married couples filing jointly) from your taxable income if you have owned and lived in the home as your main home for at least two out of the five years preceding the sale.
        </p>

        <h3>5. Donate Appreciated Stock</h3>
        <p>
          If you plan to make charitable contributions, donating appreciated stock held for more than one year directly to a registered charity allows you to claim a charitable deduction for the full fair market value of the stock. Best of all, neither you nor the charity owes any capital gains tax on the appreciation.
        </p>

        <h2>Frequently Asked Questions</h2>
        <div className="space-y-6">
          {faqs.map((f) => (
            <div key={f.q}>
              <h3 className="!mt-0">{f.q}</h3>
              <p>{f.a}</p>
            </div>
          ))}
        </div>

        <h2>Conclusion</h2>
        <p>
          Capital gains taxes are a natural byproduct of successful investing, but they can be managed with careful timing and strategies. For the 2026 tax year, make sure to look at your entire taxable income stack to see which long-term bracket (0%, 15%, or 20%) your sales will fall into, and keep track of your holding periods. 
        </p>
        <p>
          If you are an entrepreneur or freelancer looking for other ways to optimize your tax structure, try our <strong>S Corp Tax Savings Calculator</strong> above to see if electing S Corporation status can reduce your overall self-employment and corporate tax burden.
        </p>
      </BlogArticleLayout>
    </>
  );
}
