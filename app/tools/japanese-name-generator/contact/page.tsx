import JapaneseLegalLayout from "../LegalLayout";
import { constructMetadata } from "@/lib/seo";

export const metadata = constructMetadata({
  title: "Contact Japanese Naming Lab | Utilitymania",
  description: "Get in touch with our team for support, feedback, or custom Japanese name research requests.",
  path: "/tools/japanese-name-generator/contact",
});

export default function Contact() {
  return (
    <JapaneseLegalLayout title="Contact Us">
      <p>Have questions, feedback, or need support? We'd love to hear from you. Our team is dedicated to providing high-quality tools and we take every piece of user feedback seriously to improve our generators.</p>
      
      <h2>Why Contact Us?</h2>
      <p>Whether you have found a minor bug, noticed a cultural inaccuracy in our Japanese name database, or have a suggestion for a new naming category (like mythical creatures or historical eras), your input helps us maintain the standard of excellence that Utilitymania is known for.</p>
      
      <div className="rounded-[2rem] border border-primary/10 bg-gradient-sakura p-10 text-center mt-12 shadow-soft">
        <h2 className="text-3xl font-bold text-primary mb-4 italic">Get in Touch</h2>
        <p className="mb-6 text-slate-600 font-medium">For all inquiries, please reach out to us directly via email:</p>
        <a 
          href="mailto:sheikhhassaansaeed@gmail.com" 
          className="inline-block rounded-full bg-primary px-12 py-5 text-xl font-bold text-white hover:bg-primary/90 transition-all shadow-xl shadow-primary/20 active:scale-95"
        >
          Email Us
        </a>
      </div>
    </JapaneseLegalLayout>
  );
}
