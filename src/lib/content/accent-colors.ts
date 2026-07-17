import { AccentColor } from "./types";

/**
 * Tailwind v3 scans source files for literal class strings, so accent classes
 * must be spelled out in full here — `bg-${color}-50` would silently get
 * purged from the production build.
 */
interface AccentClasses {
  /** Hero badge pill. */
  badgeBg: string;
  badgeBorder: string;
  badgeText: string;
  /** How-to-use step bullet. */
  bullet: string;
  /** Formula code block. */
  codeBg: string;
  codeText: string;
  /** Hover border on related-content cards, and the highlighted part of the H1. */
  hoverBorder: string;
  hoverText: string;
  titleText: string;
}

export const ACCENT_STYLES: Record<AccentColor, AccentClasses> = {
  purple: { badgeBg: "bg-purple-50", badgeBorder: "border-purple-100", badgeText: "text-purple-600", bullet: "bg-purple-400", codeBg: "bg-purple-50", codeText: "text-purple-600", hoverBorder: "hover:border-purple-200", hoverText: "group-hover:text-purple-600", titleText: "text-purple-600" },
  indigo: { badgeBg: "bg-indigo-50", badgeBorder: "border-indigo-100", badgeText: "text-indigo-600", bullet: "bg-indigo-400", codeBg: "bg-indigo-50", codeText: "text-indigo-600", hoverBorder: "hover:border-indigo-200", hoverText: "group-hover:text-indigo-600", titleText: "text-indigo-600" },
  pink: { badgeBg: "bg-pink-50", badgeBorder: "border-pink-100", badgeText: "text-pink-600", bullet: "bg-pink-400", codeBg: "bg-pink-50", codeText: "text-pink-600", hoverBorder: "hover:border-pink-200", hoverText: "group-hover:text-pink-600", titleText: "text-pink-600" },
  amber: { badgeBg: "bg-amber-50", badgeBorder: "border-amber-100", badgeText: "text-amber-600", bullet: "bg-amber-400", codeBg: "bg-amber-50", codeText: "text-amber-600", hoverBorder: "hover:border-amber-200", hoverText: "group-hover:text-amber-600", titleText: "text-amber-600" },
  rose: { badgeBg: "bg-rose-50", badgeBorder: "border-rose-100", badgeText: "text-rose-600", bullet: "bg-rose-400", codeBg: "bg-rose-50", codeText: "text-rose-600", hoverBorder: "hover:border-rose-200", hoverText: "group-hover:text-rose-600", titleText: "text-rose-600" },
  violet: { badgeBg: "bg-violet-50", badgeBorder: "border-violet-100", badgeText: "text-violet-600", bullet: "bg-violet-400", codeBg: "bg-violet-50", codeText: "text-violet-600", hoverBorder: "hover:border-violet-200", hoverText: "group-hover:text-violet-600", titleText: "text-violet-600" },
  teal: { badgeBg: "bg-teal-50", badgeBorder: "border-teal-100", badgeText: "text-teal-600", bullet: "bg-teal-400", codeBg: "bg-teal-50", codeText: "text-teal-600", hoverBorder: "hover:border-teal-200", hoverText: "group-hover:text-teal-600", titleText: "text-teal-600" },
  yellow: { badgeBg: "bg-yellow-50", badgeBorder: "border-yellow-200", badgeText: "text-yellow-700", bullet: "bg-yellow-400", codeBg: "bg-yellow-50", codeText: "text-yellow-700", hoverBorder: "hover:border-yellow-200", hoverText: "group-hover:text-yellow-600", titleText: "text-yellow-600" },
  orange: { badgeBg: "bg-orange-50", badgeBorder: "border-orange-100", badgeText: "text-orange-600", bullet: "bg-orange-400", codeBg: "bg-orange-50", codeText: "text-orange-600", hoverBorder: "hover:border-orange-200", hoverText: "group-hover:text-orange-600", titleText: "text-orange-600" },
  emerald: { badgeBg: "bg-emerald-50", badgeBorder: "border-emerald-100", badgeText: "text-emerald-600", bullet: "bg-emerald-400", codeBg: "bg-emerald-50", codeText: "text-emerald-600", hoverBorder: "hover:border-emerald-200", hoverText: "group-hover:text-emerald-600", titleText: "text-emerald-600" },
  fuchsia: { badgeBg: "bg-fuchsia-50", badgeBorder: "border-fuchsia-100", badgeText: "text-fuchsia-600", bullet: "bg-fuchsia-400", codeBg: "bg-fuchsia-50", codeText: "text-fuchsia-600", hoverBorder: "hover:border-fuchsia-200", hoverText: "group-hover:text-fuchsia-600", titleText: "text-fuchsia-600" },
  sky: { badgeBg: "bg-sky-50", badgeBorder: "border-sky-100", badgeText: "text-sky-600", bullet: "bg-sky-400", codeBg: "bg-sky-50", codeText: "text-sky-600", hoverBorder: "hover:border-sky-200", hoverText: "group-hover:text-sky-600", titleText: "text-sky-600" },
  cyan: { badgeBg: "bg-cyan-50", badgeBorder: "border-cyan-100", badgeText: "text-cyan-600", bullet: "bg-cyan-400", codeBg: "bg-cyan-50", codeText: "text-cyan-600", hoverBorder: "hover:border-cyan-200", hoverText: "group-hover:text-cyan-600", titleText: "text-cyan-600" },
  lime: { badgeBg: "bg-lime-50", badgeBorder: "border-lime-200", badgeText: "text-lime-700", bullet: "bg-lime-400", codeBg: "bg-lime-50", codeText: "text-lime-700", hoverBorder: "hover:border-lime-200", hoverText: "group-hover:text-lime-600", titleText: "text-lime-600" },
  blue: { badgeBg: "bg-blue-50", badgeBorder: "border-blue-100", badgeText: "text-blue-600", bullet: "bg-blue-400", codeBg: "bg-blue-50", codeText: "text-blue-600", hoverBorder: "hover:border-blue-200", hoverText: "group-hover:text-blue-600", titleText: "text-blue-600" },
};
