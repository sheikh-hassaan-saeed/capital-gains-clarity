import JapaneseLegalLayout from "../LegalLayout";
import { constructMetadata } from "@/lib/seo";

export const metadata = constructMetadata({
  title: "About Our Japanese Name Generator | Utilitymania",
  description: "Learn about the research and cultural authenticity behind our high-precision Japanese naming tools.",
  path: "/tools/japanese-name-generator/about",
});

export default function About() {
  return (
    <JapaneseLegalLayout title="About Us">
      <p>Utilitymania is a specialized digital lab focused on building high-precision utility tools and cultural generators. Founded in 2024, our platform has grown from a simple calculators hub into a comprehensive resource for creators, students, and professionals around the globe.</p>
      
      <h2>Our Mission</h2>
      <p>Our mission is to simplify complex calculations (Tax & Math) and provide authentic creative resources (Japanese Naming) for writers, developers, and students. We believe that utility should be coupled with beauty and precision. Every tool we build is designed to solve a specific problem with the most elegant user interface possible.</p>
      
      <h2>Expertise & Research</h2>
      <p>We use data-driven research to ensure total accuracy and cultural respect in our generators. For our Japanese tools, this means cross-referencing thousands of authentic kanji meanings and historical naming patterns to provide results that are not just random, but traditionally significant.</p>
      
      <h2>Global Impact</h2>
      <p>Utilitymania tools are used by over 50,000 users monthly. From authors naming their next protagonist to parents discovering meaningful identities for their newborns, we are proud to be a small part of so many diverse stories.</p>
    </JapaneseLegalLayout>
  );
}
