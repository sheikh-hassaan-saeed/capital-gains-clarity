import { Comparison } from "../types";

export const biweeklyVsSemimonthlyPay: Comparison = {
  type: "comparison",
  slug: "biweekly-vs-semimonthly-pay",
  path: "/comparisons/biweekly-vs-semimonthly-pay",
  title: "Biweekly vs Semimonthly Pay: What's the Difference? (2026)",
  description: "A $52,000 salary is $2,000 x 26 cheques biweekly or $2,166.67 x 24 semimonthly. Same annual pay, different cheque size — plus two three-paycheque months.",
  category: "tax",
  subjects: ["Biweekly pay", "Semimonthly pay"],
  intro: "Biweekly and semimonthly sound almost identical, and they pay the same annual salary — but they slice it differently. Biweekly pays every two weeks, 26 cheques a year, and gives you two months with three cheques. Semimonthly pays twice a month on fixed dates, 24 cheques a year, and never gives you a third. The confusion between 26 and 24 is the whole story, and it is why hourly workers almost never get semimonthly pay.",
  rows: [
    {
      criterion: "Cheques per year",
      values: { "Biweekly pay": "26", "Semimonthly pay": "24" },
    },
    {
      criterion: "Cheque size on a $52,000 salary",
      values: { "Biweekly pay": "$2,000 ($52,000 / 26)", "Semimonthly pay": "$2,166.67 ($52,000 / 24)" },
      note: "Semimonthly cheques are bigger because there are fewer of them — $166.67 more per cheque on this salary.",
    },
    {
      criterion: "Annual total on a $52,000 salary",
      values: { "Biweekly pay": "$52,000", "Semimonthly pay": "$52,000" },
      note: "Identical. A bigger cheque is not a raise; it is the same salary cut into fewer pieces.",
    },
    {
      criterion: "Pay dates",
      values: { "Biweekly pay": "Every two weeks, always the same weekday", "Semimonthly pay": "Fixed calendar dates, usually the 15th and the last day of the month" },
      note: "Semimonthly paydays fall on different weekdays from month to month; biweekly paydays never move.",
    },
    {
      criterion: "Three-paycheque months",
      values: { "Biweekly pay": "Two months a year have three cheques", "Semimonthly pay": "Never — exactly two cheques every month" },
      note: "26 cheques over 12 months means two months get an extra one. Those extra cheques are $2,000 each on a $52,000 salary — $4,000 across the two months — but they are part of the $52,000, not on top of it.",
    },
    {
      criterion: "Hourly workers",
      values: { "Biweekly pay": "Even 14-day periods (usually 80 hours) — gross is stable", "Semimonthly pay": "Uneven 15- and 16-day periods — gross swings between cheques" },
      note: "A 16-day period with 12 weekdays is 96 hours ($1,920 at $20/hr); a 15-day period with 10 weekdays is 80 hours ($1,600) — a $320 swing at the same rate. That is why hourly jobs are usually weekly or biweekly, not semimonthly.",
    },
    {
      criterion: "Overtime",
      values: { "Biweekly pay": "Each cheque is exactly two workweeks, so overtime lines up neatly", "Semimonthly pay": "Pay periods split workweeks, so overtime is still computed per 7-day workweek, not per pay period" },
      note: "The FLSA workweek is 7 consecutive days. A semimonthly period that starts mid-week has to be split across two workweeks to work out overtime.",
    },
  ],
  sections: [
    {
      heading: "The one-line distinction",
      paragraphs: [
        "Biweekly pays by the week: every two weeks, 26 times a year. Semimonthly pays by the calendar: twice a month, 24 times a year. That is the whole distinction, and every other difference follows from it.",
        "On a $52,000 salary the arithmetic is $52,000 / 26 = $2,000 per biweekly cheque, against $52,000 / 24 = $2,166.67 per semimonthly cheque. The semimonthly cheque is $166.67 bigger, which feels like a raise until you count the cheques: 26 x $2,000 is $52,000, and 24 x $2,166.67 is $52,000. The annual total is identical either way, so neither schedule pays more — they just hand you the money in different-sized pieces.",
        "The paydays behave differently too. Biweekly pay always lands on the same weekday — every other Friday, say — so you always know when it is coming. Semimonthly pay lands on fixed dates, usually the 15th and the last day of the month, so the weekday drifts: the 15th is a Monday one month and a Thursday the next, and a payday that falls on a weekend or holiday is usually moved to the working day before it.",
      ],
    },
    {
      heading: "The three-paycheque months",
      paragraphs: [
        "The feature people notice most about biweekly pay is the three-paycheque month. Because 26 cheques fall across 12 months, two months in most years contain three paydays instead of two. On a $52,000 salary each of those extra cheques is $2,000, so those two months bring in $6,000 instead of $4,000.",
        "It is tempting to treat that as bonus money, and it is the classic budgeting trap of biweekly pay. It is not extra pay: the $4,000 of extra cheques across the year is already inside the $52,000, and the other ten months are $2,000 each. The usual advice is to budget on two cheques a month and treat the two third cheques as windfalls for savings or debt — which works precisely because the money was always yours.",
        "Semimonthly pay never has a third cheque. Every month is exactly two cheques of $2,166.67, which is $4,333.33 a month, every month. That regularity is why salaried employers like it: monthly budgeting, rent and bills line up with a fixed twice-monthly rhythm, and payroll runs on the same two dates all year.",
      ],
    },
    {
      heading: "Why hourly workers rarely get semimonthly pay",
      paragraphs: [
        "Semimonthly pay periods are uneven. The first half of a month runs from the 1st to the 15th — 15 days — and the second half runs from the 16th to the end, which is 16 days in a 31-day month, 15 in a 30-day month, and 13 in February. The number of weekdays inside each period moves around too, so the hours in a period move with it.",
        "At $20 an hour, a 16-day period that happens to contain 12 weekdays is 96 hours of work, or $1,920 gross. A 15-day period with only 10 weekdays is 80 hours, or $1,600 gross. Same hourly rate, same job, a $320 swing between consecutive cheques — and the worker did nothing different. Salaried staff never see this, because their cheque is fixed whatever the calendar does.",
        "That swing is why hourly jobs are usually paid weekly or biweekly instead. A biweekly period is always 14 days and almost always 10 weekdays, so gross pay is stable from cheque to cheque. Semimonthly pay is a salaried schedule, and putting hourly staff on it creates paydays that look wrong even when the maths is right. If you are hourly and want to see what each schedule does to your take-home, the Paycheck Calculator (/tools/paycheck-calculator) and the Salary to Hourly Calculator (/tools/salary-to-hourly-calculator) both work from your actual hours.",
      ],
    },
    {
      heading: "Overtime still runs on the week",
      paragraphs: [
        "One thing the pay schedule does not change is overtime. Federal law computes overtime on a 7-day workweek, not on a pay period. On biweekly pay that is easy, because each cheque is exactly two workweeks. On semimonthly pay the period starts and ends in the middle of workweeks, so payroll has to split each period across the workweeks it touches and work out overtime week by week.",
        "That is an administrative cost, not a legal problem, and it is another reason employers keep hourly staff off semimonthly schedules. The worker's overtime entitlement is the same either way: 1.5x for hours worked over 40 in a workweek. What changes is only how often the money arrives and how much is in each envelope.",
        "Keep this page distinct from the weekly-versus-biweekly comparison: that one is about how often you are paid within a month, while this one is about the 26-versus-24 confusion — two schedules that look the same on a calendar and pay the same salary, but hand you different amounts on different days.",
      ],
    },
  ],
  faqs: [
    { q: "Do I earn more on semimonthly pay because the cheques are bigger?", a: "No. On a $52,000 salary, biweekly pays $2,000 x 26 cheques = $52,000, and semimonthly pays $2,166.67 x 24 cheques = $52,000. The semimonthly cheque is $166.67 bigger only because there are two fewer cheques a year. Same salary, different slicing." },
    { q: "How do the three-paycheque months work on biweekly pay?", a: "26 cheques across 12 months means two months a year have three paydays instead of two. On a $52,000 salary each extra cheque is $2,000, so those months bring in $6,000 instead of $4,000. It is not extra pay — it is part of the $52,000 — so the usual advice is to budget on two cheques a month and treat the third as a windfall for savings or debt." },
    { q: "Why is my semimonthly cheque different every time if I am paid hourly?", a: "Because the periods are uneven. A 16-day period with 12 weekdays is 96 hours — $1,920 at $20 an hour — while a 15-day period with 10 weekdays is 80 hours, or $1,600. That is a $320 swing at the same rate, caused by the calendar, not by your hours. Salaried staff never see this because their cheque is fixed." },
    { q: "Which is better, biweekly or semimonthly?", a: "It depends on what you value. Biweekly gives you two three-paycheque months a year, a stable payday weekday, and steady gross pay if you are hourly. Semimonthly gives you a fixed twice-a-month rhythm that lines up neatly with monthly bills and never surprises you with a third cheque. Neither pays more over the year." },
    { q: "Does overtime work differently on semimonthly pay?", a: "No — overtime is computed per 7-day workweek under the FLSA, whatever the pay schedule. The difference is administrative: a biweekly cheque is exactly two workweeks, while a semimonthly period splits workweeks, so payroll has to divide the period across the workweeks it touches. Your entitlement — 1.5x over 40 hours worked in a week — is the same." },
    { q: "Can my employer switch me from biweekly to semimonthly?", a: "Usually yes, with advance notice — pay frequency is generally the employer's choice, within state payday laws that set how often workers must be paid. The switch does not change your annual salary, but it does change your cheque size (from $2,000 to $2,166.67 on a $52,000 salary) and removes the three-paycheque months, so check your state rules and your budget before it happens." },
  ],
  relatedTools: ["paycheck-calculator", "salary-to-hourly-calculator"],
};
