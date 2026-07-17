import { Tool } from "../types";

export const mrrArrCalculator: Tool = {
  type: "tool",
  slug: "mrr-arr-calculator",
  path: "/tools/mrr-arr-calculator",
  title: "MRR & ARR Calculator — Monthly Recurring Revenue Growth Model",
  description: "Calculate net new MRR, ARR, MoM growth rate, and Net Revenue Retention. Model new, expansion, contraction, and churned MRR with month-by-month projections.",
  category: "business",
  subcategory: "SaaS Finance",
  accentColor: "emerald",
  hero: {
    badge: "SaaS Finance",
    titleMain: "MRR &",
    titleHighlight: "ARR Calculator",
    subtitle: "Model net new MRR, ARR, and NRR from new, expansion, contraction, and churned revenue. Project growth over 1–36 months.",
  },
  // No plain intro paragraph — this slot is a colored "Quick Formula" callout
  // box, kept as JSX in page.tsx's `children` (before the calculator).
  intro: "",
  // No "How to Use" steps section exists on the original page.
  howToUse: [],
  // No block cleanly matches the Formula shape — "The Four MRR Components"
  // is a table and "NRR & Growth Benchmarks" is a 3-card grid. Both kept as
  // verbatim JSX in extraContent; `formulas` is omitted.
  faqs: [
    { q: "What is the difference between MRR and ARR?", a: "MRR (Monthly Recurring Revenue) is the normalized monthly revenue from all active subscriptions. ARR (Annual Recurring Revenue) is MRR × 12. ARR is the primary valuation metric for SaaS companies; MRR is the operational metric used for monthly reporting and forecasting." },
    { q: "What is Net New MRR?", a: "Net New MRR = New MRR + Expansion MRR − Contraction MRR − Churned MRR. It represents the total net change in recurring revenue for the month. A positive net new MRR means revenue grew; negative means it shrank." },
    { q: "What is Net Revenue Retention (NRR)?", a: "NRR measures revenue retained from existing customers including upsells and minus downgrades and churn. NRR > 100% means your existing customer base is growing revenue on its own. Best-in-class SaaS companies maintain NRR of 120–150%." },
    { q: "What is a good MoM MRR growth rate for SaaS?", a: "Early-stage SaaS (pre-$1M ARR) should target 15–20% MoM. Growth-stage ($1M–$10M ARR) typically sees 10–15% MoM. At $10M+ ARR, 5–8% MoM is excellent." },
    { q: "What is MRR churn rate vs customer churn rate?", a: "Customer churn counts the percentage of customers who cancel. MRR churn counts the percentage of revenue lost. They diverge when customers have very different plan sizes — losing one $10k/month enterprise customer is far more damaging than losing ten $50/month customers." },
  ],
  relatedTools: ["saas-calculator", "burn-rate-simulator", "ai-token-calculator"],
};
