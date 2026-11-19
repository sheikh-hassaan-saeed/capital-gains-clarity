/**
 * The site's niche: US paycheck & work-time calculators. This is the one list
 * the header dropdown, footer, /tools hub, and homepage all read from, so the
 * navigation can't drift from what the site is actually about.
 *
 * Order matters: it's the display order, paycheck cluster first.
 * Pure data (no imports) so client components like the header can use it.
 */
export interface NicheLink {
  slug: string;
  /** Short label for nav and cards. */
  label: string;
  /** One-line benefit for hub cards. */
  benefit: string;
}

export const NICHE_TOOLS: NicheLink[] = [
  { slug: "paycheck-calculator", label: "Paycheck Calculator", benefit: "Take-home pay after federal tax, FICA, and state tax for every pay frequency." },
  { slug: "overtime-calculator", label: "Overtime Calculator", benefit: "Regular pay, overtime pay, and gross pay at time and a half." },
  { slug: "weighted-overtime-calculator", label: "Weighted Overtime Calculator", benefit: "FLSA blended-rate overtime for employees paid different rates in one week." },
  { slug: "california-overtime-calculator", label: "California Overtime Calculator", benefit: "Daily overtime, double time, and seventh-day pay under California law." },
  { slug: "texas-overtime-calculator", label: "Texas Overtime Calculator", benefit: "Federal FLSA overtime for Texas workers — no daily overtime in Texas." },
  { slug: "new-york-overtime-calculator", label: "New York Overtime Calculator", benefit: "New York overtime with spread-of-hours pay and regional minimum wages." },
  { slug: "florida-overtime-calculator", label: "Florida Overtime Calculator", benefit: "Federal overtime rules for Florida workers at Florida's minimum wage." },
  { slug: "colorado-overtime-calculator", label: "Colorado Overtime Calculator", benefit: "Colorado daily overtime after 12 hours and weekly overtime after 40, non-pyramiding." },
  { slug: "nurse-overtime-calculator", label: "Nurse Overtime Calculator", benefit: "12-hour shift overtime for nurses — 3×12, 4×12, and mixed schedules." },
  { slug: "night-shift-differential-calculator-nurses", label: "Night Shift Differential Calculator for Nurses", benefit: "Night differential flat amount or percent added to base pay and blended rate." },
  { slug: "healthcare-8-and-80-overtime-calculator", label: "Healthcare 8-and-80 Overtime Calculator", benefit: "FLSA Section 207(j) hospital overtime after 8 hours daily or 80 hours in 14 days." },
  { slug: "california-final-paycheck-calculator", label: "California Final Paycheck Calculator", benefit: "Waiting time penalty under California Labor Code 203 — daily rate × days late." },
  { slug: "pto-payout-calculator-illinois", label: "Illinois PTO Payout Calculator", benefit: "Earned vacation payout under 820 ILCS 115 — gross and estimated net." },
  { slug: "no-tax-on-overtime-calculator", label: "No Tax on Overtime Calculator", benefit: "2025–2028 OBBBA overtime premium deduction — capped at $12,500 single or $25,000 joint." },
  { slug: "pto-accrual-calculator", label: "PTO Accrual Calculator", benefit: "Accrual rate per paycheck and running balance from your annual allotment." },
  { slug: "timesheet-calculator", label: "Timesheet Calculator", benefit: "Clock-in and clock-out times to weekly hours and gross pay." },
  { slug: "work-hours-calculator", label: "Work Hours Calculator", benefit: "Hours worked with lunch breaks, in decimal hours for payroll." },
  { slug: "salary-to-hourly-calculator", label: "Salary to Hourly Calculator", benefit: "Convert an annual salary to hourly, weekly, and monthly pay." },
  { slug: "time-and-a-half-calculator", label: "Time and a Half Calculator", benefit: "Your overtime rate and overtime pay in seconds." },
  { slug: "holiday-pay-calculator", label: "Holiday Pay Calculator", benefit: "Pay for working a holiday at time and a half, double time, or your employer's rate." },
  { slug: "pto-calculator", label: "PTO Calculator", benefit: "Accrued PTO balance from your annual allotment and pay periods." },
  { slug: "pto-payout-calculator", label: "PTO Payout Calculator", benefit: "What unused vacation is worth when you leave, and whether your state requires it." },
  { slug: "shift-differential-calculator", label: "Shift Differential Calculator", benefit: "Night, weekend, and holiday shift premiums and your blended hourly rate." },
  { slug: "bonus-tax-calculator", label: "Bonus Tax Calculator", benefit: "Take-home pay on a bonus using 2026 supplemental withholding rules." },
  { slug: "time-duration-calculator", label: "Time Duration Calculator", benefit: "Hours and minutes between two clock times, crossing midnight." },
  { slug: "countdown-calculator", label: "Countdown Calculator", benefit: "Days, hours, and minutes until any date, live." },
  { slug: "meeting-time-finder", label: "Meeting Time Finder", benefit: "Overlapping working hours across time zones." },
  { slug: "time-zone-converter", label: "Time Zone Converter", benefit: "Convert times between major time zones with daylight saving handled." },
  { slug: "unix-timestamp-converter", label: "Unix Timestamp Converter", benefit: "Convert Unix timestamps to readable dates and back." },
  // YardMath Landscaping & Yard Materials Tools
  { slug: "mulch-calculator", label: "Mulch Calculator", benefit: "Cubic yards, bags, and bulk vs. bagged cost comparison." },
  { slug: "topsoil-calculator", label: "Topsoil Calculator", benefit: "Topsoil in yards, tons, and bags for lawns and garden beds." },
  { slug: "gravel-calculator", label: "Gravel Calculator", benefit: "Tons and cubic yards for driveways, paths, and patio bases." },
  { slug: "pea-gravel-calculator", label: "Pea Gravel Calculator", benefit: "Tons, yards, and 50 lb bags of smooth 3/8-inch pea gravel." },
  { slug: "gravel-driveway-calculator", label: "Gravel Driveway Calculator", benefit: "Complete 3-layer driveway planning: base, middle, and top." },
  { slug: "sand-calculator", label: "Sand Calculator", benefit: "Tons, yards, and bags for play sand, mason sand, and concrete sand." },
  { slug: "paver-sand-calculator", label: "Paver Sand Calculator", benefit: "1-inch coarse bedding sand plus polymeric joint sand." },
  { slug: "polymeric-sand-calculator", label: "Polymeric Sand Calculator", benefit: "50 lb bags of polymeric sand calculated by joint width and paver size." },
  { slug: "paver-calculator", label: "Paver Calculator", benefit: "Count pavers with 10% cut waste plus base gravel and sand." },
  { slug: "sod-calculator", label: "Sod Calculator", benefit: "Rolls, slabs, pallets, and costs for new lawn turfgrass." },
  { slug: "retaining-wall-calculator", label: "Retaining Wall Calculator", benefit: "Blocks, buried base row, caps, and drainage gravel backfill." },
  { slug: "cubic-yard-calculator", label: "Cubic Yard Calculator", benefit: "Universal volume calculator for any shape and any material." },
  { slug: "yards-to-tons", label: "Yards to Tons Converter", benefit: "Bidirectional converter for 20+ landscaping and aggregate materials." },
];

/** Retrofitted niche tool that isn't part of the main nav list. */
export const NICHE_EXTRA_SLUGS = ["s-corp-tax-calculator"];

export const NICHE_SLUGS: string[] = [...NICHE_TOOLS.map((t) => t.slug), ...NICHE_EXTRA_SLUGS];

/** Core pay calculators every niche page links back to. */
export const HUB_SLUG = "paycheck-calculator";
export const OVERTIME_SLUG = "overtime-calculator";

/**
 * Everything outside the niche. These tools stay live at their URLs but are
 * linked from the footer and the /tools hub only, not the main navigation.
 * Plain data (not the full registry) so the client-side footer doesn't pull
 * every tool's content into the browser bundle.
 */
export const MORE_CALCULATORS: { label: string; path: string }[] = [
  { label: "Percentage Increase", path: "/tools/percentage-increase-calculator" },
  { label: "Percentage Decrease", path: "/tools/percentage-decrease-calculator" },
  { label: "Percentage Difference", path: "/tools/percentage-difference-calculator" },
  { label: "Decimal to Fraction", path: "/tools/decimal-to-fraction-calculator" },
  { label: "Temperature Converter", path: "/tools/temperature-converter" },
  { label: "Tip Calculator", path: "/tools/tip-calculator" },
  { label: "Age Calculator", path: "/tools/age-calculator" },
  { label: "Days Between Dates", path: "/tools/days-between-dates" },
  { label: "GPA Calculator", path: "/tools/gpa-calculator" },
  { label: "BMI Calculator", path: "/tools/bmi-calculator" },
  { label: "Square Footage", path: "/tools/square-footage-calculator" },
  { label: "VAT Calculator Ireland", path: "/tools/vat-calculator-ireland" },
  { label: "AI Token Calculator", path: "/tools/ai-token-calculator" },
  { label: "Context Window Estimator", path: "/tools/context-window-estimator" },
  { label: "LLMs.txt Generator", path: "/tools/llms-txt-generator" },
  { label: "Embedding Cost", path: "/tools/embedding-cost-calculator" },
  { label: "Fine-Tuning Cost", path: "/tools/fine-tuning-cost-calculator" },
  { label: "Vector Database Cost", path: "/tools/vector-database-cost-calculator" },
  { label: "SaaS Unit Economics", path: "/tools/saas-calculator" },
  { label: "MRR & ARR", path: "/tools/mrr-arr-calculator" },
  { label: "Burn Rate & Runway", path: "/tools/burn-rate-simulator" },
  { label: "Review Intelligence", path: "/tools/review-intelligence" },
  { label: "Website Conversion Score", path: "/tools/website-conversion-score-checker" },
];
