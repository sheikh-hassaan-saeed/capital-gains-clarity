"use client";

import { usePathname } from 'next/navigation';

export default function About() {
  const pathname = usePathname();
  const isFraction = pathname?.includes("fraction");

  return (
    <main className="mx-auto max-w-3xl w-full px-4 py-16 text-left">
      <h1 className="text-3xl font-bold text-[#1a1a2e] mb-8 tracking-tight">About Utilitymania</h1>
      
      <div className="space-y-8 text-sm leading-relaxed text-slate-600">
        <p>
          Utilitymania is a high-precision suite of digital tools designed to simplify complex calculations across finance, medicine, and everyday math. We believe that professional-grade utilities should be fast, free, and accessible to everyone.
        </p>
        
        <p>
          Our mission is to provide transparent, easy-to-use tools that empower students, professionals, and investors to make informed decisions with data-driven confidence.
        </p>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-[#1a1a2e]">Our Engineering Philosophy</h2>
          <p>
            Every tool in the Utilitymania ecosystem is built on a foundation of precision-engineered logic. Whether it's our clinical calculators for medical professionals or our SaaS unit economics dashboard for founders, we prioritize accuracy and speed.
          </p>
        </section>

        <section className="space-y-3 border-t border-slate-100 pt-8">
          <h2 className="text-lg font-bold text-[#1a1a2e]">Contact Us</h2>
          <p>
            We are constantly improving our tools. If you have feedback or suggestions for new features, please <a href="mailto:sheikhhassaansaeed@gmail.com" className="text-primary font-bold hover:underline">email us</a>.
          </p>
        </section>
      </div>
    </main>
  );
}
