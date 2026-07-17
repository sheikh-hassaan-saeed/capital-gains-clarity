import { CommonMistake } from "@/lib/content/types";

interface CommonMistakesProps {
  mistakes: CommonMistake[];
  heading?: string;
}

/**
 * Renders the `common-mistakes` blueprint section (content-blueprint.md),
 * unbuilt in Phase 2 because no tool had real content for it yet. Built in
 * Phase 4 once the AI silo's 3 existing tools each had genuine,
 * non-generic mistakes to document — see architecture/ai-silo-blueprint.md.
 */
export default function CommonMistakes({ mistakes, heading = "Common Mistakes" }: CommonMistakesProps) {
  if (mistakes.length === 0) return null;
  return (
    <section className="space-y-4">
      <h2 className="text-2xl font-bold text-slate-900">{heading}</h2>
      <ul className="space-y-4">
        {mistakes.map((m) => (
          <li key={m.mistake} className="bg-white border border-slate-100 rounded-2xl p-6">
            <p className="font-bold text-slate-800 text-sm mb-1">❌ {m.mistake}</p>
            <p className="text-slate-500 text-sm leading-relaxed">{m.detail}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
