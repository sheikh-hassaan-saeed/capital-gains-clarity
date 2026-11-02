import { FAQ } from "@/lib/content/types";
import { AFFILIATES, isAffiliateConfigured } from "@/config/affiliates";

interface FAQSectionProps {
  faqs: FAQ[];
  heading?: string;
}

export default function FAQSection({ faqs, heading = "Frequently Asked Questions" }: FAQSectionProps) {
  if (faqs.length === 0) return null;
  return (
    <section className="space-y-5">
      <h2 className="text-2xl font-bold text-slate-900">{heading}</h2>
      <div className="space-y-4">
        {faqs.map((faq) => (
          <div key={faq.q} className="bg-white border border-slate-100 rounded-2xl p-6">
            <h3 className="font-bold text-slate-800 mb-2">{faq.q}</h3>
            <p className="text-slate-500 text-sm leading-relaxed">
              {faq.a}
              {faq.affiliate && isAffiliateConfigured(faq.affiliate) && (
                <>
                  {" "}
                  <a href={AFFILIATES[faq.affiliate].href} rel="sponsored nofollow" target="_blank" className="text-slate-700 underline hover:text-slate-900">
                    {AFFILIATES[faq.affiliate].inlineText}
                  </a>
                </>
              )}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
