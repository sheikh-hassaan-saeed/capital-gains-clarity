import AmazonLegalLayout from "../LegalLayout";
import { constructMetadata } from "@/lib/seo";

export const metadata = constructMetadata({
  title: "Privacy Policy - Amazon Review Checker",
  description: "Learn how we protect your privacy while you analyze product sincerity with our independent tools.",
  path: "/tools/amazon-review-checker/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <AmazonLegalLayout title="Amazon Review Checker: Privacy Standards">
      <section>
        <p>Last Updated: April 25, 2026</p>
        <p>At UtilityMania, we believe that consumer protection shouldn't come at the cost of personal privacy. This Privacy Policy outlines our commitment to data minimalization and the rigorous 2026 security standards we maintain within the Amazon Review Sincerity Lab. We ensure that your product research remains private, secure, and entirely anonymous.</p>
        
        <h2>1. Data Minimalization and Ephemeral Analysis</h2>
        <p>Unlike many browser-based "fakespot" alternatives that require invasive extensions or track your entire browsing history, our Tool is 100% web-based and lightweight. We operate on a principle of <strong>Zero-Tracking</strong>:</p>
        <ul>
          <li><strong>Wait-Time Processing:</strong> When you paste review text into our analyzer, it is processed in real-time to generate your sincerity grade. This data is not archived.</li>
          <li><strong>No Content Storage:</strong> We do not store the text of the reviews you analyze in our permanent databases. Your proprietary product research is yours alone.</li>
          <li><strong>Session Clearance:</strong> Analysis results are stored in temporary memory for your current session and are automatically purged when you close the browser tab.</li>
        </ul>
      </section>

      <section className="mt-12">
        <h2>2. Cookies, Analytics, and 2026 Compliance</h2>
        <p>We do not utilize invasive tracking cookies or digital fingerprinting. We are fully compliant with 2026 consumer data protection standards, ensuring that:</p>
        <ul>
          <li><strong>Performance Metrics:</strong> We collect basic, anonymized usage statistics (such as the number of scans performed and average server response time) to improve our capacity and ensure high availability.</li>
          <li><strong>Aggregated Data:</strong> This diagnostic data is aggregated at the server level and cannot be linked back to individual users or specific IP addresses.</li>
          <li><strong>No Browser Access:</strong> Our tool does not have access to your Amazon login credentials, order history, or saved payment methods.</li>
        </ul>
      </section>

      <section className="mt-12">
        <h2>3. Third-Party Links and Associate Disclosure</h2>
        <p>If you choose to follow a link to a "Verified Alternative" or a top-rated product on Amazon, please be aware that Amazon's standard privacy policy will then apply. As an Amazon Associate, we may earn a commission from qualifying purchases. This relationship is purely financial and does not involve the sharing of your private analysis data, sincerity grades, or scan history with Amazon or any other third-party retailers.</p>
      </section>

      <div className="p-8 rounded-2xl bg-indigo-50 border border-indigo-100 italic mt-12">
        If you have specific questions regarding our 2026 data safety protocols or the privacy of our sincerity algorithms, please contact our Consumer Privacy Lab: <a href="mailto:sheikhhassaansaeed@gmail.com" className="text-indigo-600 font-bold underline">Email Privacy Support</a>
      </div>
    </AmazonLegalLayout>
  );
}
