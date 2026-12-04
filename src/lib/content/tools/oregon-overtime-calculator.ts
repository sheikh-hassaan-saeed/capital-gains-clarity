import { Tool } from "../types";
import { overtimeAtRate } from "@/lib/calculators/overtime";
import { usd, num } from "@/lib/calculators/money";

const RATE = 20;
const HOURS_EXAMPLES = [40, 45, 50, 55, 60];
const exampleRows = HOURS_EXAMPLES.map((h) => {
  const r = overtimeAtRate(RATE, h);
  return [num(h), num(r.regularHours), num(r.overtimeHours), usd(r.regularPay), usd(r.overtimePay), usd(r.totalPay)];
});

export const oregonOvertimeCalculator: Tool = {
  type: "tool",
  slug: "oregon-overtime-calculator",
  path: "/tools/oregon-overtime-calculator",
  title: "Oregon Overtime Calculator 2026 — 1.5x After 40 Hours & Daily Rule",
  description:
    "Free Oregon overtime calculator: 1.5x after 40 hours a week, daily overtime after 10 hours for manufacturing and canneries, and three regional minimum wages.",
  category: "time",
  subcategory: "Oregon • ORS 653.261 • Regional Minimum Wage",
  accentColor: "blue",
  niche: "paycheck",
  affiliate: "payroll",
  lastUpdated: "2026-12-04",
  keywords: ["oregon overtime calculator", "oregon overtime law", "oregon minimum wage 2026", "oregon manufacturing overtime", "oregon agriculture overtime"],
  aliases: ["oregon overtime pay calculator", "or overtime calculator", "oregon daily overtime"],
  tags: ["overtime", "oregon", "manufacturing", "minimum-wage"],
  concepts: ["oregon-overtime", "weekly-overtime", "daily-overtime", "manufacturing-overtime"],
  searchIntent: ["transactional"],
  difficulty: "beginner",
  hero: {
    badge: "OREGON • ORS 653.261 • REGIONAL MINIMUM WAGE",
    titleMain: "Oregon Overtime",
    titleHighlight: "Calculator",
    subtitle:
      "Free 2026 Oregon overtime calculator for non-exempt workers. Oregon pays 1.5 times your rate after 40 hours a week — plus daily overtime after 10 hours for manufacturing and cannery workers, and three regional minimum wages.",
  },
  intro:
    "Oregon overtime is set by ORS 653.261: non-exempt employees earn 1.5 times their regular rate for hours over 40 in a workweek, with no general daily overtime and no double time. Two Oregon rules are different from most states. First, workers in manufacturing, mills, and factories — and in canneries, driers, and packing plants — also earn overtime after 10 hours in a day under ORS 652.020 and ORS 653.265. Second, Oregon has three regional minimum wages from July 1, 2026 through June 30, 2027: $16.80 an hour in the Portland metro area (overtime $25.20), $15.55 an hour in the standard counties (overtime $23.33), and $14.55 an hour in non-urban counties (overtime $21.83). Oregon has no tip credit, so tipped workers earn the full minimum wage. Agriculture is on its own schedule under ORS 653.272 (HB 4002): farm workers earn overtime after 48 hours a week through 2026, dropping to 40 hours on January 1, 2027.",
  howToUseHeading: "How to Use the Oregon Overtime Calculator",
  howToUse: [
    { step: "1. Enter your hourly rate", detail: "Type your regular hourly wage before overtime (e.g., $20.00)." },
    { step: "2. Enter hours worked this week", detail: "Enter the total number of hours you worked during your employer's fixed 7-day workweek." },
    { step: "3. Tick the manufacturing box if it applies", detail: "If you work in manufacturing, a mill or factory, cannery, drier, or packing plant, tick the box and enter your hours day by day — overtime starts after 10 hours in a day." },
    { step: "4. Read regular, overtime, and total pay", detail: "Review regular pay, overtime at time and a half, and total gross pay. Manufacturing workers see daily and weekly overtime broken out separately." },
  ],
  formulas: [
    {
      id: "oregon-overtime-formula",
      label: "How Oregon Overtime Works",
      title: "Weekly overtime formula",
      expression: "Total Pay = (min(Hours, 40) × Rate) + (max(0, Hours − 40) × Rate × 1.5)",
      example: "Example: 46 hours at $22.00 an hour = (40 × $22.00 = $880.00) + (6 × $33.00 = $198.00) = $1,078.00 total gross pay.",
    },
    {
      label: "How Oregon Overtime Works",
      title: "Manufacturing daily overtime (ORS 653.265)",
      expression: "Daily overtime = hours over 10 in a day; weekly overtime = straight-time hours over 40 in the week. Hours are never counted twice.",
      example: "Example: five 12-hour days at $20.00 an hour = 40 regular hours ($800.00) + 20 overtime hours ($600.00) = $1,400.00 total gross pay.",
    },
  ],
  workedExamples: {
    heading: "Oregon Overtime Pay Examples ($20/hr)",
    intro: "Sample gross pay amounts at $20.00 per hour with time-and-a-half overtime after 40 weekly hours.",
    columns: ["Hours", "Regular", "Overtime", "Regular pay", "Overtime pay", "Total"],
    rows: exampleRows,
    note: "Manufacturing example: five 12-hour days at $20.00 an hour pays $1,400.00 — 10 hours of daily overtime plus 10 hours of weekly overtime. Agriculture example: 48 hours at $20.00 an hour in 2026 pays $1,040.00 under the 48-hour farm threshold (40 × $20.00 + 8 × $30.00); from January 1, 2027 the farm threshold drops to 40 hours.",
  },
  commonMistakes: [
    {
      mistake: "Missing the manufacturing daily rule",
      detail: "If you work in a mill, factory, cannery, drier, or packing plant, hours over 10 in a day are overtime even when the week stays under 40 hours. Five 12-hour days pay 20 overtime hours, not 10.",
    },
    {
      mistake: "Using the wrong regional minimum wage",
      detail: "Oregon has three minimum wages: $16.80 in Portland metro, $15.55 in standard counties, and $14.55 in non-urban counties (July 1, 2026–June 30, 2027). Using the Portland rate for a non-urban job overstates pay.",
    },
    {
      mistake: "Applying the 40-hour rule to farm work in 2026",
      detail: "Agricultural workers earn overtime after 48 hours a week through 2026 under ORS 653.272. The 40-hour farm threshold starts January 1, 2027.",
    },
  ],
  faqs: [
    {
      q: "How is overtime calculated in Oregon?",
      a: "Non-exempt employees earn 1.5 times their regular rate for hours over 40 in a workweek under ORS 653.261. For example, 46 hours at $22.00 an hour pays $1,078.00.",
    },
    {
      q: "Is there daily overtime in Oregon?",
      a: "Only for manufacturing, mills, and factories, and for canneries, driers, and packing plants, where overtime starts after 10 hours in a day. Most other Oregon workers have weekly overtime only.",
    },
    {
      q: "What is the minimum wage in Oregon in 2026?",
      a: "Oregon has three rates from July 1, 2026 through June 30, 2027: $16.80 an hour in Portland metro, $15.55 in standard counties, and $14.55 in non-urban counties. There is no tip credit.",
    },
    {
      q: "Do agricultural workers get overtime in Oregon?",
      a: "Yes, after 48 hours a week through 2026 under ORS 653.272. From January 1, 2027 the agricultural threshold drops to 40 hours a week.",
    },
    {
      q: "Does Oregon have double time?",
      a: "No. Oregon has no double-time rule. The maximum overtime premium is 1.5 times the regular rate.",
    },
    {
      q: "Do tipped workers earn a lower wage in Oregon?",
      a: "No. Oregon has no tip credit, so tipped workers earn the full regional minimum wage, and tips are on top.",
    },
    {
      q: "What if I work two jobs at different rates in Oregon?",
      a: "Use the weighted overtime calculator. The FLSA requires a blended regular rate when you earn two rates in one week.",
    },
  ],
  relatedToolsHeading: "Related Overtime & Pay Calculators",
  relatedTools: [
    "paycheck-calculator",
    "overtime-calculator",
    "weighted-overtime-calculator",
    "time-and-a-half-calculator",
    "kentucky-overtime-calculator",
    "washington-overtime-calculator",
    "nevada-overtime-calculator",
  ],
};
