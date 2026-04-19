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

export const TAX_BLOG_POSTS = taxPosts.map(post => ({
  title: post.title,
  slug: post.slug,
  path: `/blog/${post.slug}`,
}));

export const ALL_BLOG_POSTS = [...MATH_BLOG_POSTS, ...JAPANESE_BLOG_POSTS, ...TAX_BLOG_POSTS];
