import { Tool } from "../types";

export const reviewIntelligence: Tool = {
  type: "tool",
  slug: "review-intelligence",
  path: "/tools/review-intelligence",
  title: "Product Review Intelligence Analyzer — Detect Review Manipulation",
  description: "Analyze review text for incentivized phrasing, detect rating distribution anomalies, and identify velocity spikes. A platform-agnostic review quality tool for e-commerce operators.",
  category: "business",
  subcategory: "E-commerce Intelligence",
  accentColor: "sky",
  hero: {
    badge: "E-commerce Intelligence",
    titleMain: "Product Review",
    titleHighlight: "Intelligence Analyzer",
    subtitle: "Detect review manipulation through three analytical lenses: language authenticity, rating distribution patterns, and velocity anomalies.",
  },
  // No plain intro paragraph on this page — the "How it works" callout fills
  // that role visually and stays in page.tsx's `children` (it's a styled
  // callout box, not a plain paragraph).
  intro: "",
  howToUseHeading: "Three Analysis Methods",
  howToUse: [
    { step: "Language Analysis", detail: "Scans review text for incentivized phrasing, forced sincerity language, and high-excitement signals that statistically correlate with paid or coordinated reviews." },
    { step: "Distribution Patterns", detail: "Evaluates the 1★–5★ breakdown. Real products show a J-shaped or bimodal curve. A 90%+ top-heavy distribution with near-zero 1★ is a statistical anomaly signal." },
    { step: "Velocity Detection", detail: "Maps review count over time. Organic review streams are gradual. A spike ratio above 3× average daily volume indicates a potential coordinated campaign." },
  ],
  faqs: [
    { q: "What is review velocity and why does it matter?", a: "Review velocity measures how many reviews are posted per time period. Organic products accumulate reviews gradually. A spike of 50+ reviews on a single day for an obscure product is a statistical anomaly that strongly correlates with coordinated review campaigns. A spike ratio above 3× the daily average is considered a risk signal." },
    { q: "What is a normal rating distribution for a real product?", a: "Real products almost always follow a J-shaped or bimodal distribution — high 5★, a meaningful cluster of 1★ (unhappy customers), and relatively fewer 2★–4★. A distribution where 90%+ of reviews are 5★ with near-zero 1★ reviews is statistically improbable for any product with more than 50 reviews." },
    { q: "What language signals indicate an incentivized review?", a: "Key signals include: explicit disclosure phrases ('received for free', 'at a discounted price'), forced neutrality language ('honest opinion', 'unbiased review'), generic template phrasing ('highly recommend', 'best product ever'), and high exclamation density relative to word count." },
    { q: "Does this tool scrape any e-commerce platform?", a: "No. This tool is entirely input-driven. You provide the review text and/or numerical data. All analysis runs in-browser with no external API calls." },
  ],
  relatedTools: ["website-conversion-score-checker", "saas-calculator", "mrr-arr-calculator"],
};
