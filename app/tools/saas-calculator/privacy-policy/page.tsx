import { constructMetadata } from "@/lib/seo";
import LegalLayout from "../LegalLayout";

export const metadata = constructMetadata({
  title: "SaaS Calculator: Privacy Standards",
  description: "Learn how we protect your proprietary SaaS financial data with our 2026 Zero-Persistence protocol.",
  path: "/tools/saas-calculator/privacy-policy",
});

export default function PrivacyPolicy() {
  return (
    <LegalLayout title="SaaS Calculator: Privacy Standards">
      <p>Last Updated: April 25, 2026</p>
      <p>At UtilityMania, we understand that your SaaS unit economics and LTV data are your most sensitive business secrets. This Privacy Policy outlines our commitment to data transparency and the rigorous 2026 security standards we maintain within the SaaS Calculator ecosystem. We ensure that your financial modeling remains private, secure, and entirely proprietary.</p>
      
      <h2>1. The Zero-Persistence Data Protocol</h2>
      <p>Unlike traditional business intelligence platforms, the UtilityMania SaaS Dashboard operates on a principle of <strong>Zero-Persistence</strong>. This means:</p>
      <ul>
        <li><strong>No Cloud Storage:</strong> We do not store, log, or archive the financial figures (MRR, CAC, ARPU) that you input into the calculator. Your data lives exclusively within your browser's local memory for the duration of your session.</li>
        <li><strong>Ephemeral Calculations:</strong> Once your browser tab is closed, all proprietary figures are purged from our temporary caching layers. We maintain no long-term records of your company's financial performance.</li>
        <li><strong>No Account Required:</strong> We do not require account registration or company identity verification to access our professional modeling tools, ensuring your analysis remains anonymous.</li>
      </ul>
      
      <h2>2. Cookies and 2026 Analytics Compliance</h2>
      <p>To provide a high-performance experience, we utilize minimal technical cookies. We are fully compliant with 2026 data protection standards, ensuring that:</p>
      <ul>
        <li><strong>Session Persistence:</strong> We use essential cookies to maintain your current dashboard state and currency preferences during your active analysis.</li>
        <li><strong>Anonymized Monitoring:</strong> We use privacy-first analytics to monitor site performance and load times. This data is aggregated and never includes the specific financial figures you calculate.</li>
        <li><strong>Ad-Free Analysis:</strong> We strive to maintain a clean, distraction-free environment for professional financial analysis, minimizing the use of intrusive third-party trackers.</li>
      </ul>
      
      <h2>3. Data Security and Infrastructure</h2>
      <p>Our 2026 server infrastructure utilizes advanced TLS encryption to protect your connection to our financial lab. While we do not collect your business data, we maintain strict security measures to protect the integrity of our benchmarking algorithms and valuation engines.</p>

      <div className="p-8 rounded-[2rem] bg-emerald-50 border-2 border-emerald-100 italic mt-12">
        If you have specific questions regarding our 2026 financial data safety protocols or the privacy of our modeling logic, please contact our Data Security Lab: <a href="mailto:sheikhhassaansaeed@gmail.com" className="text-emerald-600 font-bold underline">Email Security Support</a>
      </div>
    </LegalLayout>
  );
}
