import type { Metadata } from "next";
import Link from "next/link";
import LlmsTxtClient from "./LlmsTxtClient";

export const metadata: Metadata = {
  title: "LLMs.txt Generator – Free Online Tool | Utilitymania",
  description: "Generate a free llms.txt file for any website instantly. Enter your URL, we crawl your site and output a ready-to-download llms.txt in seconds. No signup.",
  alternates: {
    canonical: "https://www.utilitymania.com/tools/llms-txt-generator",
  },
  openGraph: {
    title: "LLMs.txt Generator | Utilitymania",
    description: "Crawl your website and generate a ready-to-download llms.txt file in the correct markdown format, instantly and for free.",
    url: "https://www.utilitymania.com/tools/llms-txt-generator",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "LLMs.txt Generator | Utilitymania",
    description: "Crawl your website and generate a ready-to-download llms.txt file in the correct markdown format, instantly and for free.",
  },
};

const faqs = [
  {
    q: "What is an llms.txt file?",
    a: "An llms.txt file is a plain markdown file placed at the root of a website that gives AI models like ChatGPT, Claude, and Perplexity a clean, structured summary of your site's pages, similar to how a sitemap helps search engines. It was proposed by Jeremy Howard of Answer.AI as a simple format AI systems can read instead of parsing full HTML pages.",
  },
  {
    q: "Is llms.txt an official web standard?",
    a: "Not yet. llms.txt is a community-proposed convention rather than a standard ratified by a formal standards body. Adoption is growing among AI tools and crawlers, but there is no guarantee that every AI system currently reads or prioritizes it.",
  },
  {
    q: "Will llms.txt help my SEO?",
    a: "It is not a traditional Google ranking factor, since mainstream search engines do not currently use llms.txt for crawling or ranking decisions. Its value is in helping AI search tools and chatbots understand and reference your content more accurately, which is an increasingly relevant part of overall visibility as AI-generated answers become more common.",
  },
  {
    q: "How is llms.txt different from robots.txt?",
    a: "robots.txt tells search engine crawlers which pages they are allowed or not allowed to crawl. llms.txt does the opposite job: it proactively summarizes your site's structure and content for AI models, giving them a curated overview rather than a list of access rules.",
  },
  {
    q: "Do I need to update my llms.txt file regularly?",
    a: "Yes, whenever you add, remove, or significantly change pages on your site. An outdated llms.txt file that references pages which no longer exist, or omits important new pages, gives AI models a less accurate picture of your site than a current one would.",
  },
];

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": "LLMs.txt Generator",
    "description": "Crawl any website and generate a ready-to-download llms.txt file in the correct markdown format for AI search engines and chatbots.",
    "applicationCategory": "DeveloperApplication",
    "operatingSystem": "All",
    "url": "https://www.utilitymania.com/tools/llms-txt-generator",
    "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.utilitymania.com" },
      { "@type": "ListItem", "position": 2, "name": "Tools", "item": "https://www.utilitymania.com/tools" },
      { "@type": "ListItem", "position": 3, "name": "LLMs.txt Generator", "item": "https://www.utilitymania.com/tools/llms-txt-generator" },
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

export default function LlmsTxtGeneratorPage() {
  return (
    <>
      {jsonLd.map((schema, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      ))}
      <main className="bg-[#f8fafc] min-h-screen">
        <div className="container mx-auto max-w-5xl px-4 pt-12 pb-2 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-600 text-xs font-bold uppercase tracking-widest">
            AI & LLM SEO
          </div>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-slate-900">
            LLMs.txt <span className="text-indigo-600">Generator</span>
          </h1>
          <p className="text-lg text-slate-500 max-w-2xl mx-auto">
            Crawl your website and generate a ready-to-download llms.txt file in the correct markdown format, instantly.
          </p>
        </div>

        <div className="container mx-auto max-w-4xl px-4 pt-8 pb-2">
          <p className="text-slate-600 leading-relaxed text-[15px]">
            AI search engines and chatbots are starting to read websites differently than Google does, and more site owners want a clean, structured summary ready for them to use. This llms.txt generator crawls your homepage and internal pages, then builds a ready-to-download llms.txt file in the correct markdown format automatically. It is built for website owners, SEO professionals, and content teams who want their site to be easy for ChatGPT, Claude, and Perplexity to understand, without writing the file by hand. Enter your URL, and the tool fetches your homepage along with up to twenty internal pages, pulling the title, meta description, and headings from each one to assemble a complete file with your site name, a summary, a full page list, and key metadata. The result displays in a scrollable code block that you can copy or download directly as a .txt file, ready to upload to your site's root directory.
          </p>
        </div>

        <LlmsTxtClient />

        <div className="container mx-auto max-w-4xl px-4 pb-20 space-y-16">
          <section className="space-y-6">
            <h2 className="text-2xl font-bold text-slate-900">What Is an llms.txt File?</h2>
            <div className="bg-white border border-slate-100 rounded-2xl p-6">
              <p className="text-slate-600 text-sm leading-relaxed">
                An llms.txt file works like robots.txt, but for AI models instead of search engine crawlers. Where robots.txt tells crawlers which pages they can or cannot access, llms.txt gives AI systems like ChatGPT, Claude, and Perplexity a clean, structured summary of your site's pages, written in markdown, so they do not have to parse your full HTML to understand what your site is about. The format was proposed by Jeremy Howard of Answer.AI as a simple convention that any website can adopt. It typically includes the site name, a one-line summary, a short description, and a list of key pages with their own short descriptions. The file is placed at the root of your domain, the same location robots.txt and sitemap.xml live in, so it is reachable at a predictable, consistent address like yourdomain.com/llms.txt for any AI system that checks for it.
              </p>
            </div>
          </section>

          <section className="space-y-5">
            <h2 className="text-2xl font-bold text-slate-900">How to Use This llms.txt Generator</h2>
            <div className="space-y-3">
              {[
                { step: "1. Enter your website URL", detail: "Type your homepage address, with or without https://." },
                { step: "2. Click Generate llms.txt", detail: "The tool crawls your homepage and up to 20 internal pages automatically." },
                { step: "3. Review the output", detail: "Check the generated file in the code block, including the page count found." },
                { step: "4. Download and upload to your site root", detail: "Download the file and place it at yourwebsite.com/llms.txt." },
              ].map((item) => (
                <div key={item.step} className="flex gap-4 bg-white border border-slate-100 rounded-2xl p-5">
                  <div className="w-1.5 shrink-0 rounded-full bg-indigo-400 self-stretch" />
                  <div>
                    <p className="font-bold text-slate-800 text-sm mb-1">{item.step}</p>
                    <p className="text-slate-500 text-sm leading-relaxed">{item.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="space-y-6">
            <h2 className="text-2xl font-bold text-slate-900">What Does llms.txt Include?</h2>
            <div className="grid md:grid-cols-2 gap-5">
              {[
                { title: "Site Name & Summary", desc: "The site's title and a one-line description, either pulled from your homepage's meta description or generated automatically." },
                { title: "Page List", desc: "Every crawled page, listed with its title, URL, and a short description, so an AI model can see your site's structure at a glance." },
                { title: "Key Information", desc: "Your website URL, the generation date, and an attribution line noting the file was produced by this generator." },
                { title: "Markdown Formatting", desc: "Headings, blockquotes, and bullet lists, all in the lightweight markdown syntax the llms.txt convention expects." },
              ].map((item) => (
                <div key={item.title} className="bg-white border border-slate-100 rounded-2xl p-6">
                  <h3 className="font-bold text-slate-800 mb-1">{item.title}</h3>
                  <p className="text-slate-500 text-xs leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="space-y-5">
            <h2 className="text-2xl font-bold text-slate-900">How to Add llms.txt to Your Website</h2>
            <div className="space-y-3">
              {[
                { platform: "WordPress", detail: "Upload llms.txt via your hosting File Manager or FTP client directly into the public_html root folder, the same folder that already contains your robots.txt file." },
                { platform: "Next.js", detail: "Place llms.txt inside your project's /public folder. Next.js serves anything in /public directly from the site root, so it becomes available at yourdomain.com/llms.txt automatically." },
                { platform: "Any other platform", detail: "Upload the file to your site's root directory, whatever file manager or deployment method your host uses, so it is reachable at yourdomain.com/llms.txt rather than nested inside a subfolder." },
              ].map((item) => (
                <div key={item.platform} className="flex gap-4 bg-white border border-slate-100 rounded-2xl p-5">
                  <div className="w-1.5 shrink-0 rounded-full bg-indigo-400 self-stretch" />
                  <div>
                    <p className="font-bold text-slate-800 text-sm mb-1">{item.platform}</p>
                    <p className="text-slate-500 text-sm leading-relaxed">{item.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="space-y-6">
            <h2 className="text-2xl font-bold text-slate-900">Why llms.txt Matters for AI SEO in 2026</h2>
            <div className="bg-white border border-slate-100 rounded-2xl p-6">
              <p className="text-slate-600 text-sm leading-relaxed">
                AI search engines and assistants like ChatGPT Search and Perplexity crawl and process sites differently than traditional search engines do. Instead of indexing raw HTML and ranking pages by links and keywords, many AI systems try to build a fast, condensed understanding of what a site offers before deciding whether and how to reference it in a generated answer. An llms.txt file gives them a clean, structured summary to work from instead of forcing them to parse navigation menus, ads, scripts, and other HTML noise to find the actual content. As AI-generated answers become a larger share of how people find information online, making it easier for these systems to accurately understand and cite your content is an increasingly practical part of staying visible.
              </p>
            </div>
          </section>

          <section className="space-y-5">
            <h2 className="text-2xl font-bold text-slate-900">Frequently Asked Questions</h2>
            <div className="space-y-4">
              {faqs.map((faq) => (
                <div key={faq.q} className="bg-white border border-slate-100 rounded-2xl p-6">
                  <h3 className="font-bold text-slate-800 mb-2">{faq.q}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed">{faq.a}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="bg-slate-50 border border-slate-100 rounded-3xl p-8">
            <h2 className="text-lg font-bold text-slate-800 mb-4">Related Tools</h2>
            <div className="grid sm:grid-cols-3 gap-4">
              <Link href="/tools/ai-token-calculator" className="bg-white border border-slate-100 hover:border-indigo-200 rounded-2xl p-5 transition-colors group">
                <p className="font-semibold text-slate-800 group-hover:text-indigo-600 text-sm mb-1">AI Token Calculator</p>
                <p className="text-slate-400 text-xs">Estimate AI API costs for your product</p>
              </Link>
              <Link href="/tools/context-window-estimator" className="bg-white border border-slate-100 hover:border-violet-200 rounded-2xl p-5 transition-colors group">
                <p className="font-semibold text-slate-800 group-hover:text-violet-600 text-sm mb-1">Context Window Estimator</p>
                <p className="text-slate-400 text-xs">Measure prompt payload and model capacity</p>
              </Link>
              <Link href="/tools/review-intelligence" className="bg-white border border-slate-100 hover:border-sky-200 rounded-2xl p-5 transition-colors group">
                <p className="font-semibold text-slate-800 group-hover:text-sky-600 text-sm mb-1">Review Intelligence Analyzer</p>
                <p className="text-slate-400 text-xs">Detect review manipulation patterns</p>
              </Link>
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
