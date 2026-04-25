import Link from "next/link";
import { ArrowLeft, Landmark, Zap, Users } from "lucide-react";
import { constructMetadata } from "@/lib/seo";

export const metadata = constructMetadata({
  title: "About Our Chronological Age Tool | Utilitymania",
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

        <section className="prose prose-slate max-w-none text-slate-600 leading-relaxed font-medium space-y-8">
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">The Story Behind the Ticker</h2>
          <p>
            Calculating chronological age seems simple until you encounter a leap year or a child born 10 weeks early. We built this tool after seeing manual math errors affect clinical reports.
          </p>
          <p>
            Our "Aura Edition" represents our commitment to blending heavy-duty clinical precision with the calm, focused aesthetic of Zen. We believe that tools should not only be accurate—they should be a joy to use.
          </p>
          <p>
            Utilitymania is a solo project founded in 2024, now expanding into a hub for cultural naming, complex financial math, and clinical calculators.
          </p>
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
