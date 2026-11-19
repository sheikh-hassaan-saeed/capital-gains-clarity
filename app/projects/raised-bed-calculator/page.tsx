import { constructMetadata } from "@/lib/seo";
import RaisedBedProjectClient from "./RaisedBedProjectClient";

export const metadata = constructMetadata({
  title: "Raised Bed Soil Planner – Topsoil, Compost & Mel's Mix",
  description:
    "Plan soil for raised garden beds. Calculates custom soil blends (topsoil, compost, vermiculite) and surface mulch with a complete ingredient shopping list.",
  path: "/projects/raised-bed-calculator",
});

export default function RaisedBedProjectPage() {
  return (
    <main className="bg-[#f8fafc] min-h-screen">
      <div className="container mx-auto max-w-4xl px-4 pt-10 pb-4">
        <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
          Integrated Project Planner
        </span>
        <h1 className="text-3xl font-extrabold text-slate-900 mt-2">
          Raised Bed &amp; Garden Soil <span className="text-emerald-700">Planner</span>
        </h1>
        <p className="text-sm text-slate-600 mt-1 max-w-2xl">
          Calculate the exact recipe mix of topsoil, compost, and amendments needed to fill your raised garden beds.
        </p>
      </div>
      <RaisedBedProjectClient />
    </main>
  );
}
