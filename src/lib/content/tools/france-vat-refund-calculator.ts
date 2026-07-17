import { Tool } from "../types";

export const franceVatRefundCalculator: Tool = {
  type: "tool",
  slug: "france-vat-refund-calculator",
  path: "/tools/france-vat-refund-calculator",
  title: "France VAT Refund Calculator – Tourist Tax Refund (Détaxe)",
  description: "Calculate your French VAT tax refund (détaxe) on luxury goods, clothing, and electronics. Compare credit card, cash, and digital app refund rates.",
  category: "tax",
  subcategory: "Travel & Finance",
  accentColor: "rose",
  hero: {
    badge: "Travel & Finance",
    titleMain: "France VAT Refund",
    titleHighlight: "Calculator",
    subtitle: "Calculate your estimated tax refund (détaxe) for retail shopping in France. Compare standard credit card, cash, and digital app refund rates.",
  },
  intro:
    "Shopping in France, especially for luxury goods, fashion, and electronics, can be made significantly cheaper by claiming a refund on the Value Added Tax (VAT), locally known as **TVA**. As a non-EU resident, you are eligible to recover a large portion of this tax on retail purchases that you take home in your luggage. To qualify, you must spend over **€100.01** in a single store in a single day. While the standard French VAT rate is 20% (which represents 16.67% of the total purchase price), you will never get 100% of this back because of handling fees charged by intermediary refund agencies. Use this calculator to estimate your actual refund depending on your payout method and check your eligibility.",
  // The first long-form section ("How the France VAT Refund System Works")
  // is step-shaped like the standard `howToUse` array, but its heading isn't
  // literally "How to Use This Calculator" (the only heading the HowToUse
  // component renders) and the Tool type has no per-tool heading override.
  // To preserve the original heading and copy exactly, this whole section
  // stays as bespoke JSX in `extraContent`, alongside the other bespoke
  // sections (rates table, fee comparison, eligibility checklist) — same
  // approach as s-corp-tax-calculator. No single clean formula card exists
  // either, so `formulas` is omitted.
  howToUse: [],
  faqs: [
    { q: "Who qualifies for a VAT refund in France?", a: "You qualify if you are a resident of a non-EU country (such as the US, UK, Canada, or Australia), are 16 years of age or older, and are visiting France or the EU for less than six months." },
    { q: "What is the minimum spend for a tax refund in France?", a: "The minimum spend is €100.01 per transaction, made at the same store on the same day. Some digital tax-free apps allow combining invoices across different stores/days, but standard in-store forms require a single shop invoice to exceed €100.01." },
    { q: "Why don't I get the full 20% VAT back?", a: "While the standard French VAT rate is 20%, which represents 16.67% of the gross purchase price, refund agencies (like Global Blue or Planet) charge processing fees. Standard credit card payouts yield about 12% back, cash payouts yield about 10.8% back, and digital tax apps yield up to 14.5% back." },
    { q: "What is the PABLO kiosk validation process?", a: "Before departing the EU, you must scan the barcode on your tax-free form at an electronic PABLO kiosk (located at airports like CDG, train stations, or border points) or present it to a customs officer. This must be done before checking in your luggage and before leaving the EU." },
    { q: "Are UK residents eligible for tax refunds in France?", a: "Yes. Following Brexit, residents of Great Britain (England, Scotland, and Wales) are non-EU residents and are fully eligible to claim VAT refunds on purchases made in France." },
  ],
  relatedToolsHeading: "Related Calculators",
  relatedTools: ["tip-calculator", "temperature-converter", "work-hours-calculator"],
};
