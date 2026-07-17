import { contextWindowEstimator } from "@/lib/content/tools/context-window-estimator";
import { buildContentMetadata } from "@/lib/content/seo-service";
import ToolPageLayout from "@/components/tool-page/ToolPageLayout";
import ContextWindowClient from "./ContextWindowClient";

export const metadata = buildContentMetadata(contextWindowEstimator);

export default function ContextWindowEstimatorPage() {
  return (
    <ToolPageLayout
      tool={contextWindowEstimator}
      extraContent={
        <>
          {/* How context works */}
          <section className="space-y-6">
            <h2 className="text-2xl font-bold text-slate-900">How Context Windows Work</h2>
            <p className="text-slate-600 leading-relaxed">
              Every request to an LLM API consumes tokens from a fixed budget — the context window. Unlike RAM, this budget resets with each API call. The window holds the entire conversation state: instructions, history, retrieved data, and room for the response.
            </p>
            <div className="grid md:grid-cols-2 gap-5">
              {[
                { title: "System Prompt", desc: "Persistent instructions that define model behavior. Typically 100–1,000 tokens. Counts against the limit on every call." },
                { title: "Chat History", desc: "All prior turns in the conversation. In long sessions this becomes the largest single consumer of context." },
                { title: "RAG / Retrieved Chunks", desc: "Documents injected at retrieval time. Each chunk is typically 200–500 tokens; 10 chunks can consume 5,000+ tokens." },
                { title: "Output Reservation", desc: "Space reserved for the model's response. If the input leaves too little room, the model truncates its output mid-sentence." },
              ].map((item) => (
                <div key={item.title} className="bg-white border border-slate-100 rounded-2xl p-6">
                  <h3 className="font-bold text-slate-800 mb-2">{item.title}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Real-world use cases */}
          <section className="space-y-6">
            <h2 className="text-2xl font-bold text-slate-900">Real-World Use Cases</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm border-collapse bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-100">
                    <th className="text-left px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Use Case</th>
                    <th className="text-left px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Typical Input</th>
                    <th className="text-left px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Recommended Model</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {[
                    { use: "Customer support chatbot", input: "System (500) + 20 turns (3k) + current msg (200)", model: "GPT-4o (128k)" },
                    { use: "RAG over documentation", input: "System (300) + 15 chunks (7.5k) + query (100)", model: "GPT-4o or Claude Sonnet" },
                    { use: "Long document summarizer", input: "100-page PDF ≈ 50k–80k tokens", model: "Claude Opus (200k)" },
                    { use: "Codebase analysis", input: "Multiple files, 50k–200k tokens", model: "Gemini 1.5 Pro (1M)" },
                    { use: "Short chat assistant", input: "System (200) + 5 turns (750) + msg (100)", model: "Any 8k+ model" },
                  ].map((row) => (
                    <tr key={row.use} className="hover:bg-slate-50/50">
                      <td className="px-6 py-4 font-medium text-slate-700">{row.use}</td>
                      <td className="px-6 py-4 font-mono text-slate-500 text-xs">{row.input}</td>
                      <td className="px-6 py-4 text-slate-600">{row.model}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </>
      }
    >
      <div className="container mx-auto max-w-5xl px-4 pt-6 pb-2">
        <div className="bg-violet-50 border border-violet-100 rounded-2xl p-5">
          <p className="text-sm text-violet-800 leading-relaxed">
            <strong>Quick Answer:</strong> A 128k token model (e.g. GPT-4o) can fit roughly 95,000 words of input with a 4,000-token output reserve. A 200k token model (Claude) handles ~148,000 words. RAG applications typically consume 30–50% of available context just on retrieved chunks.
          </p>
        </div>
      </div>

      <ContextWindowClient />
    </ToolPageLayout>
  );
}
