import { Tool } from "../types";

export const vatCalculatorIreland: Tool = {
  type: "tool",
  slug: "vat-calculator-ireland",
  path: "/tools/vat-calculator-ireland",
  title: "VAT Calculator Ireland – 2026 Irish Tax Rate (Détaxe)",
  description: "Calculate Irish VAT (Value Added Tax) using standard and reduced rates. Add or remove VAT instantly. Updated with the July 1, 2026 hospitality rate reduction.",
  category: "tax",
  subcategory: "Finance & Taxation",
  accentColor: "teal",
  hero: {
    badge: "Finance & Taxation",
    titleMain: "VAT Calculator",
    titleHighlight: "Ireland",
    subtitle: "Compute Irish Value-Added Tax (VAT) instantly. Add or remove VAT across all active tax brackets, including the standard 23% and reduced rates.",
  },
  intro:
    "Value-Added Tax (VAT) in Ireland is a consumption tax charged on the sale of goods and services. Managed by the Irish Revenue Commissioners, the VAT system features five distinct tax rates (23%, 13.5%, 9%, 4.8%, and 0%) depending on the item category. Understanding these rates is essential for businesses issuing invoices and consumers calculating the net cost of their purchases. Most recently, effective July 1, 2026, the VAT rate on restaurant meals and hairdressing services has been reduced to 9%, providing relief for hospitality operators. Use this calculator to add VAT to net prices, extract VAT from gross prices, and compare costs across all Irish tax brackets.",
  // No section titled "How to Use This Calculator" and no single clean
  // formula card ("How to Calculate Irish VAT" has two bespoke formula
  // cards side by side). All four long-form sections (rates table, add/remove
  // VAT formulas, registration thresholds, common mistakes) stay as JSX in
  // `extraContent`, same approach as s-corp-tax-calculator.
  howToUse: [],
  faqs: [
    { q: "What is the standard VAT rate in Ireland?", a: "The standard VAT rate in Ireland is 23%. It applies to most retail goods, electronics, motor vehicles, alcohol, petrol, and professional services." },
    { q: "How do I add VAT to a price?", a: "To add VAT, multiply the net price (exclusive of VAT) by the VAT rate, then add that amount to the net price. For example, to add 23% VAT to €100: €100 × 0.23 = €23 VAT, leading to a gross price of €123." },
    { q: "How do I remove VAT from a price (Reverse VAT)?", a: "To remove VAT from a gross price (inclusive of VAT), divide the gross price by 1 plus the VAT rate (expressed as a decimal). For example, to remove 23% VAT from €123: €123 ÷ 1.23 = €100 net price. The VAT amount is €23." },
    { q: "What was the July 1, 2026 hospitality VAT rate change?", a: "Effective July 1, 2026, the Irish Government reduced the VAT rate for restaurant and catering services (excluding alcohol and soft drinks) and hairdressing services from 13.5% to 9%. Short-term hotel accommodation remains at the 13.5% rate." },
    { q: "What are the VAT registration thresholds in Ireland?", a: "Irish businesses must register for VAT if their annual turnover exceeds €85,000 for the supply of goods, or €42,500 for the supply of services." },
  ],
  relatedToolsHeading: "Related Calculators",
  relatedTools: ["france-vat-refund-calculator", "percentage-increase-calculator", "tip-calculator"],
};
