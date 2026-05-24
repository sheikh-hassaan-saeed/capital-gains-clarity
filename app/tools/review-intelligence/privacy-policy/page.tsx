import ReviewIntelligenceLegalLayout from "../LegalLayout";
import { constructMetadata } from "@/lib/seo";

export const metadata = constructMetadata({
  title: "Privacy Policy — Review Intelligence Analyzer",
  description: "Learn how we protect your privacy while you analyze product reviews with our independent tool.",
  path: "/tools/review-intelligence/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <ReviewIntelligenceLegalLayout title="Privacy Policy">
      <section>
        <p>Last Updated: April 25, 2026</p>
        <p>At UtilityMania, we believe that consumer protection should not come at the cost of personal privacy. This Privacy Policy outlines our commitment to data minimization within the Review Intelligence Analyzer.</p>

        <h2>1. Data Minimization and Ephemeral Analysis</h2>
        <p>Our Tool is 100% web-based and operates on a principle of Zero-Tracking:</p>
        <ul>
          <li><strong>No Content Storage:</strong> When you paste review text into our analyzer, it is processed in real-time to generate your result. This data is not archived or stored in any database.</li>
          <li><strong>Session Clearance:</strong> Analysis results are stored in temporary browser memory for your current session and are automatically cleared when you close the tab.</li>
          <li><strong>No Account Required:</strong> You do not need to sign in, register, or provide any personal information to use this tool.</li>
        </ul>
      </section>

      <section className="mt-12">
        <h2>2. Analytics and Compliance</h2>
        <p>We do not use invasive tracking cookies or digital fingerprinting. We may collect basic, anonymized usage statistics (such as page load counts) to improve performance. This data is aggregated and cannot be linked back to individual users or IP addresses.</p>
      </section>

      <section className="mt-12">
        <h2>3. Third-Party Links</h2>
        <p>If you follow a link to an external website, that website&apos;s own privacy policy will apply. UtilityMania is not responsible for the privacy practices of third-party sites.</p>
      </section>

      <div className="p-8 rounded-2xl bg-indigo-50 border border-indigo-100 italic mt-12">
        If you have questions regarding our data practices, please contact us: <a href="mailto:sheikh@sheikhhassaan.com" className="text-indigo-600 font-bold underline">Email Privacy Support</a>
      </div>
    </ReviewIntelligenceLegalLayout>
  );
}
