import Link from "next/link";
import { ArrowLeft, Landmark, Zap, Users } from "lucide-react";
import { constructMetadata } from "@/lib/seo";

export const metadata = constructMetadata({
  title: "About Our Chronological Age Tool",
  description: "Learn about the precision engineering and clinical logic behind our professional age calculation suite.",
  path: "/tools/chronological-age-calculator/about",
});

export default function AboutUs() {
  const toolBase = "/tools/chronological-age-calculator";
  
  return (
    <main className="min-h-screen pb-20 pt-16 md:pt-24 text-left">
      <div className="container max-w-4xl px-4">
        <Link 
          href={toolBase} 
          className="inline-flex items-center gap-2 text-sm font-bold text-primary hover:gap-3 transition-all mb-8"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Tool
        </Link>
        
        <header className="mb-16">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-foreground leading-tight mb-6">
            Building Precision for<br /><span className="text-primary-glow">Life's Milestones.</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Utilitymania is a digital workshop dedicated to building high-authority math and cultural tools that help people navigate complex data with ease.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-20">
          <div className="p-8 rounded-[2.5rem] bg-indigo-50 border border-indigo-100 flex flex-col justify-between">
            <Landmark className="h-8 w-8 text-indigo-600 mb-6" />
            <div>
              <h3 className="text-xl font-bold text-indigo-900 mb-2">Our Mission</h3>
              <p className="text-sm text-indigo-700/80 leading-relaxed">
                To bridge the gap between complex Gregorian algorithms and simple, beautiful user experiences.
              </p>
            </div>
          </div>
          <div className="p-8 rounded-[2.5rem] bg-purple-50 border border-purple-100 flex flex-col justify-between">
            <Zap className="h-8 w-8 text-purple-600 mb-6" />
            <div>
              <h3 className="text-xl font-bold text-purple-900 mb-2">Technical Authority</h3>
              <p className="text-sm text-purple-700/80 leading-relaxed">
                We use 99.9% accurate ISO calendar logic to ensure our tools are reliable for SLPs, educators, and historians.
              </p>
            </div>
          </div>
        </div>

        <section className="prose prose-slate max-w-none text-slate-600 leading-relaxed font-medium space-y-12">
          <div className="space-y-6">
            <h2 className="text-3xl font-black text-slate-900 tracking-tight">The Science of Chronological Precision</h2>
            <p>
              At first glance, calculating chronological age seems like a trivial task of subtraction. However, anyone who has worked in clinical or educational settings knows that precision isn't just a goal—it is a requirement. When you encounter complex variables like leap years, the "borrowing method" for days and months, or the high-stakes calculations required for premature infants, manual errors become a significant risk.
            </p>
            <p>
              We built this tool after seeing how frequent math errors could ripple through clinical reports, potentially affecting a child's eligibility for specialized services. Our engine utilizes high-fidelity Gregorian algorithms to ensure that every result is 100% accurate, providing clinicians and researchers with the peace of mind they need to focus on their assessments rather than their arithmetic.
            </p>
          </div>

          <div className="space-y-6">
            <h2 className="text-3xl font-black text-slate-900 tracking-tight">Clinical Authority: Corrected Age Logic</h2>
            <p>
              One of the most critical features of our platform is the advanced handling of <strong>Corrected Age</strong> for premature babies. Following pediatric guidelines, our tool accounts for gestational age, allowing parents and medical professionals to track development milestones based on a baby's due date rather than their birth date. This specialized logic is essential for ensuring that early intervention programs are appropriately tailored to a child's biological development.
            </p>
          </div>

          <div className="space-y-6">
            <h2 className="text-3xl font-black text-slate-900 tracking-tight">The UtilityMania Philosophy</h2>
            <p>
              Our "Aura Edition" represents our broader commitment to blending heavy-duty mathematical precision with a calm, focused aesthetic. We believe that tools should not only be accurate—they should be a joy to use. By removing the cognitive load of complex calculations, we empower our users to make better, data-driven decisions.
            </p>
            <p>
              UtilityMania is an independent project dedicated to the democratization of precision software. We are constantly expanding into new domains, from cultural naming generators to complex financial modeling, all while maintaining the same "privacy-first" and "free-for-all" ethos that started it all.
            </p>
          </div>
        </section>

        <div className="mt-24 p-12 rounded-[3rem] bg-slate-900 text-center relative overflow-hidden">
          <div className="relative z-10">
            <h3 className="text-white text-2xl font-bold mb-4">Join our community.</h3>
            <p className="text-slate-400 mb-8 max-w-sm mx-auto">Help us refine the next generation of precision utility tools.</p>
            <Link href={toolBase}>
              <button className="bg-white text-slate-900 px-8 py-3 rounded-full font-bold text-sm hover:scale-105 active:scale-95 transition-all">
                Back to Calculator
              </button>
            </Link>
          </div>
          {/* Subtle noise/gradient background would go here */}
        </div>
      </div>
    </main>
  );
}
