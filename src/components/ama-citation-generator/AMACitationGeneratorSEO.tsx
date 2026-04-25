"use client";

import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { FileText, BookOpen, Globe, CheckCircle, Smartphone, Zap, ShieldCheck } from "lucide-react";
import Link from "next/link";

export function AMACitationGeneratorSEO() {
  return (
    <div className="mt-20 space-y-24 max-w-5xl mx-auto pb-20 px-4">
      
      {/* Section 1: The Primary Hero Content (Targeting Volume) */}
      <section className="space-y-8 text-left">
        <div className="space-y-4">
          <h2 className="text-3xl md:text-4xl font-medium text-[#1E3A8A]">AMA Citation Generator: Free 11th Edition Reference Maker</h2>
          <p className="text-[#334155] text-lg leading-relaxed font-medium">
            Stop struggling with manual AMA formatting. Our AMA citation maker is built for medical students and researchers who need an AMA citation machine that is fast, free, and accurate. Whether you need a citation ama generator for a journal or a cite ama tool for a website, UtilityMania has you covered.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { icon: <Zap />, title: "AMA Citation Format", desc: "Instantly convert raw data into precise AMA bibliography generator results." },
            { icon: <CheckCircle />, title: "Best AMA Citation Generator", desc: "Recognized as a top-tier alternative to Zotero and EasyBib AMA." },
            { icon: <Smartphone />, title: "Mobile Optimized", desc: "Access the AMA citation creator on any device—tablet, phone, or desktop." }
          ].map((item, i) => (
            <div key={i} className="p-6 bg-white rounded-2xl border border-[#1E3A8A]/5 shadow-sm space-y-3">
              <div className="text-[#1E3A8A]">{item.icon}</div>
              <h3 className="font-medium text-[#1E3A8A]">{item.title}</h3>
              <p className="text-sm text-[#334155] leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Section 2: Updated Standards (Targeting high-value keywords) */}
      <section className="bg-[#1E3A8A]/5 rounded-[2.5rem] p-10 md:p-16 space-y-10 border border-[#1E3A8A]/10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl font-medium text-[#1E3A8A]">Updated for AMA 11th Edition Citation Standards</h2>
            <p className="text-[#334155] font-medium leading-relaxed">
              Academic standards change. Our tool is a dedicated AMA 11th edition citation generator, ensuring your ama reference generator results match the latest JAMA requirements. Don't risk your ama works cited page with outdated 10th-edition tools.
            </p>
            <ul className="space-y-4">
              {[
                "One-click AMA bibliography generator.",
                "Automatic AMA website citation formatting.",
                "Precise AMA style citation generator for journal DOIs."
              ].map((text, i) => (
                <li key={i} className="flex items-center gap-3 text-[#1E3A8A] font-medium">
                  <ShieldCheck className="w-5 h-5" /> {text}
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-white p-8 rounded-3xl shadow-xl shadow-[#1E3A8A]/5 border border-[#1E3A8A]/5 space-y-4">
            <h4 className="text-sm font-medium uppercase tracking-wider text-[#64748B]">Snippet Preview</h4>
            <div className="p-4 bg-[#F9FAFB] rounded-xl border border-dashed border-[#1E3A8A]/20 font-serif text-sm">
              <p className="text-[#1E3A8A]">Smith JA, Doe JB, Brown P, et al. Title of research. <span className="italic">JAMA</span>. 2026;12(4):120-125. doi:10.1001/jama.2026.001</p>
            </div>
            <p className="text-xs text-[#334155] italic">The basic AMA journal formula used by clinical journals globally.</p>
          </div>
        </div>
      </section>

      {/* Section 3: Educational Guide (Snippet Target) */}
      <section className="space-y-12">
        <div className="text-center space-y-4">
          <h2 className="text-3xl font-medium text-[#1E3A8A]">How to Cite in AMA 11th Edition Style</h2>
          <p className="text-[#334155] max-w-2xl mx-auto font-medium">
            Citing in AMA (American Medical Association) style follows a numerical system. Unlike APA, which uses names, AMA uses superscript numbers in text.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="space-y-6">
            <h3 className="text-xl font-medium text-[#1E3A8A]">Journal & Website Formulas</h3>
            <div className="space-y-4">
              <div className="p-6 bg-white rounded-2xl border border-[#E2E8F0] space-y-2">
                <p className="text-xs uppercase font-medium text-[#334155]">Journal Formula</p>
                <code className="block text-sm text-[#1E3A8A] font-medium leading-relaxed">
                  Author AA, Author BB. Title of article. Abbreviated Journal Title. Year;Volume(Issue):Pages. doi:xxxx
                </code>
              </div>
              <div className="p-6 bg-white rounded-2xl border border-[#E2E8F0] space-y-2">
                <p className="text-xs uppercase font-medium text-[#334155]">Website Formula</p>
                <code className="block text-sm text-[#1E3A8A] font-medium leading-relaxed">
                  Author(s). Page title. Website Name. Published Month Day, Year. Accessed Month Day, Year. URL
                </code>
              </div>
            </div>
          </div>
          <div className="space-y-6">
            <h3 className="text-xl font-medium text-[#1E3A8A]">How to use the AMA Format Generator</h3>
            <ol className="space-y-4">
              {[
                { title: "Select Source", desc: "Choose between Journal, Website, Book, or AI/Preprint." },
                { title: "Enter Data", desc: "Input the DOI, URL, or manual metadata into the ama cite generator." },
                { title: "Generate & Copy", desc: "UtilityMania creates your ama reference—just copy and paste." }
              ].map((step, i) => (
                <li key={i} className="flex gap-4">
                  <div className="w-8 h-8 rounded-full bg-[#1E3A8A] text-white flex items-center justify-center font-medium shrink-0">
                    {i + 1}
                  </div>
                  <div>
                    <h4 className="font-medium text-[#1E3A8A]">{step.title}</h4>
                    <p className="text-sm text-[#334155]">{step.desc}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Section 4: AMA vs Others (Dwell Time) */}
      <section className="space-y-8">
        <h2 className="text-3xl font-medium text-[#1E3A8A] text-center">AMA vs. Other Citation Styles</h2>
        <div className="overflow-x-auto rounded-3xl border border-[#E2E8F0] bg-white shadow-sm">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="bg-[#1E3A8A]/5 border-b border-[#E2E8F0]">
                <th className="p-6 font-medium text-[#1E3A8A]">Feature</th>
                <th className="p-6 font-medium text-[#1E3A8A]">AMA (11th Ed)</th>
                <th className="p-6 font-medium text-[#1E3A8A]">APA (7th Ed)</th>
                <th className="p-6 font-medium text-[#1E3A8A]">MLA (9th Ed)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0]">
              {[
                { f: "Primary Field", ama: "Medicine / Health", apa: "Social Sciences", mla: "Humanities" },
                { f: "In-text Style", ama: "Superscript Numbers", apa: "(Name, Year)", mla: "(Name, Page)" },
                { f: "Reference List", ama: "Numerical Order", apa: "Alphabetical", mla: "Alphabetical" },
                { f: "Journal Titles", ama: "Abbreviated (JAMA)", apa: "Full Name", mla: "Full Name" }
              ].map((row, i) => (
                <tr key={i} className="hover:bg-slate-50 transition-colors">
                  <td className="p-6 font-medium text-[#1E3A8A]">{row.f}</td>
                  <td className="p-6 text-[#334155]">{row.ama}</td>
                  <td className="p-6 text-[#334155]">{row.apa}</td>
                  <td className="p-6 text-[#334155]">{row.mla}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Section 5: The "Competitor Switcher" */}
      <section className="p-10 bg-[#1E3A8A] rounded-[2.5rem] shadow-2xl shadow-[#1E3A8A]/20">
        <div className="space-y-6 text-center text-white">
          <h2 className="text-3xl font-medium mb-4">The Best Free AMA Citation Machine Alternative</h2>
          <p className="text-white/80 max-w-3xl mx-auto font-medium leading-relaxed">
            If you are tired of the ads on EasyBib AMA or the slow load times of a standard citation machine ama, UtilityMania offers a lightweight, high-speed ama citation creator. We provide a "distraction-free" ama reference style experience so you can focus on your research, not the ads.
          </p>
        </div>
      </section>

      {/* Section 6: FAQs (PAA boxes) */}
      <section className="space-y-10">
        <h2 className="text-3xl font-medium text-[#1E3A8A] text-center">Frequently Asked Questions</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <Accordion type="single" collapsible className="w-full">
              {[
                { q: "How do I cite an AI tool like ChatGPT in AMA 11th Edition?", a: "To cite AI-generated content, use the Software or Online Document format. Include the name of the AI (e.g., ChatGPT-4o), the developer (OpenAI), and the date you accessed the result. Example: OpenAI ChatGPT. Response to query on renal dosing. March 2026. https://chat.openai.com." },
                { q: "What do I do if there are more than 6 authors?", a: "Per the 11th Edition, list the first three authors, followed by \"et al.\" Example: Smith JA, Doe JB, Brown P, et al." },
                { q: "Should I use a DOI or a URL?", a: "Always prioritize the DOI (Digital Object Identifier) if available. It is a permanent link and is preferred in clinical journals over a standard website URL." }
              ].map((faq, i) => (
                <AccordionItem key={i} value={`i-${i}`} className="border-b border-[#E2E8F0]">
                  <AccordionTrigger className="text-left text-[#1E3A8A] hover:no-underline font-medium py-6">{faq.q}</AccordionTrigger>
                  <AccordionContent className="text-[#334155] font-medium leading-relaxed pb-6">{faq.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
          <div className="space-y-4">
            <Accordion type="single" collapsible className="w-full">
              {[
                { q: "How are in-text citations formatted?", a: "They should appear as superscript numbers (e.g., This study found a 20% increase in efficacy.¹) placed outside of periods and commas, but inside of colons and semicolons." },
                { q: "What is the AMA citation used for?", a: "AMA style is primarily used in medicine and the biological sciences to provide clear, numerical references for clinical evidence." },
                { q: "AMA Works Cited vs. Reference List: What’s the Difference?", a: "While 'Works Cited' is common in MLA, AMA officially uses a 'Reference List.' However, since many students search for ama works cited, it is important to note they refer to the same numerical list at the end of your paper." }
              ].map((faq, i) => (
                <AccordionItem key={i} value={`j-${i}`} className="border-b border-[#E2E8F0]">
                  <AccordionTrigger className="text-left text-[#1E3A8A] hover:no-underline font-medium py-6">{faq.q}</AccordionTrigger>
                  <AccordionContent className="text-[#334155] font-medium leading-relaxed pb-6">{faq.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      {/* Footer Content Checklist */}
      <footer className="grid grid-cols-1 md:grid-cols-2 gap-12 pt-20 border-t border-[#E2E8F0]">
        <div className="p-8 bg-white rounded-3xl border border-[#1E3A8A]/10 space-y-6">
          <h3 className="text-xl font-medium text-[#1E3A8A]">Reference List Checklist</h3>
          <ul className="space-y-3">
            {[
              "References numbered by order of appearance.",
              "Journal titles abbreviated (NLM standard).",
              "No periods used after author initials."
            ].map((check, i) => (
              <li key={i} className="flex items-center gap-3 text-sm text-[#334155] font-medium">
                <div className="w-5 h-5 rounded border border-[#1E3A8A]/20 flex items-center justify-center text-[#1E3A8A]">✓</div>
                {check}
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col justify-center space-y-6">
          <div className="p-8 bg-[#1E3A8A]/5 rounded-3xl border-2 border-dashed border-[#1E3A8A]/20">
            <p className="text-[#334155] mb-4 font-medium text-lg">Calculating drug doses for clinical research?</p>
            <Link href="/tools/crcl-calculator" className="inline-flex items-center gap-2 text-[#1E3A8A] font-bold hover:underline">
              Check our CrCl Calculator <CheckCircle className="w-4 h-4" />
            </Link>
          </div>
          <p className="text-center text-[#334155] text-sm">
            Need more help? Read our <Link href="/tools/ama-citation-generator/blog/how-to-cite-ama-11th-edition" className="text-[#1E3A8A] hover:underline">Full 11th Edition Manual</Link>.
          </p>
        </div>
      </footer>
    </div>
  );
}
