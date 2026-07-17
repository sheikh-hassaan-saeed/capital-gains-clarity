import { llmsTxtGenerator } from "@/lib/content/tools/llms-txt-generator";
import { buildContentMetadata } from "@/lib/content/seo-service";
import ToolPageLayout from "@/components/tool-page/ToolPageLayout";
import LlmsTxtClient from "./LlmsTxtClient";

export const metadata = buildContentMetadata(llmsTxtGenerator);

export default function LlmsTxtGeneratorPage() {
  return (
    <ToolPageLayout
      tool={llmsTxtGenerator}
      extraContent={
        <>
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
        </>
      }
    >
      <LlmsTxtClient />

      <div className="container mx-auto max-w-4xl px-4 pt-8">
        <section className="space-y-6">
          <h2 className="text-2xl font-bold text-slate-900">What Is an llms.txt File?</h2>
          <div className="bg-white border border-slate-100 rounded-2xl p-6">
            <p className="text-slate-600 text-sm leading-relaxed">
              An llms.txt file works like robots.txt, but for AI models instead of search engine crawlers. Where robots.txt tells crawlers which pages they can or cannot access, llms.txt gives AI systems like ChatGPT, Claude, and Perplexity a clean, structured summary of your site&apos;s pages, written in markdown, so they do not have to parse your full HTML to understand what your site is about. The format was proposed by Jeremy Howard of Answer.AI as a simple convention that any website can adopt. It typically includes the site name, a one-line summary, a short description, and a list of key pages with their own short descriptions. The file is placed at the root of your domain, the same location robots.txt and sitemap.xml live in, so it is reachable at a predictable, consistent address like yourdomain.com/llms.txt for any AI system that checks for it.
            </p>
          </div>
        </section>
      </div>
    </ToolPageLayout>
  );
}
