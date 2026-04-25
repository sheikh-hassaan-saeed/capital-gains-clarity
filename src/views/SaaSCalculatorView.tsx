"use client";

import { useState, useMemo } from 'react';
import { 
  TrendingUp, 
  Users, 
  DollarSign, 
  BarChart3, 
  ArrowUpRight, 
  ArrowDownRight,
  ShieldCheck,
  AlertTriangle,
  Zap,
  Target
} from 'lucide-react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";

export default function SaaSCalculatorView() {
  const [mrr, setMrr] = useState('50000');
  const [totalCustomers, setTotalCustomers] = useState('1000');
  const [newCustomers, setNewCustomers] = useState('100');
  const [marketingSpend, setMarketingSpend] = useState('20000');
  const [grossMargin, setGrossMargin] = useState('80');
  const [churnRate, setChurnRate] = useState(3); // 3%
  const [vcMode, setVcMode] = useState(false);
  const [churnReduction, setChurnReduction] = useState(1);

  const stats = useMemo(() => {
    const m = parseFloat(mrr) || 0;
    const tc = parseFloat(totalCustomers) || 0;
    const nc = parseFloat(newCustomers) || 0;
    const ms = parseFloat(marketingSpend) || 0;
    const gm = (parseFloat(grossMargin) || 0) / 100;
    const cr = (vcMode ? Math.max(0.1, churnRate - churnReduction) : churnRate) / 100;

    const cac = nc > 0 ? ms / nc : 0;
    const arpu = tc > 0 ? m / tc : 0;
    const ltv = cr > 0 ? (arpu * gm) / cr : 0;
    const ratio = cac > 0 ? ltv / cac : 0;
    const payback = (arpu * gm) > 0 ? cac / (arpu * gm) : 0;

    // Valuation Estimate (Standard 10x MRR for simplicity in 2026)
    const valuation = m * 12 * 10;
    const improvedValuation = vcMode ? valuation * (1 + (churnReduction * 0.15)) : valuation;

    return {
      cac,
      ltv,
      ratio,
      payback,
      arpu,
      valuation,
      improvedValuation,
      health: ratio < 3 ? 'danger' : ratio < 5 ? 'healthy' : 'scalable'
    };
  }, [mrr, totalCustomers, newCustomers, marketingSpend, grossMargin, churnRate, vcMode, churnReduction]);

  const chartData = useMemo(() => {
    const data = [];
    const baseLtv = stats.ltv;
    for (let i = 0; i <= 10; i++) {
      const cr = (churnRate - (i * 0.5)) / 100;
      const arpu = (parseFloat(mrr) || 0) / (parseFloat(totalCustomers) || 1);
      const gm = (parseFloat(grossMargin) || 0) / 100;
      const ltv = cr > 0 ? (arpu * gm) / cr : 0;
      data.push({
        churn: `${churnRate - (i * 0.5)}%`,
        ltv: Math.round(ltv),
      });
    }
    return data;
  }, [mrr, totalCustomers, grossMargin, churnRate]);

  const getHealthColor = (health: string) => {
    switch (health) {
      case 'danger': return 'text-red-400 border-red-400/20 bg-red-400/10';
      case 'healthy': return 'text-emerald-400 border-emerald-400/20 bg-emerald-400/10';
      case 'scalable': return 'text-amber-400 border-amber-400/20 bg-amber-400/10';
      default: return 'text-slate-400 border-slate-400/20 bg-slate-400/10';
    }
  };

  const getHealthLabel = (health: string) => {
    switch (health) {
      case 'danger': return 'Danger: High Burn';
      case 'healthy': return 'Healthy Growth';
      case 'scalable': return 'Highly Scalable';
      default: return 'Neutral';
    }
  };

  const handleAuditClick = () => {
    const email = "sheikhhassaansaeed@gmail.com";
    const subject = "SaaS Growth Audit Request";
    const body = `Hi Utility Mania Team,\n\nI'm interested in booking a Growth Audit for my SaaS. Here are my current metrics from the dashboard:\n\n- MRR: $${mrr}\n- CAC: $${stats.cac.toFixed(2)}\n- LTV: $${stats.ltv.toFixed(0)}\n- LTV:CAC Ratio: ${stats.ratio.toFixed(2)}x\n- CAC Payback: ${stats.payback.toFixed(1)} Months\n\nLooking forward to hearing from you!`;
    
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${email}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.open(gmailUrl, '_blank');
  };

  return (
    <div className="min-h-screen bg-[#0f172a] text-slate-200 font-sans">
      <main className="max-w-7xl mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4 tracking-tight">
            SaaS <span className="text-emerald-400">Unit Economics</span> Dashboard
          </h1>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Master your SaaS growth with 2026's most accurate financial utilities. Track CAC, LTV, and Payback periods in real-time.
          </p>
        </div>

        {/* Metric Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <div className="bg-slate-800/50 border border-slate-700 p-6 rounded-2xl backdrop-blur-sm hover:border-emerald-500/50 transition-all group">
            <div className="flex justify-between items-start mb-4">
              <div className="p-2 bg-slate-900 rounded-lg text-emerald-400 group-hover:scale-110 transition-transform">
                <Target size={24} />
              </div>
              <div className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${getHealthColor(stats.health)}`}>
                {getHealthLabel(stats.health)}
              </div>
            </div>
            <p className="text-slate-400 text-sm font-medium mb-1">Customer Acquisition Cost (CAC)</p>
            <h3 className="text-3xl font-bold text-white">${stats.cac.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</h3>
            <div className="mt-4 flex items-center text-xs text-slate-500">
              <span className="text-emerald-400 flex items-center gap-1"><ArrowDownRight size={14} /> 12%</span>
              <span className="ml-2 italic">vs last month</span>
            </div>
          </div>

          <div className="bg-slate-800/50 border border-slate-700 p-6 rounded-2xl backdrop-blur-sm hover:border-emerald-500/50 transition-all group">
            <div className="flex justify-between items-start mb-4">
              <div className="p-2 bg-slate-900 rounded-lg text-emerald-400 group-hover:scale-110 transition-transform">
                <Zap size={24} />
              </div>
            </div>
            <p className="text-slate-400 text-sm font-medium mb-1">Lifetime Value (LTV)</p>
            <h3 className="text-3xl font-bold text-white">${stats.ltv.toLocaleString(undefined, { minimumFractionDigits: 0, maximumFractionDigits: 0 })}</h3>
            <div className="mt-4 flex items-center text-xs text-slate-500">
              <span className="text-emerald-400 flex items-center gap-1"><ArrowUpRight size={14} /> 8.4%</span>
              <span className="ml-2 italic">vs last month</span>
            </div>
          </div>

          <div className="bg-slate-800/50 border border-slate-700 p-6 rounded-2xl backdrop-blur-sm hover:border-emerald-500/50 transition-all group">
            <div className="flex justify-between items-start mb-4">
              <div className="p-2 bg-slate-900 rounded-lg text-emerald-400 group-hover:scale-110 transition-transform">
                <BarChart3 size={24} />
              </div>
            </div>
            <p className="text-slate-400 text-sm font-medium mb-1">LTV : CAC Ratio</p>
            <h3 className={`text-3xl font-bold ${stats.ratio >= 3 ? 'text-emerald-400' : 'text-red-400'}`}>
              {stats.ratio.toFixed(2)}x
            </h3>
            <div className="mt-4 flex items-center justify-between text-[10px] text-slate-500 font-bold uppercase tracking-tighter">
              <span>LTV: ${Math.round(stats.ltv).toLocaleString()}</span>
              <span className="mx-2 opacity-30">/</span>
              <span>CAC: ${Math.round(stats.cac).toLocaleString()}</span>
            </div>
          </div>

          <div className="bg-slate-800/50 border border-slate-700 p-6 rounded-2xl backdrop-blur-sm hover:border-emerald-500/50 transition-all group">
            <div className="flex justify-between items-start mb-4">
              <div className="p-2 bg-slate-900 rounded-lg text-emerald-400 group-hover:scale-110 transition-transform">
                <TrendingUp size={24} />
              </div>
            </div>
            <p className="text-slate-400 text-sm font-medium mb-1">CAC Payback Period</p>
            <h3 className="text-3xl font-bold text-white">{stats.payback.toFixed(1)} Months</h3>
            <div className="mt-4 flex items-center text-xs text-slate-500">
              <span className="italic">Lower is better</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Inputs Section */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-slate-800/80 border border-slate-700 p-8 rounded-3xl shadow-xl">
              <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                <ShieldCheck className="text-emerald-400" />
                Control Panel
              </h2>
              
              <div className="space-y-5">
                <div>
                  <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Monthly Recurring Revenue (MRR)</label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 font-bold">$</span>
                    <input 
                      type="number" 
                      value={mrr} 
                      onChange={(e) => setMrr(e.target.value)}
                      className="w-full bg-slate-900 border border-slate-700 rounded-xl py-3 pl-8 pr-4 text-white focus:outline-none focus:border-emerald-500 transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-2">Total Customers</label>
                    <input 
                      type="number" 
                      value={totalCustomers} 
                      onChange={(e) => setTotalCustomers(e.target.value)}
                      className="w-full bg-slate-900 border border-slate-700 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-emerald-500 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-2">New Customers</label>
                    <input 
                      type="number" 
                      value={newCustomers} 
                      onChange={(e) => setNewCustomers(e.target.value)}
                      className="w-full bg-slate-900 border border-slate-700 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-emerald-500 transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">S&M Spend (Last Month)</label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 font-bold">$</span>
                    <input 
                      type="number" 
                      value={marketingSpend} 
                      onChange={(e) => setMarketingSpend(e.target.value)}
                      className="w-full bg-slate-900 border border-slate-700 rounded-xl py-3 pl-8 pr-4 text-white focus:outline-none focus:border-emerald-500 transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-2">Gross Margin %</label>
                    <input 
                      type="number" 
                      value={grossMargin} 
                      onChange={(e) => setGrossMargin(e.target.value)}
                      className="w-full bg-slate-900 border border-slate-700 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-emerald-500 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-2">Monthly Churn %</label>
                    <input 
                      type="number" 
                      value={churnRate} 
                      onChange={(e) => setChurnRate(parseFloat(e.target.value) || 0)}
                      className="w-full bg-slate-900 border border-slate-700 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-emerald-500 transition-colors"
                    />
                  </div>
                </div>

                <div className="pt-6 border-t border-slate-700">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <TrendingUp className="text-emerald-400" size={18} />
                      <span className="text-sm font-bold text-white">VC Optimization Mode</span>
                    </div>
                    <Switch 
                      checked={vcMode}
                      onCheckedChange={setVcMode}
                    />
                  </div>
                  
                  {vcMode && (
                    <div className="space-y-4 animate-in fade-in slide-in-from-top-2 duration-300">
                      <div className="flex justify-between items-end">
                        <label className="text-[10px] font-semibold text-slate-400 uppercase">Churn Reduction Strategy</label>
                        <span className="text-emerald-400 text-sm font-bold">-{churnReduction}%</span>
                      </div>
                      <Slider 
                        value={[churnReduction]} 
                        min={0.1} 
                        max={3} 
                        step={0.1} 
                        onValueChange={(val) => setChurnReduction(val[0])}
                        className="py-2"
                      />
                      <p className="text-[10px] text-slate-500 italic">
                        Reducing churn by {churnReduction}% improves LTV by {(((stats.ltv / ((stats.arpu * (parseFloat(grossMargin)/100)) / (churnRate/100))) - 1) * 100).toFixed(0)}%.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="bg-emerald-500/10 border border-emerald-500/20 p-6 rounded-2xl text-center">
              <h4 className="text-white font-bold mb-2">Scale your SaaS with 2026's Top Automation Agency</h4>
              <p className="text-slate-400 text-sm mb-4">Lower your CAC by 40% with AI-driven lead gen.</p>
              <button 
                onClick={handleAuditClick}
                className="inline-flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-[#0f172a] font-bold py-3 px-6 rounded-xl w-full transition-all"
              >
                Book a Growth Audit
              </button>
            </div>
          </div>

          {/* Visualization Section */}
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-slate-800/50 border border-slate-700 p-8 rounded-3xl">
              <h3 className="text-lg font-bold text-white mb-8 flex items-center gap-2">
                <BarChart3 className="text-emerald-400" size={20} />
                LTV Projection by Churn Rate
              </h3>
              <div className="h-[350px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData}>
                    <defs>
                      <linearGradient id="colorLtv" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                    <XAxis 
                      dataKey="churn" 
                      stroke="#94a3b8" 
                      fontSize={12} 
                      tickLine={false} 
                      axisLine={false}
                      label={{ value: 'Monthly Churn %', position: 'insideBottom', offset: -5, fill: '#94a3b8', fontSize: 10 }}
                    />
                    <YAxis 
                      stroke="#94a3b8" 
                      fontSize={12} 
                      tickLine={false} 
                      axisLine={false}
                      tickFormatter={(val) => `$${(val/1000).toFixed(0)}k`}
                    />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '12px' }}
                      itemStyle={{ color: '#10b981' }}
                    />
                    <Area 
                      type="monotone" 
                      dataKey="ltv" 
                      stroke="#10b981" 
                      strokeWidth={3}
                      fillOpacity={1} 
                      fill="url(#colorLtv)" 
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-slate-800/30 border border-slate-700/50 p-6 rounded-2xl">
                <h4 className="text-slate-400 text-xs font-bold uppercase mb-4 tracking-widest">Est. Valuation (2026 Benchmarks)</h4>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-bold text-white">
                    ${(stats.improvedValuation / 1000000).toFixed(1)}M
                  </span>
                  {vcMode && (
                    <span className="text-emerald-400 text-sm font-bold flex items-center gap-1">
                      <ArrowUpRight size={14} /> +{(((stats.improvedValuation / stats.valuation) - 1) * 100).toFixed(1)}%
                    </span>
                  )}
                </div>
                <p className="text-slate-500 text-[10px] mt-2">Based on 10x Revenue Multiple</p>
              </div>

              <div className="bg-slate-800/30 border border-slate-700/50 p-6 rounded-2xl">
                <h4 className="text-slate-400 text-xs font-bold uppercase mb-4 tracking-widest">Monthly Profit (Gross)</h4>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-bold text-white">
                    ${((parseFloat(mrr) || 0) * (parseFloat(grossMargin) / 100)).toLocaleString(undefined, { maximumFractionDigits: 0 })}
                  </span>
                </div>
                <p className="text-slate-500 text-[10px] mt-2">Before OpEx & S&M</p>
              </div>
            </div>
          </div>
        </div>

        {/* Content Section for SEO */}
        <div className="mt-24 max-w-4xl mx-auto prose prose-invert prose-emerald">
          <h2 className="text-3xl font-bold text-white mb-6">Why the LTV:CAC Ratio is Your Most Important Metric</h2>
          <p>
            In 2026, venture capitalists have stopped chasing "Top Line Revenue." They are chasing efficiency. The LTV CAC ratio is the ultimate truth-teller for your business. It tells you exactly how many dollars of value you get back for every $1 you spend on marketing.
          </p>
          
          <div className="bg-slate-800/50 border-l-4 border-emerald-500 p-6 my-8 rounded-r-xl">
            <h3 className="text-white mt-0">The 3:1 Rule in 2026</h3>
            <p className="mb-0">
              The industry benchmark for a healthy SaaS is an LTV:CAC ratio of 3:1. 
              If you are at 1:1, you are essentially trading dollars and will eventually run out of cash. 
              If you are at 5:1, you are actually under-spending—you should be more aggressive with your marketing to capture more of the market.
            </p>
          </div>

          <h3>How to Improve Your Ratio</h3>
          <ul>
            <li><strong>Reduce CAC:</strong> Automate your lead generation to lower human labor costs. Our AI tools can help streamline your funnel.</li>
            <li><strong>Increase LTV:</strong> Focus on "Net Revenue Retention" by upselling existing customers.</li>
            <li><strong>Control Churn:</strong> Even a 1% reduction in churn can double your LTV over 24 months. Our SaaS unit economics calculator helps you model these scenarios.</li>
          </ul>
        </div>
      </main>
    </div>
  );
}
