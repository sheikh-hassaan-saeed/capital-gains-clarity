import AmazonLegalLayout from "../../LegalLayout";

export default function ReportFakeSellers() {
  return (
    <AmazonLegalLayout title="How to Report Fake Sellers to Amazon">
      <section>
        <h2>Taking Action</h2>
        <p>
          Spotting a fake is only the first step. To protect the 2026 consumer ecosystem, reporting these sellers to Amazon directly helps their fraud detection bots take down malicious accounts faster.
        </p>
      </section>

      <section className="mt-12">
        <h2>Step 1: Document the Pattern</h2>
        <p>
          Before reporting, use our <strong>amazon review analyzer</strong> to identify the specific pattern (e.g., "Review Dumping" or "Trigger Phrase Overload"). Take a screenshot of the "Adjusted Grade" to include in your report.
        </p>
      </section>

      <section className="mt-12">
        <h2>Step 2: Use the "Report Abuse" Link</h2>
        <p>
          On the product page, find the "Report Abuse" link next to suspicious reviews. Choose "This review is incentivized or fake" from the dropdown menu.
        </p>
      </section>

      <section className="mt-12">
        <h2>Step 3: Email Community Integrity</h2>
        <p>
          For sophisticated seller scams, you can email Amazon's community integrity team directly at <code>community-help@amazon.com</code>. Include the ASIN of the product and a brief explanation of why the review velocity seems unnatural.
        </p>
      </section>

      <section className="mt-12 p-6 rounded-2xl bg-emerald-50 border-2 border-emerald-100">
        <p className="text-sm font-medium text-emerald-900 uppercase tracking-widest mb-1">Pro Tip:</p>
        <p className="text-xs text-emerald-700 font-medium leading-relaxed">
          Amazon's investigators are more likely to take action if you provide specific evidence of a "Fakespot" or "Review Utility" analysis showing a failing grade.
        </p>
      </section>
    </AmazonLegalLayout>
  );
}
