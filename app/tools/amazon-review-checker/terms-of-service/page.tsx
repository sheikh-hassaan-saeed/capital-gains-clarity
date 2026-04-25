import AmazonLegalLayout from "../LegalLayout";
import { constructMetadata } from "@/lib/seo";

export const metadata = constructMetadata({
  title: "Terms of Service - Amazon Review Checker | Utilitymania",
  description: "Review the usage terms for our independent AI-powered Amazon review analysis tool.",
  path: "/tools/amazon-review-checker/terms-of-service",
});

export default function TermsOfServicePage() {
  return (
    <AmazonLegalLayout title="Terms of Service">
      <section>
        <h2>Agreement</h2>
        <p>
          By using the Amazon Review Checker on UtilityMania, you agree to comply with these terms. This tool is provided "as is" and is intended for consumer education and protection purposes only.
        </p>
      </section>

      <section className="mt-12">
        <h2>Permitted Use</h2>
        <p>
          You are permitted to use this tool for personal, non-commercial analysis of public product reviews. You may not use this tool to:
        </p>
        <ul>
          <li>Automate bulk scanning for commercial data resale.</li>
          <li>Incorporate our analysis engine into a competing commercial product.</li>
          <li>Bypass our security measures or attempt to reverse-engineer our detection algorithms.</li>
        </ul>
      </section>

      <section className="mt-12">
        <h2>Intellectual Property</h2>
        <p>
          All analysis algorithms, UI designs, and "Security Pro" branding are the exclusive property of UtilityMania. You may share the results of your analysis (screenshots or grades) on social media, provided you attribute the source to UtilityMania.com.
        </p>
      </section>

      <section className="mt-12">
        <h2>Limitation of Liability</h2>
        <p>
          UtilityMania shall not be liable for any financial losses or purchasing decisions made based on the results of our analysis. Always exercise your own judgment when shopping online.
        </p>
      </section>
    </AmazonLegalLayout>
  );
}
