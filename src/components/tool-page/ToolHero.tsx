import { AccentColor } from "@/lib/content/types";
import { ACCENT_STYLES } from "@/lib/content/accent-colors";

interface ToolHeroProps {
  badge: string;
  titleMain: string;
  titleHighlight: string;
  subtitle: string;
  accentColor: AccentColor;
}

export default function ToolHero({ badge, titleMain, titleHighlight, subtitle, accentColor }: ToolHeroProps) {
  const styles = ACCENT_STYLES[accentColor];
  return (
    <div className="container mx-auto max-w-5xl px-4 pt-12 pb-2 text-center space-y-4">
      <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full ${styles.badgeBg} border ${styles.badgeBorder} ${styles.badgeText} text-xs font-bold uppercase tracking-widest`}>
        {badge}
      </div>
      <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-slate-900">
        {titleMain} <span className={styles.titleText}>{titleHighlight}</span>
      </h1>
      <p className="text-lg text-slate-500 max-w-2xl mx-auto">{subtitle}</p>
    </div>
  );
}
