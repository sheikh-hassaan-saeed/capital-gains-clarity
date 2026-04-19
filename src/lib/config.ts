import { blogPosts as taxPosts } from "./blogData";

export const TOOLS = [
  {
    name: "Fraction to Percentage Calculator",
    slug: "fraction-to-percentage-calculator",
    path: "/tools/fraction-to-percentage-calculator",
    description: "Convert any fraction to a percentage instantly with step-by-step logic.",
  },
];

// Combine math guides and tax blogs for the registry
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

export const TAX_BLOG_POSTS = taxPosts.map(post => ({
  title: post.title,
  slug: post.slug,
  path: `/blog/${post.slug}`,
}));

export const ALL_BLOG_POSTS = [...MATH_BLOG_POSTS, ...TAX_BLOG_POSTS];
