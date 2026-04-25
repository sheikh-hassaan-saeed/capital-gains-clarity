import { constructMetadata } from "@/lib/seo";
import LegalLayout from "../LegalLayout";

export const metadata = constructMetadata({
  title: "SaaS Calculator: Terms of Service",
  description: "Review the usage terms and licensing for our professional SaaS unit economics and LTV:CAC dashboard.",
  path: "/tools/saas-calculator/terms-of-service",
});

export default function TermsOfService() {
  return (
    <LegalLayout title="SaaS Calculator: Terms of Service">
      <p>Last Updated: April 25, 2026</p>
      <p>By accessing and utilizing the UtilityMania SaaS Unit Economics Dashboard (the "Tool"), you signify your irrevocable agreement to be bound by these Terms of Service. These terms govern the professional use of our financial modeling algorithms, 2026 SaaS benchmarks, and valuation estimators.</p>

      <h2>1. Acceptance of Financial Modeling Standards</h2>
      <p>The Tool is designed for professional financial analysis. By using the Tool, you represent that you have the authority to utilize company data for the purpose of modeling unit economics. If you do not agree with these terms, you are prohibited from using the Tool for venture capital reporting or internal business planning.</p>

      <h2>2. Usage License and Computational Integrity</h2>
      <p>UtilityMania grants you a limited, non-exclusive license to utilize the Tool for modeling SaaS metrics such as LTV, CAC, Churn, and Payback Periods. Under this license, you agree to the following restrictions:</p>
      <ul>
        <li><strong>Algorithmic Integrity:</strong> You shall not attempt to decompile, reverse engineer, or otherwise extract the underlying financial logic or the proprietary 2026 valuation adjustment algorithms used by the Tool.</li>
        <li><strong>Automated Access:</strong> You are strictly prohibited from utilizing automated scripts or bots to perform high-volume queries against our benchmark database without prior written authorization.</li>
        <li><strong>Commercial Redistribution:</strong> While you may use the results for internal business reports and pitch decks, you may not repackage the calculation engine as a standalone paid service.</li>
      </ul>

      <h2>3. Precision of Projections</h2>
      <p>The Tool utilize the 2026 Global SaaS Benchmark Repository, which is updated frequently to reflect shifting market conditions. However, you acknowledge that:</p>
      <ul>
        <li>Financial projections are based on user-inputted data and standardized 2026 market averages.</li>
        <li>Market volatility and unforeseen changes in "Inference Tax" or compute costs may affect actual business outcomes.</li>
        <li>Calculations are intended for budgetary planning and do not constitute a binding financial guarantee or an official audit of business health.</li>
      </ul>

      <h2>4. Limitation of Financial Liability</h2>
      <p>UtilityMania and its developers shall not be held liable for any financial discrepancies, budgetary overruns, or investment losses resulting from reliance on the Tool's estimates. Users are encouraged to verify mission-critical figures with their CFO or financial advisory team before making high-stakes business decisions.</p>

      <h2>5. Governing Law and 2026 Compliance</h2>
      <p>These terms are governed by and construed in accordance with the laws of the jurisdiction in which UtilityMania operates. We reserve the right to update these terms to reflect new 2026 regulatory standards for financial transparency and AI-integrated SaaS reporting.</p>
    </LegalLayout>
  );
}
