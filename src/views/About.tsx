"use client";

import { usePathname } from 'next/navigation';

export default function About() {
  const pathname = usePathname();
  const isFraction = pathname?.includes("fraction");

  const fractionAbout = (
    <div className="space-y-6 text-sm leading-relaxed text-slate-600">
      <p>
        Utilitymania’s mission is to provide transparent, easy-to-use mathematical conversion tools for students and professionals.
      </p>
      <p>
        We built this platform to demystify complex calculations like fraction to percentage conversions so you can solve problems and plan your academic or professional projects with confidence.
      </p>
      <p>
        Whether you're calculating grades, analyzing data sets, or working through engineering ratios, knowing your conversion results accurately allows you to work smarter. Designed with clarity and simplicity in mind, our tools rely on precision-engineered logic to handle everything from simple ratios to complex repeating decimals.
      </p>
    </div>
  );

  const taxAbout = (
    <div className="space-y-6 text-sm leading-relaxed text-slate-600">
      <p>
        Capital Gains Clarity was established to simplify the complex world of tax planning for New Jersey and US federal tax seasons.
      </p>
      <p>
        Our tools are designed to help investors and homeowners estimate their potential tax liabilities with confidence, providing a clear path to financial planning.
      </p>
    </div>
  );

  return (
    <main className="mx-auto max-w-3xl w-full px-4 py-16 text-left">
      <h1 className="text-3xl font-bold text-[#1a1a2e] mb-8">About Us</h1>
      {isFraction ? fractionAbout : taxAbout}
    </main>
  );
}
