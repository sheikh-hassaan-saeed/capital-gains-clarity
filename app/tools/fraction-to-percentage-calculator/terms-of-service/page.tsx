import { constructMetadata } from "@/lib/seo";
import LegalLayout from "../LegalLayout";

export const metadata = constructMetadata({
  title: "Fraction Calculator: Terms of Service",
  description: "Review the usage terms and licensing for our professional math conversion and educational tools.",
  path: "/tools/fraction-to-percentage-calculator/terms-of-service",
});

export default function TermsOfService() {
  return (
    <LegalLayout title="Fraction Calculator: Terms of Service">
      <p>Last Updated: April 25, 2026</p>
      <p>By accessing and utilizing the UtilityMania Fraction to Percentage Calculator (the "Tool"), you signify your irrevocable agreement to be bound by these Terms of Service. These terms govern the professional and educational use of our conversion algorithms, mathematical benchmarks, and educational content.</p>

      <h2>1. Acceptance of Educational Standards</h2>
      <p>The Tool is designed for professional, academic, and personal mathematical analysis. By using the Tool, you represent that you agree to utilize the generated results as a supplemental educational resource. If you do not agree with any part of these terms, you are prohibited from using the Tool for academic or commercial project planning.</p>

      <h2>2. Usage License and Intellectual Integrity</h2>
      <p>UtilityMania grants you a limited, non-exclusive, non-transferable license to utilize the Tool for converting fractions, decimals, and percentages. Under this license, you agree to the following restrictions:</p>
      <ul>
        <li><strong>Algorithmic Integrity:</strong> You shall not attempt to decompile, reverse engineer, or otherwise extract the underlying conversion logic or the proprietary 2026 rounding algorithms used by the Tool.</li>
        <li><strong>Automated Access:</strong> You are strictly prohibited from utilizing automated scripts or bots to perform high-volume queries against our calculation engine without prior written authorization.</li>
        <li><strong>Commercial Redistribution:</strong> While you may use the results for internal reports and academic papers, you may not repackage the calculation engine as a standalone paid service.</li>
      </ul>

      <h2>3. Precision and Accuracy of Math Models</h2>
      <p>The Tool utilizes high-precision 2026 mathematical models. However, you acknowledge that:</p>
      <ul>
        <li>Mathematical results are provided for informational and educational purposes only.</li>
        <li>Users are responsible for verifying mission-critical calculations (such as those used in engineering or financial audits) against secondary authoritative sources.</li>
        <li>UtilityMania provides no guarantee that the results meet specific regulatory or legal standards for official documentation in any specific jurisdiction.</li>
      </ul>

      <h2>4. Limitation of Liability</h2>
      <p>UtilityMania and its developers shall not be held liable for any educational errors, financial discrepancies, or technical failures resulting from reliance on the Tool's conversion results. Users assume all responsibility for the application of these results in their respective professional or academic fields.</p>

      <h2>5. Governing Law and 2026 Compliance</h2>
      <p>These terms are governed by and construed in accordance with the laws of the jurisdiction in which UtilityMania operates. We reserve the right to update these terms at any time to reflect new 2026 standards in educational software transparency and data integrity.</p>
    </LegalLayout>
  );
}
