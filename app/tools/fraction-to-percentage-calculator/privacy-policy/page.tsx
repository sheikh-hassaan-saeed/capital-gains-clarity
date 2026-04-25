import { constructMetadata } from "@/lib/seo";
import LegalLayout from "../LegalLayout";

export const metadata = constructMetadata({
  title: "Fraction Calculator: Privacy Policy",
  description: "Read our commitment to protecting your data while you use our professional math conversion tools.",
  path: "/tools/fraction-to-percentage-calculator/privacy-policy",
});

export default function PrivacyPolicy() {
  return (
    <LegalLayout title="Fraction Calculator: Privacy Policy">
      <p>Last Updated: April 25, 2026</p>
      <p>At UtilityMania, we believe that learning math should be a private and secure experience. This Privacy Policy outlines our commitment to data transparency and the 2026 security standards we maintain within the Fraction to Percentage Calculator ecosystem. We ensure that your calculations remain private, secure, and entirely anonymous.</p>
      
      <h2>1. Local Calculation Architecture</h2>
      <p>The UtilityMania Fraction Calculator is designed as a client-side utility. This means that the numbers you enter for conversion (numerators, denominators, and decimal values) are processed locally within your browser. We operate on a <strong>Zero-Transmission</strong> model for user data:</p>
      <ul>
        <li><strong>No Cloud Storage:</strong> We do not store, log, or archive the specific math problems you solve on our platform.</li>
        <li><strong>Ephemeral Processing:</strong> Your calculation history is stored only in your device's temporary memory and is purged once you close the calculator tab.</li>
        <li><strong>Anonymous Usage:</strong> We do not require account registration, email addresses, or any personal identification to use our professional conversion tools.</li>
      </ul>
      
      <h2>2. Cookies and 2026 Analytics Standards</h2>
      <p>To ensure our educational tools remain fast and reliable, we utilize minimal technical cookies and privacy-first analytics. We are fully compliant with 2026 data protection standards, ensuring that:</p>
      <ul>
        <li><strong>Essential Cookies:</strong> We use session cookies to maintain your current calculator settings and rounding preferences during your active session.</li>
        <li><strong>Anonymized Traffic Data:</strong> We use privacy-centric tools to monitor aggregated traffic patterns, such as page load times and device compatibility, to improve our math engine's performance.</li>
        <li><strong>No Third-Party Sales:</strong> We never sell your anonymized usage data to third-party marketing firms or data brokers.</li>
      </ul>
      
      <h2>3. Educational Data Security</h2>
      <p>Our 2026 server infrastructure utilizes advanced encryption to protect your connection to our math lab. While we do not collect personal data, we maintain strict security measures to protect the integrity of our conversion algorithms and educational content.</p>

      <div className="p-8 rounded-[2rem] bg-indigo-50 border-2 border-indigo-100 italic mt-12">
        If you have specific questions regarding our 2026 data safety protocols or the privacy of our math algorithms, please contact our Education Lab: <a href="mailto:sheikhhassaansaeed@gmail.com" className="text-indigo-600 font-bold underline">Email Education Support</a>
      </div>
    </LegalLayout>
  );
}
