import JapaneseLegalLayout from "../LegalLayout";
import { constructMetadata } from "@/lib/seo";

export const metadata = constructMetadata({
  title: "Terms of Service - Japanese Name Generator | Utilitymania",
  description: "Review the usage terms for our authentic Japanese identity and kanji discovery tools.",
  path: "/tools/japanese-name-generator/terms-of-service",
});

export default function TermsOfService() {
  return (
    <JapaneseLegalLayout title="Terms of Service">
      <p>By using the Utilitymania Japanese Name Generator, you agree to these simple terms.</p>
      
      <h2>Usage Rights</h2>
      <p>Users are free to use any generated names for personal or fictional projects (novels, games, characters). You do not need to provide credit, though it is always appreciated.</p>
      
      <h2>No Warranty</h2>
      <p>These tools are provided "as is" without warranty. While we strive for accuracy, we provide no guarantee for the linguistic accuracy of name meanings or the precision of any mathematical results.</p>
      
      <h2>Prohibitions</h2>
      <p>Automated scraping of this tool's database or programmatic access to our generator without permission is strictly prohibited.</p>
    </JapaneseLegalLayout>
  );
}
