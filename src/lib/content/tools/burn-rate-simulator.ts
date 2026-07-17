import { Tool } from "../types";

export const burnRateSimulator: Tool = {
  type: "tool",
  slug: "burn-rate-simulator",
  path: "/tools/burn-rate-simulator",
  title: "Burn Rate & Runway Simulator — Startup Cash Flow Calculator",
  description: "Model gross burn, net burn, and funding runway month by month. Forecast your cash exhaustion date with revenue growth assumptions and planned funding rounds.",
  category: "business",
  subcategory: "Startup Finance",
  accentColor: "rose",
  hero: {
    badge: "Startup Finance",
    titleMain: "Burn Rate &",
    titleHighlight: "Runway Simulator",
    subtitle: "Model gross burn, net burn, and funding runway with dynamic monthly projections. Include planned funding rounds and revenue growth.",
  },
  // The original page has no plain intro paragraph — this slot is filled by a
  // colored "Quick Formulas" callout box, kept as JSX in page.tsx's
  // `children` (before the calculator), same pattern as ai-token-calculator.
  intro: "",
  // No "How to Use" steps section exists on the original page.
  howToUse: [],
  formulas: [
    { label: "Key Formulas", title: "Gross Burn", expression: "Total Monthly Expenses", example: "Total cash out the door each month, before subtracting revenue." },
    { label: "Key Formulas", title: "Net Burn", expression: "Expenses − Revenue", example: "The actual rate your cash reserves shrink each month." },
    { label: "Key Formulas", title: "Runway (Static)", expression: "Cash ÷ Net Burn", example: "How many months you can operate at the current burn rate with no growth." },
  ],
  faqs: [
    { q: "What is gross burn rate?", a: "Gross burn rate is the total cash your company spends each month, regardless of revenue. It equals your total monthly operating expenses. This is the number investors use to understand your maximum cash consumption in a zero-revenue scenario." },
    { q: "What is net burn rate?", a: "Net burn rate is monthly expenses minus monthly revenue. If you spend $200k and earn $80k, your net burn is $120k/month. This is the actual rate at which you are consuming your cash reserves." },
    { q: "How is startup runway calculated?", a: "Static runway = Cash on Hand ÷ Net Burn Rate. If you have $1.5M and burn $150k/month net, your runway is 10 months. Dynamic runway accounts for revenue growth: as revenue increases, net burn decreases and runway extends." },
    { q: "How much runway should a startup have before fundraising?", a: "Most investors recommend starting your fundraising process with at least 9–12 months of runway remaining. A typical raise takes 3–6 months to close. Starting with less than 6 months of runway significantly weakens your negotiating position." },
    { q: "What is ramen profitability?", a: "Ramen profitability means your startup generates just enough revenue to cover its expenses — net burn is zero or negative. It removes the immediate pressure to raise funding." },
  ],
  relatedTools: ["saas-calculator", "ai-token-calculator", "context-window-estimator"],
};
