import { constructMetadata } from "@/lib/seo";
import PatioProjectClient from "./PatioProjectClient";

export const metadata = constructMetadata({
  title: "Patio Project Planner – Pavers, Base Gravel, Sand & Supplies",
  description:
    "Plan your entire patio build in one step. Calculates excavation, base gravel, screed sand, pavers, polymeric sand, and edge restraints with a printable shopping list.",
  path: "/projects/patio-calculator",
});

export default function PatioProjectPage() {
  return (
    <main className="bg-[#f8fafc] min-h-screen">
      <div className="container mx-auto max-w-4xl px-4 pt-10 pb-4">
        <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
          Integrated Project Planner
        </span>
        <h1 className="text-3xl font-extrabold text-slate-900 mt-2">
          Patio Project <span className="text-emerald-700">Planner</span>
        </h1>
        <p className="text-sm text-slate-600 mt-1 max-w-2xl">
          Everything you need to build an interlocking concrete paver patio, consolidated into one master material shopping list.
        </p>
      </div>
      <PatioProjectClient />
    </main>
  );
}
