import type { AffiliateProgram } from "@/lib/content/types";

export interface AffiliateConfig {
  /** Heading of the block shown under the calculator. */
  headline: string;
  body: string;
  ctaLabel: string;
  /** One sentence used as a plain text link inside a relevant FAQ answer. */
  inlineText: string;
  /**
   * Your tracking URL. Paste it here and the block appears on every page that
   * uses this program. While it's "#" the block is hidden entirely (a visible
   * button that goes nowhere would only hurt trust).
   */
  href: string;
}

// TODO: affiliate link. Replace each `href: "#"` with your tracking URL once you're accepted
// into the program (Gusto, QuickBooks Payroll via CJ, Rippling, ADP). No component edits needed.
export const AFFILIATES: Record<AffiliateProgram, AffiliateConfig> = {
  payroll: {
    headline: "Tired of calculating payroll by hand?",
    body: "Payroll software runs overtime, tax withholding, and direct deposit automatically, so you can stop re-checking the math every pay period.",
    ctaLabel: "See how automated payroll works",
    inlineText: "Payroll software can apply these overtime and withholding rules automatically for every employee.",
    href: "#", // TODO: affiliate link
  },
  timekeeping: {
    headline: "Stop adding up timesheets manually",
    body: "Time-tracking and payroll tools turn clock-ins into paychecks without spreadsheets, rounding errors, or end-of-week guesswork.",
    ctaLabel: "Compare time tracking and payroll tools",
    inlineText: "A time-tracking tool that feeds payroll removes the weekly hand-calculation entirely.",
    href: "#", // TODO: affiliate link
  },
};

export function isAffiliateConfigured(program: AffiliateProgram): boolean {
  const href = AFFILIATES[program].href;
  return Boolean(href) && href !== "#";
}
