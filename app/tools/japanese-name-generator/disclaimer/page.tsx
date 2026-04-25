import JapaneseLegalLayout from "../LegalLayout";
import { constructMetadata } from "@/lib/seo";

export const metadata = constructMetadata({
  title: "Cultural Disclaimer - Japanese Name Generator | Utilitymania",
  description: "Important information regarding the linguistic and cultural nuances of our Japanese naming algorithms.",
  path: "/tools/japanese-name-generator/disclaimer",
});

export default function Disclaimer() {
  return (
    <JapaneseLegalLayout title="Legal Disclaimer">
      <p>Utilitymania tools and generators are provided for informational and educational purposes only.</p>
      
      <h2>No Professional Advice</h2>
      <p>Utilitymania is not responsible for any misuse of the generated data or calculations. These tools do not constitute professional, mathematical, or academic advice and should not be used as the sole basis for critical calculations or official documentation.</p>
      
      <h2>Linguistic Context</h2>
      <p>Specifically for the Japanese Name Generator: Name meanings are based on common interpretations of Kanji. These meanings may vary significantly depending on the specific Kanji context, historical period, or individual pronunciation.</p>
    </JapaneseLegalLayout>
  );
}
