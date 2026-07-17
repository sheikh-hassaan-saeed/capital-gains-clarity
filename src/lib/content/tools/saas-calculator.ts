import { Tool } from "../types";

/**
 * This tool's page keeps its own hand-written dark-theme JSX body (it's the
 * only tool on the site styled that way — see architecture/content-model.md)
 * rather than rendering through `ToolPageLayout`. This data object exists so
 * the tool still gets a real SEO/JSON-LD pipeline, shows up in the content
 * registry and relationship engine, and has one source of truth for its FAQ
 * copy — the page reads `saasCalculator.faqs` to render its own FAQ cards
 * instead of duplicating the text.
 */
export const saasCalculator: Tool = {
  type: "tool",
  slug: "saas-calculator",
  path: "/tools/saas-calculator",
  title: "SaaS Unit Economics Calculator — LTV, CAC & Payback Period",
  description: "Calculate LTV, CAC payback period, and gross margin health for your SaaS. Model churn impact on customer lifetime value and simulate VC-mode churn reduction.",
  category: "business",
  subcategory: "SaaS Finance",
  accentColor: "emerald",
  hero: {
    badge: "SaaS Finance",
    titleMain: "SaaS Unit Economics",
    titleHighlight: "Calculator",
    subtitle: "Calculate LTV, CAC, and payback period. Model churn impact on lifetime value and simulate growth scenarios in real time.",
  },
  intro: "",
  howToUse: [],
  faqs: [
    { q: "What is a healthy LTV:CAC ratio?", a: "The benchmark is 3:1 — you should generate $3 of lifetime customer value for every $1 spent acquiring them. A ratio below 3:1 signals unsustainable acquisition spend. Above 5:1 often means you are under-spending on growth and leaving market share for competitors." },
    { q: "How is LTV calculated for SaaS?", a: "SaaS LTV = (ARPU × Gross Margin %) ÷ Monthly Churn Rate. For example: ARPU of $100, 80% gross margin, 2% monthly churn → LTV = ($100 × 0.80) ÷ 0.02 = $4,000." },
    { q: "What is CAC payback period?", a: "CAC payback period is how many months it takes to recover the cost of acquiring a customer. Formula: CAC ÷ (ARPU × Gross Margin). A payback period under 12 months is considered excellent for SaaS; over 24 months is a red flag for capital efficiency." },
    { q: "Why does a 1% churn reduction have such a large LTV impact?", a: "LTV is inversely proportional to churn rate — small churn reductions produce outsized LTV gains because the formula divides by churn. At 3% monthly churn, LTV = ARPU × margin ÷ 0.03. At 2% churn, LTV = ARPU × margin ÷ 0.02 — a 50% increase in LTV from a 1 percentage point reduction." },
  ],
  relatedTools: ["burn-rate-simulator", "ai-token-calculator", "context-window-estimator"],
};
