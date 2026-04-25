import JapaneseLegalLayout from "../LegalLayout";
import { constructMetadata } from "@/lib/seo";

export const metadata = constructMetadata({
  title: "Privacy Policy - Japanese Name Generator",
  description: "Learn how we protect your privacy while you discover authentic Japanese identities on our platform.",
  path: "/tools/japanese-name-generator/privacy-policy",
});

export default function PrivacyPolicy() {
  return (
    <JapaneseLegalLayout title="Japanese Name Generator: Privacy Standards">
      <p>Last Updated: April 25, 2026</p>
      <p>At UtilityMania, we believe that your creative identity is your business. This Privacy Policy outlines our commitment to data transparency and the rigorous 2026 security standards we maintain within the Japanese Name Generator ecosystem. We ensure that your journey through Kanji discovery and name generation remains private, secure, and entirely anonymous.</p>
      
      <h2>1. Ephemeral Data Processing</h2>
      <p>Unlike many 2026 digital platforms, the UtilityMania Japanese Name Generator operates on a principle of <strong>Zero-Persistence</strong>. This means:</p>
      <ul>
        <li><strong>No Personal Storage:</strong> We do not store, log, or archive the names you generate. Once your browser session is terminated, the specific combinations of Kanji and meanings you explored are wiped from our temporary caching layers.</li>
        <li><strong>Anonymous Generation:</strong> We do not require account registration, email addresses, or any form of "Know Your Customer" (KYC) documentation to access our authentic Japanese naming algorithms.</li>
        <li><strong>Linguistic Privacy:</strong> Your search history within our character database is not tracked or sold to third-party marketing firms.</li>
      </ul>
      
      <h2>2. Cookies, Analytics, and 2026 Compliance</h2>
      <p>To provide a seamless user experience, we utilize minimal technical cookies and analytics protocols. We are fully compliant with 2026 data protection regulations, ensuring that:</p>
      <ul>
        <li><strong>Performance Cookies:</strong> We use essential cookies to maintain your current naming session and preferences (such as gender selection or category filters).</li>
        <li><strong>Anonymized Analytics:</strong> We use privacy-first analytics tools to monitor site traffic and load times. This data is aggregated and contains no personally identifiable information (PII).</li>
        <li><strong>Third-Party Advertising:</strong> We may utilize Google AdSense to support our free naming tools. These services use cookies to serve contextually relevant advertisements based on your visits to this and other digital properties.</li>
      </ul>
      
      <h2>3. Data Security and Server Integrity</h2>
      <p>Our 2026 server infrastructure utilizes advanced encryption protocols to protect your connection to our naming lab. While we do not collect personal data, we maintain strict firewall and security measures to prevent unauthorized access to our Kanji databases and generation logic.</p>

      <div className="p-8 rounded-[2rem] bg-indigo-50 border-2 border-indigo-100 italic mt-12">
        If you have specific questions regarding our 2026 data safety protocols or the linguistic privacy of our platform, please contact our Data Lab directly: <a href="mailto:sheikhhassaansaeed@gmail.com" className="text-indigo-600 font-bold underline">Email Privacy Support</a>
      </div>
    </JapaneseLegalLayout>
  );
}
