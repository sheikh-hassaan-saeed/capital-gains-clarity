import { constructMetadata } from "@/lib/seo";
import NewLawnProjectClient from "./NewLawnProjectClient";

export const metadata = constructMetadata({
  title: "New Lawn Project Planner – Topsoil, Sod, Seed & Fertilizer",
  description:
    "Plan your new lawn installation from bare dirt to green turf. Calculates topsoil amending layers, starter fertilizer, sod pallets, and grass seed with a printable shopping list.",
  path: "/projects/new-lawn-calculator",
});

export default function NewLawnProjectPage() {
  return (
    <main className="bg-[#f8fafc] min-h-screen">
      <div className="container mx-auto max-w-4xl px-4 pt-10 pb-4">
        <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
          Integrated Project Planner
        </span>
        <h1 className="text-3xl font-extrabold text-slate-900 mt-2">
          New Lawn Project <span className="text-emerald-700">Planner</span>
        </h1>
        <p className="text-sm text-slate-600 mt-1 max-w-2xl">
          Compare sod versus seed and calculate the topsoil, fertilizer, and turfgrass materials needed to establish a healthy lawn.
        </p>
      </div>
      <NewLawnProjectClient />
    </main>
  );
}
