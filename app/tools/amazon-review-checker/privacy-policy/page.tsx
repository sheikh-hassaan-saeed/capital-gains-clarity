import AmazonLegalLayout from "../LegalLayout";
import { constructMetadata } from "@/lib/seo";

export const metadata = constructMetadata({
  title: "Privacy Policy - Amazon Review Checker | Utilitymania",
  description: "Learn how we protect your privacy while you analyze product sincerity with our independent tools.",
  path: "/tools/amazon-review-checker/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <AmazonLegalLayout title="Privacy Policy">
      <section>
        <h2>Data Minimalization</h2>
        <p>
          At UtilityMania, we prioritize your privacy. Unlike other "Fakespot" alternatives that track your browsing history or require browser extensions, our tool is 100% web-based and lightweight.
        </p>
      </section>

      <section className="mt-12">
        <h2>Review Text Processing</h2>
        <p>
          When you paste review text into our analyzer:
        </p>
        <ul>
          <li><strong>Wait-Time Processing:</strong> The text is processed in real-time to generate your analysis.</li>
          <li><strong>No Storage:</strong> We do not store the text of the reviews you analyze in our permanent databases.</li>
          <li><strong>Session Clearance:</strong> Analysis results are stored in temporary memory for your current session and are cleared when you close the tab.</li>
        </ul>
      </section>

      <section className="mt-12">
        <h2>No Cookies / Trackers</h2>
        <p>
          We do not use invasive tracking cookies. We collect basic, anonymized usage statistics (like the number of scans performed) to improve our server capacity, but this data cannot be linked back to individual users.
        </p>
      </section>

      <section className="mt-12">
        <h2>Third-Party Links</h2>
        <p>
          If you follow a link to a "Verified Alternative" on Amazon, please be aware that Amazon's privacy policy will then apply. As an Amazon Associate, we earn from qualifying purchases, but we do not share your private analysis data with Amazon.
        </p>
      </section>
    </AmazonLegalLayout>
  );
}
