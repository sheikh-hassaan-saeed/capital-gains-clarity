import JapaneseLegalLayout from "../LegalLayout";
import { constructMetadata } from "@/lib/seo";

export const metadata = constructMetadata({
  title: "Contact Japanese Naming Lab",
  description: "Get in touch with our team for support, feedback, or custom Japanese name research requests.",
  path: "/tools/japanese-name-generator/contact",
});

export default function Contact() {
  return (
    <JapaneseLegalLayout title="Contact Us">
      <p className="text-lg text-slate-600 leading-relaxed mb-10 font-medium">
        Have questions, feedback, or need support with our Japanese Name Generator? We'd love to hear from you. Our team is dedicated to providing high-quality, culturally authentic tools, and we take every piece of user feedback seriously as part of our mission to improve the linguistic integrity of our generators.
      </p>
      
      <h2>Why Contact the Naming Lab?</h2>
      <p>
        The nuances of the Japanese language and its deep cultural history are vast. Whether you have discovered a minor bug in the interface, noticed a potential linguistic discrepancy in our kanji database, or have a creative suggestion for a new naming category—such as historical Heian-era titles, mythical creature monikers, or specialized surnames—your input helps us maintain the standard of excellence that Utilitymania users expect. 
      </p>

      <h2>Support for Creators and Researchers</h2>
      <p>
        Are you a novelist, game developer, or academic researcher using our tools for a professional project? If you have specific questions about the frequency of certain kanji combinations or need assistance with custom name research for a large-scale project, please reach out. We prioritize inquiries that help push the boundaries of how our naming lab can be used for storytelling and education.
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
