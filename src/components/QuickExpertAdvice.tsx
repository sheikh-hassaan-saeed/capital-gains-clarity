import React from 'react';
import { Sparkles, CheckCircle2 } from 'lucide-react';

interface AdviceProps {
  stateName: string;
  maxRate: string;
  taxType: string;
}

export default function QuickExpertAdvice({ stateName, maxRate, taxType }: AdviceProps) {
  return (
    <div className="bg-gradient-to-br from-indigo-600 to-violet-700 rounded-[2.5rem] p-8 md:p-12 text-white shadow-2xl relative overflow-hidden my-12">
      <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32 blur-3xl" />
      
      <div className="flex items-center gap-2 mb-8 bg-white/20 w-fit px-4 py-1.5 rounded-full backdrop-blur-md border border-white/10">
        <Sparkles size={16} className="text-yellow-300" />
        <span className="text-xs font-bold uppercase tracking-widest">AI-Powered Tax Insights</span>
      </div>

      <h2 className="text-3xl md:text-4xl font-extrabold mb-8 leading-tight">
        Key {stateName} Tax <br/><span className="text-indigo-200">Takeaways for 2026</span>
      </h2>

      <div className="grid md:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div className="flex gap-4">
            <div className="mt-1 shrink-0 bg-white/20 p-2 rounded-lg backdrop-blur-md border border-white/10 h-fit">
              <CheckCircle2 size={18} className="text-emerald-300" />
            </div>
            <div>
              <p className="font-bold text-lg mb-1">Tax System</p>
              <p className="text-indigo-100 text-sm leading-relaxed">
                {stateName} utilizes a <strong>{taxType}</strong> system. This means your capital gains are {taxType === 'none' ? 'not taxed at the state level' : `taxed according to ${stateName}'s specific brackets`}.
              </p>
            </div>
          </div>
          
          <div className="flex gap-4">
            <div className="mt-1 shrink-0 bg-white/20 p-2 rounded-lg backdrop-blur-md border border-white/10 h-fit">
              <CheckCircle2 size={18} className="text-emerald-300" />
            </div>
            <div>
              <p className="font-bold text-lg mb-1">Max Liability</p>
              <p className="text-indigo-100 text-sm leading-relaxed">
                Expect a maximum state rate of <strong>{maxRate}</strong>. Combined with Federal rates (up to 20% + 3.8% NIIT), your total liability can reach up to {(parseFloat(maxRate) + 23.8).toFixed(1)}%.
              </p>
            </div>
          </div>
        </div>

        <div className="bg-black/20 rounded-3xl p-6 border border-white/5 backdrop-blur-md">
          <p className="text-xs font-bold uppercase tracking-widest text-indigo-200 mb-4">Quick Reference Table</p>
          <div className="space-y-4">
            <div className="flex justify-between border-b border-white/10 pb-2">
              <span className="text-sm text-indigo-100">Federal LTCG Rate</span>
              <span className="text-sm font-bold">0% - 20%</span>
            </div>
            <div className="flex justify-between border-b border-white/10 pb-2">
              <span className="text-sm text-indigo-100">{stateName} State Rate</span>
              <span className="text-sm font-bold">{maxRate}</span>
            </div>
            <div className="flex justify-between border-b border-white/10 pb-2">
              <span className="text-sm text-indigo-100">NIIT Surcharge</span>
              <span className="text-sm font-bold">3.8%</span>
            </div>
            <div className="flex justify-between font-bold text-indigo-200 pt-2">
              <span>Total Estimated Max</span>
              <span>{(parseFloat(maxRate) + 23.8).toFixed(1)}%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
