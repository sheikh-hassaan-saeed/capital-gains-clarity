import Link from "next/link";
import { ShieldCheck, ChevronRight } from "lucide-react";

export default function AmazonFooter() {
  return (
    <footer className="mt-48 pt-24 border-t-2 border-slate-200">
       <div className="grid grid-cols-1 md:grid-cols-3 gap-20">
          <div className="space-y-8">
             <h4 className="text-slate-900 font-medium text-sm uppercase tracking-[0.4em]">Resources</h4>
             <ul className="space-y-5">
                <li><Link href="/tools/amazon-review-checker/guides/how-fake-reviews-work" className="text-slate-600 hover:text-sky-600 transition-colors text-base font-medium flex items-center gap-2">
                  <ChevronRight className="w-4 h-4 text-sky-500" /> How Fake Reviews Work
                </Link></li>
                <li><Link href="/tools/amazon-review-checker/guides/scam-products-2026" className="text-slate-600 hover:text-sky-600 transition-colors text-base font-medium flex items-center gap-2">
                   <ChevronRight className="w-4 h-4 text-sky-500" /> Top 10 Scam Products 2026
                </Link></li>
                <li><Link href="/tools/amazon-review-checker/guides/report-fake-sellers" className="text-slate-600 hover:text-sky-600 transition-colors text-base font-medium flex items-center gap-2">
                   <ChevronRight className="w-4 h-4 text-sky-500" /> How to Report Fake Sellers
                </Link></li>
             </ul>
          </div>
          <div className="space-y-8">
             <h4 className="text-slate-900 font-medium text-sm uppercase tracking-[0.4em]">Compliance</h4>
             <ul className="grid grid-cols-2 gap-5 sm:flex sm:flex-col">
                <li><Link href="/tools/amazon-review-checker/disclaimer" className="text-slate-500 hover:border-sky-600 border-b-2 border-transparent transition-all text-xs font-medium uppercase tracking-widest inline-block">Disclaimer</Link></li>
                <li><Link href="/tools/amazon-review-checker/privacy-policy" className="text-slate-500 hover:border-sky-600 border-b-2 border-transparent transition-all text-xs font-medium uppercase tracking-widest inline-block">Privacy Policy</Link></li>
                <li><Link href="/tools/amazon-review-checker/terms-of-service" className="text-slate-500 hover:border-sky-600 border-b-2 border-transparent transition-all text-xs font-medium uppercase tracking-widest inline-block">Terms of Service</Link></li>
                <li><Link href="/tools/amazon-review-checker/about" className="text-slate-500 hover:border-sky-600 border-b-2 border-transparent transition-all text-xs font-medium uppercase tracking-widest inline-block">About Us</Link></li>
                <li><Link href="/tools/amazon-review-checker/contact" className="text-slate-500 hover:border-sky-600 border-b-2 border-transparent transition-all text-xs font-medium uppercase tracking-widest inline-block">Contact</Link></li>
             </ul>
          </div>
          <div className="space-y-8">
             <h4 className="text-slate-900 font-medium text-sm uppercase tracking-[0.4em]">Security Lab</h4>
             <p className="text-xs text-slate-500 font-medium leading-loose uppercase tracking-tight">
               Independent consumer protection utility. Using heuristic analysis v2.4. Results are statistical estimates based on user-provided data inputs.
             </p>
             <div className="pt-8 border-t-2 border-slate-200/50 flex items-center gap-6">
                <div className="w-16 h-16 rounded-[1.5rem] bg-emerald-50 border-2 border-emerald-100 flex items-center justify-center shadow-sm">
                   <ShieldCheck className="w-8 h-8 text-emerald-500" />
                </div>
                <div>
                   <p className="text-[11px] font-medium text-slate-900 uppercase tracking-widest">Engine Active</p>
                   <p className="text-[11px] text-emerald-600 font-medium uppercase tracking-widest animate-pulse">Scanning Secure</p>
                </div>
             </div>
          </div>
       </div>
       
       <div className="mt-20 pt-10 border-t-2 border-slate-200 text-center pb-8">
          <p className="text-[11px] font-medium text-slate-400 uppercase tracking-[0.2em]">© 2026 UtilityMania Independent Security Lab</p>
       </div>
    </footer>
  );
}
