import { AccentColor, Formula } from "@/lib/content/types";
import { ACCENT_STYLES } from "@/lib/content/accent-colors";

interface FormulaBlockProps {
  formulas: Formula[];
  accentColor: AccentColor;
}

export default function FormulaBlock({ formulas, accentColor }: FormulaBlockProps) {
  if (formulas.length === 0) return null;
  const styles = ACCENT_STYLES[accentColor];
  const gridClass = formulas.length === 1 ? "" : formulas.length >= 3 ? "grid md:grid-cols-3 gap-5" : "grid md:grid-cols-2 gap-5";
  return (
    <section className="space-y-6">
      <h2 className="text-2xl font-bold text-slate-900">{formulas[0].label}</h2>
      <div className={gridClass}>
        {formulas.map((formula, i) => (
          <div key={i} className="bg-white border border-slate-100 rounded-2xl p-6">
            {formula.title && <h3 className="font-bold text-slate-800 mb-1">{formula.title}</h3>}
            <code className={`block ${styles.codeText} font-mono text-sm mb-3 ${styles.codeBg} px-3 py-1.5 rounded-lg`}>
              {formula.expression}
            </code>
            {formula.example && (
              <p className="text-slate-500 text-xs leading-relaxed">{formula.example}</p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
