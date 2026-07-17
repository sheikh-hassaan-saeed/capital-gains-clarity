import Link from "next/link";
import { AccentColor } from "@/lib/content/types";
import { ACCENT_STYLES } from "@/lib/content/accent-colors";
import { LinkCard } from "@/lib/content/relations";

interface RelatedContentProps {
  heading: string;
  cards: LinkCard[];
  accentColor: AccentColor;
}

export default function RelatedContent({ heading, cards, accentColor }: RelatedContentProps) {
  if (cards.length === 0) return null;
  const styles = ACCENT_STYLES[accentColor];
  return (
    <section className="bg-slate-50 border border-slate-100 rounded-3xl p-8">
      <h2 className="text-lg font-bold text-slate-800 mb-4">{heading}</h2>
      <div className="grid sm:grid-cols-3 gap-4">
        {cards.map((card) => (
          <Link
            key={card.path}
            href={card.path}
            className={`bg-white border border-slate-100 ${styles.hoverBorder} rounded-2xl p-5 transition-colors group`}
          >
            <p className={`font-semibold text-slate-800 ${styles.hoverText} text-sm mb-1`}>{card.name}</p>
            <p className="text-slate-400 text-xs line-clamp-2">{card.description}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
