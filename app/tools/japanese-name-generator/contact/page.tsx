import JapaneseLegalLayout from "../LegalLayout";
import { constructMetadata } from "@/lib/seo";

export const metadata = constructMetadata({
  title: "Contact Japanese Naming Lab",
  description: "Get in touch with our team for support, feedback, or custom Japanese name research requests.",
  path: "/tools/japanese-name-generator/contact",
});

export default function Contact() {
  return (
    <JapaneseLegalLayout title="Contact Japanese Naming Lab">
      <p className="text-xl text-slate-700 leading-relaxed mb-10 font-medium">
        Linguistic precision and cultural authenticity are the pillars of the Utilitymania Japanese Naming Lab. Whether you're a writer, developer, or researcher, our support team is ready to assist with your specific naming requirements.
      </p>
      
      <h2>Linguistic Accuracy & Bug Reporting</h2>
      <p>
        The Japanese language is a complex ecosystem of kanji, hiragana, and katakana. While our algorithms are built on high-precision phonetic databases, linguistic nuances can be vast. If you discover a discrepancy in a kanji meaning, a pronunciation guide error, or a UI bug that prevents you from generating the perfect name, please report it immediately. We prioritize reports that include the specific name and the cultural context involved.
      </p>

      <h2>Why Contact the Naming Lab?</h2>
      <p>
        Whether you have discovered a minor bug in the interface, noticed a potential linguistic discrepancy in our kanji database, or have a creative suggestion for a new naming category—such as historical Heian-era titles, mythical creature monikers, or specialized surnames—your input helps us maintain the standard of excellence that Utilitymania users expect. 
      </p>

      <h2>Support for Creators and Researchers</h2>
      <p>
        Are you a novelist, game developer, or academic researcher using our tools for a professional project? If you have specific questions about the frequency of certain kanji combinations or need assistance with custom name research for a large-scale project, please reach out. We prioritize inquiries that help push the boundaries of how our naming lab can be used for storytelling, cultural education, and world-building.
      </p>
      
      <div className="rounded-[3rem] border border-primary/20 bg-gradient-to-br from-white to-pink-50/30 p-12 text-center mt-12 shadow-2xl shadow-pink-100/50 relative overflow-hidden">
        <div className="absolute -top-10 -left-10 w-40 h-40 bg-primary/5 rounded-full blur-3xl" />
        <h2 className="text-4xl font-black text-primary mb-6 italic tracking-tight">Connect With Us</h2>
        <p className="mb-8 text-slate-600 font-semibold text-lg max-w-xl mx-auto leading-relaxed">
          For all support inquiries, cultural feedback, or partnership requests, please reach out to our engineering and linguistics team via email:
        </p>
        <a 
          href="mailto:sheikhhassaansaeed@gmail.com" 
          className="relative z-10 inline-block rounded-2xl bg-primary px-16 py-6 text-xl font-black uppercase tracking-widest text-white hover:bg-primary/90 transition-all shadow-2xl shadow-primary/30 active:scale-95"
        >
          Email the Lab
        </a>
        <p className="mt-8 text-sm text-slate-400 font-bold uppercase tracking-widest">
          Response Time: Typically within 24-48 business hours
        </p>
      </div>
    </JapaneseLegalLayout>
  );
}
