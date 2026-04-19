import { blogPosts as taxPosts } from "./blogData";

export const TOOLS = [
  {
    name: "Fraction to Percentage Calculator",
    slug: "fraction-to-percentage-calculator",
    path: "/tools/fraction-to-percentage-calculator",
    description: "Convert any fraction to a percentage instantly with step-by-step logic.",
  },
  {
    name: "Japanese Name Generator",
    slug: "japanese-name-generator",
    path: "/tools/japanese-name-generator",
    description: "Discover authentic Japanese names with meanings, kanji, and pronunciation guides.",
  },
  {
    name: "Chronological Age Calculator",
    slug: "chronological-age-calculator",
    path: "/tools/chronological-age-calculator",
    description: "Calculate your exact age in years, months, and days with clinical precision.",
  },
  {
    name: "CrCl Calculator",
    slug: "crcl-calculator",
    path: "/tools/crcl-calculator",
    description: "Professional medical calculator for Creatinine Clearance using the Cockcroft-Gault formula.",
  },
];

export const MATH_BLOG_POSTS = [
  {
    title: "How to Turn a Fraction into a Percent",
    slug: "fraction-math",
    path: "/tools/fraction-to-percentage-calculator/blog/fraction-math",
  },
  {
    title: "Percentages in Daily Life",
    slug: "percentages-in-daily-life",
    path: "/tools/fraction-to-percentage-calculator/blog/percentages-in-daily-life",
  },
  {
    title: "How to Convert Mixed Fractions",
    slug: "mixed-fractions",
    path: "/tools/fraction-to-percentage-calculator/blog/mixed-fractions",
  },
  {
    title: "Conversion Cheat Sheet",
    slug: "conversion-cheat-sheet",
    path: "/tools/fraction-to-percentage-calculator/blog/conversion-cheat-sheet",
  },
];

export const JAPANESE_BLOG_POSTS = [
  {
    title: "100+ Best Japanese Girl Names with Meanings",
    slug: "girl-names-meanings",
    path: "/tools/japanese-name-generator/blog/girl-names-meanings",
  },
  {
    title: "Samurai Clan Names: Legendary Families Guide",
    slug: "samurai-clan-guide",
    path: "/tools/japanese-name-generator/blog/samurai-clan-guide",
  },
  {
    title: "Japanese Naming Conventions: Order & Etiquette",
    slug: "naming-conventions",
    path: "/tools/japanese-name-generator/blog/naming-conventions",
  },
  {
    title: "120+ Cool Anime Name Ideas Database",
    slug: "anime-name-guide",
    path: "/tools/japanese-name-generator/blog/anime-name-guide",
  },
];

export const AGE_BLOG_POSTS = [
  {
    title: "How to Calculate Chronological Age for Standardized Testing",
    slug: "how-to-calculate-chronological-age-for-testing",
    path: "/tools/chronological-age-calculator/blog/how-to-calculate-chronological-age-for-testing",
  },
  {
    title: "Corrected Age: Guide for Parents of Premature Babies",
    slug: "corrected-age-for-premature-babies",
    path: "/tools/chronological-age-calculator/blog/corrected-age-for-premature-babies",
  },
  {
    title: "Chronological vs. Biological Age: The Birthday Truth",
    slug: "biological-vs-chronological-age",
    path: "/tools/chronological-age-calculator/blog/biological-vs-chronological-age",
  },
  {
    title: "Beyond the Birthday: Life in Days, Weeks, and Seconds",
    slug: "age-in-days-weeks-seconds",
    path: "/tools/chronological-age-calculator/blog/age-in-days-weeks-seconds",
  },
];

export const CRCL_BLOG_POSTS = [
  {
    title: "How to Calculate Creatinine Clearance: Cockcroft-Gault Guide",
    slug: "cockcroft-gault-guide",
    path: "/tools/crcl-calculator/blog/cockcroft-gault-guide",
  },
  {
    title: "Calculating CrCl in Obese Patients: Using Adjusted Body Weight",
    slug: "crcl-obese-calculator",
    path: "/tools/crcl-calculator/blog/crcl-obese-calculator",
  },
  {
    title: "CrCl vs. eGFR: Clearing the Confusion for Better Clinical Decisions",
    slug: "crcl-vs-egfr",
    path: "/tools/crcl-calculator/blog/crcl-vs-egfr",
  },
  {
    title: "Serum Creatinine False Alarms: 5 Things That Mess With Your Kidney Tests",
    slug: "serum-creatinine-false-alarms",
    path: "/tools/crcl-calculator/blog/serum-creatinine-false-alarms",
  },
];

export const TAX_BLOG_POSTS = taxPosts.map(post => ({
  title: post.title,
  slug: post.slug,
  path: `/blog/${post.slug}`,
}));

export const ALL_BLOG_POSTS = [...MATH_BLOG_POSTS, ...JAPANESE_BLOG_POSTS, ...AGE_BLOG_POSTS, ...CRCL_BLOG_POSTS, ...TAX_BLOG_POSTS];
