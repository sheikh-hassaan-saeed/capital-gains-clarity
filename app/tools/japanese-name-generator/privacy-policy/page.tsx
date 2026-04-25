import JapaneseLegalLayout from "../LegalLayout";
import { constructMetadata } from "@/lib/seo";

export const metadata = constructMetadata({
  title: "Privacy Policy - Japanese Name Generator | Utilitymania",
  description: "Learn how we protect your privacy while you discover authentic Japanese identities on our platform.",
  path: "/tools/japanese-name-generator/privacy-policy",
});

export default function PrivacyPolicy() {
  return (
    <JapaneseLegalLayout title="Privacy Policy">
      <p>At Utilitymania, your privacy is our priority. We want to be transparent about how we handle data on our Japanese Name Generator.</p>
      
      <h2>Data Collection</h2>
      <p>We do not store personal name data generated on this site. Your generated names remain private to your session. We do not require account creation or personal information to use our tools.</p>
      
      <h2>Cookies & Third Parties</h2>
      <p>We may use cookies to improve site performance and analyze traffic. We may also use Google AdSense to serve advertisements, which uses cookies to serve ads based on your visits to this and other websites.</p>
      
      <div className="p-8 rounded-2xl bg-slate-50 border border-slate-100 italic">
        If you have any questions, contact us: <a href="mailto:sheikhhassaansaeed@gmail.com">Email Us</a>
      </div>
    </JapaneseLegalLayout>
  );
}
