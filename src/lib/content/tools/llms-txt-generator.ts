import { Tool } from "../types";

export const llmsTxtGenerator: Tool = {
  type: "tool",
  slug: "llms-txt-generator",
  path: "/tools/llms-txt-generator",
  // Trailing " | Utilitymania" removed — the root layout's "%s | Utilitymania"
  // template adds it automatically.
  title: "LLMs.txt Generator – Free Online Tool",
  description: "Generate a free llms.txt file for any website instantly. Enter your URL, we crawl your site and output a ready-to-download llms.txt in seconds. No signup.",
  category: "ai",
  subcategory: "AI & LLM SEO",
  accentColor: "indigo",
  keywords: ["llms.txt generator", "ai crawler file", "llm-facing seo"],
  concepts: ["ai-facing-seo", "site-summarization"],
  tags: ["ai", "seo", "developer-tool"],
  journeyStage: "action",
  hero: {
    badge: "AI & LLM SEO",
    titleMain: "LLMs.txt",
    titleHighlight: "Generator",
    subtitle: "Crawl your website and generate a ready-to-download llms.txt file in the correct markdown format, instantly.",
  },
  intro:
    "AI search engines and chatbots are starting to read websites differently than Google does, and more site owners want a clean, structured summary ready for them to use. This llms.txt generator crawls your homepage and internal pages, then builds a ready-to-download llms.txt file in the correct markdown format automatically. It is built for website owners, SEO professionals, and content teams who want their site to be easy for ChatGPT, Claude, and Perplexity to understand, without writing the file by hand. Enter your URL, and the tool fetches your homepage along with up to twenty internal pages, pulling the title, meta description, and headings from each one to assemble a complete file with your site name, a summary, a full page list, and key metadata. The result displays in a scrollable code block that you can copy or download directly as a .txt file, ready to upload to your site's root directory.",
  howToUseHeading: "How to Use This llms.txt Generator",
  // "What Is an llms.txt File?" renders before this section on the original
  // page — it's placed in page.tsx's `children` (after the calculator, since
  // ToolPageLayout always renders HowToUse right after `children`) to
  // preserve that exact order.
  howToUse: [
    { step: "1. Enter your website URL", detail: "Type your homepage address, with or without https://." },
    { step: "2. Click Generate llms.txt", detail: "The tool crawls your homepage and up to 20 internal pages automatically." },
    { step: "3. Review the output", detail: "Check the generated file in the code block, including the page count found." },
    { step: "4. Download and upload to your site root", detail: "Download the file and place it at yourwebsite.com/llms.txt." },
  ],
  // "What Does llms.txt Include?" is a 4-card grid (title + desc, no
  // expression), so it doesn't match the Formula shape — kept as verbatim
  // JSX in extraContent along with the other bespoke sections.
  faqs: [
    { q: "What is an llms.txt file?", a: "An llms.txt file is a plain markdown file placed at the root of a website that gives AI models like ChatGPT, Claude, and Perplexity a clean, structured summary of your site's pages, similar to how a sitemap helps search engines. It was proposed by Jeremy Howard of Answer.AI as a simple format AI systems can read instead of parsing full HTML pages." },
    { q: "Is llms.txt an official web standard?", a: "Not yet. llms.txt is a community-proposed convention rather than a standard ratified by a formal standards body. Adoption is growing among AI tools and crawlers, but there is no guarantee that every AI system currently reads or prioritizes it." },
    { q: "Will llms.txt help my SEO?", a: "It is not a traditional Google ranking factor, since mainstream search engines do not currently use llms.txt for crawling or ranking decisions. Its value is in helping AI search tools and chatbots understand and reference your content more accurately, which is an increasingly relevant part of overall visibility as AI-generated answers become more common." },
    { q: "How is llms.txt different from robots.txt?", a: "robots.txt tells search engine crawlers which pages they are allowed or not allowed to crawl. llms.txt does the opposite job: it proactively summarizes your site's structure and content for AI models, giving them a curated overview rather than a list of access rules." },
    { q: "Do I need to update my llms.txt file regularly?", a: "Yes, whenever you add, remove, or significantly change pages on your site. An outdated llms.txt file that references pages which no longer exist, or omits important new pages, gives AI models a less accurate picture of your site than a current one would." },
  ],
  commonMistakes: [
    { mistake: "Publishing once and never updating it", detail: "An llms.txt file that still lists pages you've since deleted or renamed gives AI systems an inaccurate picture of your site — worse than having none at all. Regenerate it whenever your site structure changes meaningfully." },
    { mistake: "Expecting it to affect traditional search rankings", detail: "llms.txt isn't a Google ranking factor. Treating it as an SEO fundamental on par with meta descriptions or sitemap.xml sets the wrong expectation for what it actually does." },
    { mistake: "Confusing it with robots.txt", detail: "robots.txt restricts crawler access; llms.txt proactively describes your site's content for AI systems. They solve opposite problems, and editing one with the other's syntax or purpose in mind is a common mix-up." },
  ],
  relatedTools: ["ai-token-calculator", "context-window-estimator", "review-intelligence"],
};
