import { AccentColor, HowToStep } from "@/lib/content/types";
import { ACCENT_STYLES } from "@/lib/content/accent-colors";

interface HowToUseProps {
  steps: HowToStep[];
  accentColor: AccentColor;
  heading?: string;
}

export default function HowToUse({ steps, accentColor, heading = "How to Use This Calculator" }: HowToUseProps) {
  if (steps.length === 0) return null;
  const styles = ACCENT_STYLES[accentColor];
  return (
    <section className="space-y-5">
      <h2 className="text-2xl font-bold text-slate-900">{heading}</h2>
      <div className="space-y-3">
        {steps.map((item) => (
          <div key={item.step} className="flex gap-4 bg-white border border-slate-100 rounded-2xl p-5">
            <div className={`w-1.5 shrink-0 rounded-full ${styles.bullet} self-stretch`} />
            <div>
              <p className="font-bold text-slate-800 text-sm mb-1">{item.step}</p>
              <p className="text-slate-500 text-sm leading-relaxed">{item.detail}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
