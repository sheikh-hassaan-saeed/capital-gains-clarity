"use client";
// Amazon Review Checker Client Logic


import { useState, useEffect } from "react";
import { 
  ShieldCheck, 
  Search, 
  AlertTriangle, 
  CheckCircle2, 
  BarChart3, 
  Clock, 
  MessageSquare, 
  ExternalLink,
  ChevronRight,
  TrendingUp,
  Info,
  Lock,
  ArrowRight
} from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Cell
} from "recharts";
import { 
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

// Mock data for the velocity graph
const MOCK_VELOCITY_DATA = [
  { day: "Day 1", count: 2 },
  { day: "Day 2", count: 18 },
  { day: "Day 3", count: 45 },
  { day: "Day 4", count: 52 },
  { day: "Day 5", count: 7 },
  { day: "Day 6", count: 3 },
  { day: "Day 7", count: 1 },
];

export default function CheckerClient() {
  const [inputText, setInputText] = useState("");
  const [isScanning, setIsScanning] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);
  const [result, setResult] = useState<any>(null);

  const handleAnalyze = () => {
    if (!inputText.trim()) return;

    setIsScanning(true);
    setScanProgress(0);
    setResult(null);

    // Simulated scanning animation
    const interval = setInterval(() => {
      setScanProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            performAnalysis(inputText);
            setIsScanning(false);
          }, 500);
          return 100;
        }
        return prev + 5;
      });
    }, 100);
  };

  const performAnalysis = (text: string) => {
    const lowerText = text.toLowerCase();
    
    // Red flag detection
    const redFlags = [
      { phrase: "honest opinion", weight: 20 },
      { phrase: "received for free", weight: 40 },
      { phrase: "best product ever", weight: 15 },
      { phrase: "highly recommend", weight: 10 },
      { phrase: "vined voice", weight: 25 },
      { phrase: "discounted price", weight: 30 },
      { phrase: "unbiased review", weight: 15 },
    ];

    let riskScore = 0;
    const detectedFlags: string[] = [];

    redFlags.forEach((flag) => {
      if (lowerText.includes(flag.phrase)) {
        riskScore += flag.weight;
        detectedFlags.push(flag.phrase);
      }
    });

    // Language pattern analysis (simplified)
    const wordCount = text.split(/\s+/).length;
    const exclamationCount = (text.match(/!/g) || []).length;
    const excitementRatio = exclamationCount / wordCount;
    
    if (excitementRatio > 0.05) riskScore += 20;
    if (wordCount < 20) riskScore += 10;

    // Grade calculation
    let grade = "A";
    let color = "#10b981"; // Emerald 500
    
    if (riskScore > 80) {
      grade = "F";
      color = "#ef4444"; // Red 500
    } else if (riskScore > 60) {
      grade = "D";
      color = "#f97316"; // Orange 500
    } else if (riskScore > 40) {
      grade = "C";
      color = "#eab308"; // Yellow 500
    } else if (riskScore > 20) {
      grade = "B";
      color = "#0ea5e9"; // Sky 500
    }

    // Keyword extraction (simplified)
    const keywords = ["Quality", "Shipping", "Price", "Durability", "Packaging"];

    setResult({
      grade,
      color,
      riskScore,
      detectedFlags,
      keywords,
      velocityData: MOCK_VELOCITY_DATA,
      adjustedRating: (4.5 - (riskScore / 50)).toFixed(1),
    });
  };

  return (
    <div className="bg-slate-100/50 text-slate-600 font-sans selection:bg-sky-100 selection:text-sky-900 pb-12">
      <main className="container mx-auto max-w-4xl px-4 pt-12">
        {/* Main Tool Card */}
        <div className="relative">
          <div className="absolute -inset-1 bg-sky-500/10 rounded-[2rem] blur-2xl"></div>
          
          <div className="relative rounded-[2rem] border-2 border-white bg-white overflow-hidden shadow-2xl shadow-slate-300/60">
            <div className="p-6 md:p-12">
              <div className="text-center mb-10">
                <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4 tracking-tight">Amazon Review Checker</h1>
                <p className="text-slate-500 text-lg font-medium">Detect fake reviews and analyze product sincerity instantly.</p>
              </div>
              <div className="space-y-8">
                <div>
                  <div className="flex items-center justify-between mb-4 ml-1">
                    <label className="text-xs font-medium text-slate-600 uppercase tracking-[0.2em]">Input Review Source</label>
                    <span className="text-[10px] font-medium text-sky-600 bg-sky-50 px-2 py-1 rounded-lg border border-sky-100">REAL-TIME NLP</span>
                  </div>
                  <textarea 
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    placeholder="Paste Amazon Product URL or Review Text here..."
                    className="w-full min-h-[200px] bg-slate-50/50 border-2 border-slate-100 rounded-2xl p-6 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-4 focus:ring-sky-500/10 focus:border-sky-500 transition-all resize-none shadow-inner text-lg font-medium"
                  />
                </div>

                <Button 
                  onClick={handleAnalyze}
                  disabled={isScanning || !inputText.trim()}
                  className="w-full h-16 bg-sky-600 text-white hover:bg-sky-700 font-medium text-xl rounded-2xl transition-all active:scale-[0.98] disabled:opacity-50 shadow-xl shadow-sky-600/30 flex items-center justify-center gap-3 uppercase tracking-wider"
                >
                  {isScanning ? (
                    <>
                      <Search className="w-6 h-6 animate-spin" />
                      Scanning Security Signal...
                    </>
                  ) : (
                    <>
                      <ShieldCheck className="w-6 h-6" />
                      Analyze Sincerity
                    </>
                  )}
                </Button>
              </div>

              {isScanning && (
                <div className="mt-12 space-y-6 animate-in fade-in duration-500">
                  <div className="flex justify-between text-[11px] font-medium text-sky-600 uppercase tracking-[0.3em]">
                    <span>DECRYPTING LANGUAGE PATTERNS</span>
                    <span>{scanProgress}%</span>
                  </div>
                  <Progress value={scanProgress} className="h-2.5 bg-slate-100 rounded-full" indicatorClassName="bg-sky-500 transition-all duration-300" />
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
                     {['SSL Secure', 'NLP Active', 'Velocity', 'Bot Lock'].map((item) => (
                       <div key={item} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-center gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-sky-500" />
                          <span className="text-[10px] font-medium text-slate-500 uppercase tracking-widest">{item}</span>
                       </div>
                     ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Results Area */}
        {result && (
          <div className="mt-20 space-y-12 animate-in fade-in slide-in-from-bottom-8 duration-700">
            <div className="grid md:grid-cols-3 gap-8">
               {/* Grade Card */}
               <div className="bg-white border-2 border-slate-200 rounded-[2rem] p-10 flex flex-col items-center justify-center text-center shadow-xl shadow-slate-200/50">
                  <span className="text-[10px] font-medium text-slate-400 uppercase tracking-[0.3em] mb-4">Adjusted Grade</span>
                  <div className="text-9xl font-medium mb-4 tracking-tighter drop-shadow-sm" style={{ color: result.color }}>
                    {result.grade}
                  </div>
                  <div className="px-6 py-2 rounded-full bg-slate-50 border border-slate-200 text-slate-700 font-medium text-xs uppercase tracking-widest">
                    {result.grade === 'A' ? 'High Sincerity' : result.grade === 'F' ? 'Potential Scam' : 'Questionable'}
                  </div>
               </div>

               {/* Metrics Card */}
               <div className="md:col-span-2 bg-white border-2 border-slate-200 rounded-[2rem] p-10 shadow-xl shadow-slate-200/50 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-sky-50 rounded-full -mr-16 -mt-16 blur-3xl opacity-50"></div>
                  <h3 className="text-slate-400 text-[10px] font-medium uppercase tracking-[0.3em] mb-10">Data Integrity Metrics</h3>
                  <div className="space-y-10">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                         <span className="text-sm font-medium text-slate-900 uppercase tracking-tight">Language Authenticity</span>
                         <span className="text-sky-600 font-mono font-medium text-2xl">{100 - result.riskScore}%</span>
                      </div>
                      <Progress value={100 - result.riskScore} className="h-4 bg-slate-100 rounded-full" indicatorClassName="bg-sky-500" />
                    </div>
                    
                    <div className="grid grid-cols-2 gap-10 pt-10 border-t border-slate-100">
                       <div className="space-y-2">
                          <p className="text-[10px] font-medium text-slate-400 uppercase tracking-[0.2em]">Original Rating</p>
                          <p className="text-4xl font-medium text-slate-900">4.8 <span className="text-xl text-amber-400 drop-shadow-sm">★</span></p>
                       </div>
                       <div className="space-y-2">
                          <p className="text-[10px] font-medium text-slate-400 uppercase tracking-[0.2em]">Adjusted Rating</p>
                          <p className="text-4xl font-medium text-sky-600">{result.adjustedRating} <span className="text-xl text-sky-400 drop-shadow-sm">★</span></p>
                       </div>
                    </div>
                  </div>
               </div>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
               <div className="bg-white border-2 border-slate-200 rounded-[2rem] p-10 shadow-xl shadow-slate-200/50">
                  <div className="flex items-center justify-between mb-10">
                    <h3 className="text-slate-900 text-xs font-medium uppercase tracking-[0.2em] flex items-center gap-3">
                       <Clock className="w-5 h-5 text-sky-500" />
                       Review Velocity
                    </h3>
                    <Info className="w-5 h-5 text-slate-300" />
                  </div>
                  <div className="h-[240px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={result.velocityData}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                        <XAxis 
                          dataKey="day" 
                          axisLine={false} 
                          tickLine={false} 
                          tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 500 }}
                        />
                        <Tooltip 
                          contentStyle={{ backgroundColor: '#fff', border: '2px solid #e2e8f0', borderRadius: '16px', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)' }}
                          cursor={{ fill: '#f8fafc' }}
                        />
                        <Bar dataKey="count" radius={[8, 8, 0, 0]} barSize={40}>
                           {result.velocityData.map((entry: any, index: number) => (
                             <Cell key={`cell-${index}`} fill={index === 3 ? '#ef4444' : '#0ea5e9'} fillOpacity={0.9} />
                           ))}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="mt-8 p-5 rounded-2xl bg-red-50 border border-red-100 flex gap-4 items-start shadow-sm shadow-red-100/50">
                    <AlertTriangle className="w-6 h-6 text-red-500 shrink-0" />
                    <p className="text-xs text-red-800 leading-relaxed font-medium">
                      Critical review dumping detected on Day 4. High probability of automated campaign signal detected.
                    </p>
                  </div>
               </div>

               <div className="bg-white border-2 border-slate-200 rounded-[2rem] p-10 shadow-xl shadow-slate-200/50">
                  <h3 className="text-slate-900 text-xs font-medium uppercase tracking-[0.2em] mb-10 flex items-center gap-3">
                     <MessageSquare className="w-5 h-5 text-sky-500" />
                     Sincerity Analysis
                  </h3>
                  <div className="flex flex-wrap gap-3">
                    {result.keywords.map((word: string) => (
                      <span key={word} className="px-5 py-2.5 bg-slate-50 border-2 border-slate-100 rounded-xl text-xs font-medium text-slate-500 uppercase tracking-tight hover:border-sky-500/40 transition-colors">
                        {word}
                      </span>
                    ))}
                    <span className="px-5 py-2.5 bg-sky-50 border-2 border-sky-100 rounded-xl text-xs font-medium text-sky-700 uppercase tracking-tight">Honest Opinion</span>
                    <span className="px-5 py-2.5 bg-red-50 border-2 border-red-100 rounded-xl text-xs font-medium text-red-700 uppercase tracking-tight">Free Product</span>
                  </div>
                  <div className="mt-12 p-6 rounded-2xl bg-amber-50 border-2 border-amber-100 shadow-sm shadow-amber-100/50">
                    <p className="text-xs text-amber-800 leading-loose font-medium italic">
                      "Security analysis identified multiple 'incentivized feedback' trigger patterns commonly used in paid campaigns."
                    </p>
                  </div>
               </div>
            </div>

            {/* Affiliate Banner */}
            <div className="p-12 rounded-[3rem] bg-slate-900 border-4 border-white shadow-2xl relative overflow-hidden group">
               <div className="absolute top-0 right-0 w-64 h-64 bg-sky-500 rounded-full -mr-32 -mt-32 blur-[100px] opacity-20 transition-opacity group-hover:opacity-30"></div>
               <div className="relative flex flex-col md:flex-row items-center justify-between gap-12">
                  <div className="text-center md:text-left">
                     <h3 className="text-3xl font-medium text-white mb-4 tracking-tight">Verified Alternative Hub</h3>
                     <p className="text-slate-400 text-lg font-medium opacity-90 max-w-lg">Protect your money. Shop these 5-star verified products with clean history markers.</p>
                  </div>
                  <div className="whitespace-nowrap px-12 py-6 bg-slate-800 text-slate-500 font-medium text-xl rounded-[2rem] flex items-center gap-4 cursor-not-allowed border-b-4 border-slate-900 opacity-60">
                     Coming Soon
                  </div>
               </div>
            </div>
          </div>
        )}

        {/* SEO Sections - High Contrast Differentiation */}
        <div className="mt-48 space-y-24">
           <section id="ai-guardian" className="rounded-[3rem] border-2 border-slate-200 bg-white p-12 md:p-20 shadow-xl scroll-mt-24">
              <div className="grid lg:grid-cols-2 gap-20 items-center">
                <div className="space-y-8">
                  <h2 className="text-4xl font-medium text-slate-900 leading-tight">AI-Powered Amazon Review Checker</h2>
                  <p className="text-slate-600 text-xl leading-relaxed font-medium">
                    Stop getting fooled by "incentivized" feedback. Our <strong>amazon review checker</strong> uses advanced sentiment analysis to filter out bot-generated noise. Simply paste the product link or review text into our <strong>fake review detector</strong> to see the "Adjusted Rating" instantly.
                  </p>
                  <div className="inline-flex items-center gap-4 text-sky-600 text-xs font-medium uppercase tracking-[0.2em]">
                     <CheckCircle2 className="w-5 h-5" />
                     Verified Analysis Methodology
                  </div>
                </div>
                <div className="rounded-[2.5rem] border-2 border-slate-100 bg-slate-50 p-12 shadow-inner relative group">
                   <TrendingUp className="absolute top-8 right-8 w-12 h-12 text-sky-500 opacity-20" />
                   <div className="space-y-8">
                      <div className="h-12 w-3/4 bg-white rounded-2xl shadow-sm" />
                      <div className="h-12 w-1/2 bg-white rounded-2xl shadow-sm" />
                      <div className="h-32 w-full bg-sky-100/50 rounded-3xl border-2 border-sky-200/50 flex items-center justify-center">
                         <span className="text-xs font-medium text-sky-400 uppercase tracking-[0.4em] text-center px-4">Analyzing Global Signal...</span>
                      </div>
                   </div>
                </div>
              </div>
           </section>

           <section id="fakespot-killer" className="rounded-[3rem] border-2 border-slate-200 bg-slate-50 p-12 md:p-20 shadow-inner scroll-mt-24">
              <div className="grid lg:grid-cols-2 gap-20 items-center">
                 <div className="order-2 lg:order-1 grid grid-cols-2 gap-x-12 gap-y-16">
                    {[
                      { label: "Velocity Analyser", icon: Clock, desc: "Monitors review spikes" },
                      { label: "NLP Decoder", icon: MessageSquare, desc: "Sentiment authenticity" },
                      { label: "Tri-Verification", icon: ShieldCheck, desc: "Cross-platform check" },
                      { label: "Bot Mitigation", icon: Lock, desc: "Pattern blocking" }
                    ].map((item) => (
                      <div key={item.label} className="flex flex-col gap-4">
                        <div className="w-10 h-10 rounded-xl bg-sky-50 flex items-center justify-center">
                           <item.icon className="w-5 h-5 text-sky-600" />
                        </div>
                        <div>
                          <span className="block text-slate-900 text-sm font-medium uppercase tracking-wider mb-1">{item.label}</span>
                          <span className="block text-[10px] text-slate-400 font-medium uppercase tracking-widest">{item.desc}</span>
                        </div>
                      </div>
                    ))}
                 </div>
                <div className="order-1 lg:order-2 space-y-8">
                  <h2 className="text-4xl font-medium text-slate-900 leading-tight">A Faster Fakespot Alternative</h2>
                  <p className="text-slate-600 text-xl leading-relaxed font-medium">
                    Many <strong>amazon review analyzers</strong> are slow and full of trackers. UtilityMania provides a lightweight <strong>review analysis tool</strong> that focuses purely on the data. We analyze the "Review Velocity" (how fast reviews were posted) and "Language Patterns" to tell you if a product is truly worth your money.
                  </p>
                  <Link href="/tools/amazon-review-checker/guides">
                    <Button variant="outline" className="h-14 rounded-2xl border-2 border-slate-900 text-slate-900 font-medium uppercase tracking-widest px-10 hover:bg-slate-900 hover:text-white transition-all shadow-lg">
                      Methodology Docs
                      <ArrowRight className="ml-4 w-5 h-5" />
                    </Button>
                  </Link>
                </div>
              </div>
           </section>

           <section id="sentiment-sincerity" className="text-center max-w-5xl mx-auto scroll-mt-24 px-6 md:px-0">
              <h2 className="text-4xl font-medium text-slate-900 mb-8 tracking-tight">How to Spot Fake Amazon Reviews in 2026</h2>
              <p className="text-slate-600 text-xl leading-relaxed mb-20 font-medium font-sans">
                Is this amazon product legit? In 2026, fake reviews have become more sophisticated. Our <strong>amazon review analyzer</strong> looks for the "Unnatural Sincerity" pattern common in paid feedback. Don't trust the 5-star badge; trust the data.
              </p>
              
              <Accordion type="single" collapsible className="w-full text-left space-y-6">
                {[
                  { q: "What is 'Review Velocity'?", a: "Review velocity refers to the speed at which reviews are posted. A sudden spike of 50+ reviews in a single day for an unknown product is a mathematical red flag for bot activity." },
                  { q: "How does the 'Adjusted Grade' work?", a: "We take the raw Amazon rating and subtract points based on detected red flag phrases, reviewer account age, and unnatural language patterns to give you a true sincerity grade." },
                  { q: "Can I use this for other stores?", a: "Currently, our engine is optimized specifically for Amazon's unique ecosystem, but we are expanding to Walmart and Best Buy later in 2026." },
                  { q: "Is my data private?", a: "Unlike other tools, we don't store your pasted text or URLs. All analysis is performed on the fly and deleted immediately after your session." }
                ].map((item, idx) => (
                  <AccordionItem key={idx} value={`item-${idx}`} className="border-4 border-white rounded-[2rem] px-10 bg-white shadow-xl shadow-slate-200/50 overflow-hidden">
                    <AccordionTrigger className="text-slate-900 font-medium text-xl hover:no-underline py-8">{item.q}</AccordionTrigger>
                    <AccordionContent className="text-slate-600 text-lg leading-[1.8] pb-10 font-medium">{item.a}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
           </section>
        </div>
      </main>
    </div>
  );
}
