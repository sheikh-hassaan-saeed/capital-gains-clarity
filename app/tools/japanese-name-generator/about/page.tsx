import JapaneseLegalLayout from "../LegalLayout";
import { constructMetadata } from "@/lib/seo";

export const metadata = constructMetadata({
  title: "About Our Japanese Name Generator",
  description: "Learn about the research and cultural authenticity behind our high-precision Japanese naming tools.",
  path: "/tools/japanese-name-generator/about",
});

export default function About() {
  return (
    <JapaneseLegalLayout title="About Us">
      <p className="text-lg text-slate-600 leading-relaxed mb-10 font-medium">
        Utilitymania is a specialized digital lab focused on building high-precision utility tools and cultural generators. Since our inception, our platform has evolved from a simple calculators hub into a comprehensive resource for creators, students, and professionals around the globe who value the intersection of data-driven logic and creative exploration.
      </p>
      
      <h2>Our Mission: Precision Meets Culture</h2>
      <p>
        Our core mission is to simplify complex calculations—ranging from Tax and Math to Clinical metrics—while simultaneously providing authentic creative resources like our Japanese Naming Lab. We believe that digital utility should be coupled with aesthetic beauty and absolute precision. Every tool we build is designed to solve a specific problem with the most elegant user interface possible, ensuring that our users can achieve their goals with zero friction.
      </p>
      
      <h2>Linguistic Integrity & Research</h2>
      <p>
        We use rigorous, data-driven research to ensure total accuracy and cultural respect in our generators. For our Japanese tools, this means far more than just random character selection. Our technical team cross-references thousands of authentic kanji meanings, historical naming patterns from the Heian and Edo periods, and modern linguistic trends to provide results that are not just linguistically sound, but traditionally significant. We prioritize <strong>"Kanj-Context"</strong>—ensuring that every name generated has a harmonious balance of stroke count, phonetics, and philosophical meaning.
      </p>
      
      <h2>Global Community & Impact</h2>
      <p>
        The Utilitymania ecosystem serves a global audience of over 100,000 monthly active users. From novelists naming the protagonists of their next best-selling series to parents discovering meaningful, authentic identities for their newborns, we are proud to be a trusted resource in so many diverse stories. We are committed to remaining 100% free and independent, ensuring that high-quality Japanese naming research remains accessible to everyone, everywhere.
      </p>

      <h2>Our Commitment to Privacy</h2>
      <p>
        In an era of data harvesting, Utilitymania stands apart. We believe your creative process and personal data are sacred. All our generators operate on a "Privacy-First" model—your inputs and naming results are processed locally and are never stored on our servers. You are free to explore thousands of identity combinations with the confidence that your data remains yours alone.
      </p>
    </JapaneseLegalLayout>
  );
}
