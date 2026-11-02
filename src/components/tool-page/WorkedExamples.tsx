import { WorkedExamples as WorkedExamplesData } from "@/lib/content/types";

/** Computed examples table. The numbers are produced in code by each tool's data file so they can't drift from the formula. */
export default function WorkedExamples({ data }: { data: WorkedExamplesData }) {
  return (
    <section className="space-y-4">
      <h2 className="text-2xl font-bold text-slate-900">{data.heading}</h2>
      {data.intro && <p className="text-slate-600 leading-relaxed text-[15px]">{data.intro}</p>}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-500 border-collapse">
          <thead>
            <tr className="border-b border-slate-200 text-slate-800 font-bold bg-slate-50">
              {data.columns.map((c) => (
                <th key={c} className="p-3 whitespace-nowrap">{c}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {data.rows.map((row, i) => (
              <tr key={i}>
                {row.map((cell, j) => (
                  <td key={j} className={`p-3 whitespace-nowrap ${j === 0 ? "font-semibold text-slate-700" : "font-mono"}`}>{cell}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {data.note && <p className="text-xs text-slate-400 leading-relaxed">{data.note}</p>}
    </section>
  );
}
