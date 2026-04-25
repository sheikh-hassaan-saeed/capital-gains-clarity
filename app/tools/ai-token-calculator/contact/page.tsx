import LegalLayout from "../LegalLayout";
import { Mail, MessageSquare, Globe } from "lucide-react";

export default function Contact() {
  return (
    <LegalLayout title="Contact Us">
      <p>Have questions about our AI token estimation logic or need to report a pricing discrepancy? We're here to help.</p>

      <div className="grid sm:grid-cols-2 gap-8 mt-12">
        <div className="p-8 rounded-[2rem] bg-indigo-50 border-2 border-indigo-100 space-y-4">
          <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center shadow-sm">
            <Mail className="w-6 h-6 text-indigo-600" />
          </div>
          <h3 className="text-xl font-bold text-slate-900">Technical Support</h3>
          <p className="text-slate-600 font-medium">Reach out for help with API integrations or tool errors.</p>
          <a href="mailto:sheikhhassaansaeed@gmail.com" className="inline-block">
            <button className="h-12 px-8 rounded-xl bg-indigo-600 text-white font-bold text-sm uppercase tracking-widest hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-600/20 active:scale-[0.98]">
              Email Us
            </button>
          </a>
        </div>

        <div className="p-8 rounded-[2rem] bg-slate-50 border-2 border-slate-100 space-y-4">
          <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center shadow-sm">
            <MessageSquare className="w-6 h-6 text-slate-600" />
          </div>
          <h3 className="text-xl font-bold text-slate-900">Price Updates</h3>
          <p className="text-slate-600 font-medium">Found a new model rate? Let us know to keep our repository fresh.</p>
          <a href="mailto:sheikhhassaansaeed@gmail.com" className="inline-block">
            <button className="h-12 px-8 rounded-xl bg-slate-900 text-white font-bold text-sm uppercase tracking-widest hover:bg-slate-800 transition-all shadow-lg shadow-slate-900/20 active:scale-[0.98]">
              Send Feedback
            </button>
          </a>
        </div>
      </div>

      <div className="mt-16 p-10 rounded-[2.5rem] border-2 border-slate-100 bg-white shadow-inner">
        <h2 className="text-2xl font-bold text-slate-900 mb-6">General Inquiries</h2>
        <p className="text-slate-600 mb-8 leading-relaxed font-medium">
          UtilityMania is a global platform for high-precision tools. For general business inquiries, partnerships, or media requests, please contact our central office.
        </p>
        <div className="flex items-center gap-3 text-indigo-600 font-bold">
          <Globe className="w-5 h-5" />
          <span>www.utilitymania.com</span>
        </div>
      </div>
    </LegalLayout>
  );
}
