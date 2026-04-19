"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Zap, Activity, ArrowRight, Moon, Utensils, Cigarette, Dumbbell } from "lucide-react";

const AgeGapVisualizer = () => {
  const [baseAge, setBaseAge] = useState(40);
  const [habits, setHabits] = useState({
    sleep: true,
    diet: true,
    stress: false,
    exercise: true,
    smoking: false
  });

  const getBiologicalAge = () => {
    let delta = 0;
    if (!habits.sleep) delta += 3;
    if (!habits.diet) delta += 4;
    if (habits.stress) delta += 5;
    if (!habits.exercise) delta += 3;
    if (habits.smoking) delta += 10;

    // Counter-balance for good habits
    if (habits.sleep && habits.diet && habits.exercise && !habits.smoking && !habits.stress) delta -= 5;

    return baseAge + delta;
  };

  const bioAge = getBiologicalAge();
  const diff = bioAge - baseAge;

  return (
    <div className="my-16 p-8 md:p-12 rounded-[2.5rem] glass-strong border-white shadow-2xl overflow-hidden relative group text-left">
      <div className="relative z-10">
        <div className="flex items-center gap-3 mb-8">
          <Activity className="h-6 w-6 text-purple-600" />
          <h3 className="text-xl font-black text-slate-900 tracking-tight uppercase">The Longevity Visualizer</h3>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div>
              <label className="text-[10px] font-black text-purple-600 uppercase tracking-widest mb-4 block">Current Chronological Age: {baseAge}</label>
              <input
                type="range"
                min="18"
                max="90"
                value={baseAge}
                onChange={(e) => setBaseAge(parseInt(e.target.value))}
                className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-purple-500"
              />
            </div>

            <div className="space-y-4">
              <p className="text-[10px] font-black text-purple-600/60 uppercase tracking-widest mb-4">Habit Assessment</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {[
                  { key: 'sleep', label: '7-9h Quality Sleep', icon: Moon },
                  { key: 'diet', label: 'Polyphenol-Rich Diet', icon: Utensils },
                  { key: 'stress', label: 'Chronic High Stress', icon: Activity },
                  { key: 'exercise', label: 'Consistent Exercise', icon: Dumbbell },
                  { key: 'smoking', label: 'Active Smoking', icon: Cigarette },
                ].map((habit) => (
                  <button
                    key={habit.key}
                    onClick={() => setHabits(prev => ({ ...prev, [habit.key]: !prev[habit.key as keyof typeof habits] }))}
                    className={`flex items-center gap-3 p-3 rounded-xl border transition-all text-[10px] font-black uppercase tracking-tight ${habits[habit.key as keyof typeof habits]
                      ? 'bg-purple-500/10 border-purple-500/40 text-purple-600 shadow-sm'
                      : 'bg-white/40 border-white text-slate-400 hover:border-slate-300'
                      }`}
                  >
                    <habit.icon className="h-4 w-4" />
                    {habit.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-col items-center justify-center p-8 rounded-[2rem] glass-strong border-white shadow-lg">
            <div className="text-[10px] font-black text-purple-600/60 mb-2 uppercase tracking-tight">Predicted Biological Age</div>
            <div className="text-7xl font-black text-slate-900 mb-2 tracking-tighter">
              {bioAge}
            </div>
            <div className={`px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest ${diff <= 0 ? 'bg-green-100 text-green-600 shadow-sm border border-green-200' : 'bg-red-100 text-red-600 animate-pulse border border-red-200'}`}>
              {diff === 0 ? "In Equilibrium" : diff < 0 ? `${Math.abs(diff)}yr Decelerated` : `${diff}yr Accelerated`}
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Orbs */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500/5 blur-[100px] rounded-full" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-violet-500/5 blur-[100px] rounded-full" />
    </div>
  );
};

const BlogPost_Longevity = () => {
  const [methActive, setMethActive] = useState(false);
  const toolBase = "/tools/chronological-age-calculator";

  return (
    <main className="min-h-screen pb-24 bg-gradient-to-br from-slate-50 via-blue-50/30 to-slate-50 text-slate-700 selection:bg-purple-500 selection:text-white text-left">
      {/* Article Header */}
      <div className="container max-w-4xl pt-16 md:pt-24 pb-12 font-sans">
        <Link
          href={`${toolBase}/blog`}
          className="inline-flex items-center gap-2 text-sm font-bold text-purple-600 hover:gap-3 transition-all mb-8"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Blogs
        </Link>

        <h1 className="text-2xl md:text-5xl lg:text-6xl font-medium mb-8 text-black font-sans flex flex-col items-start gap-2">
          <span className="leading-tight">Chronological vs. <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-violet-600">Biological Age:</span></span>
          <span className="leading-tight opacity-80">Why Your Birthday is Lying to You</span>
        </h1>

        <div className="flex flex-wrap items-center gap-6 text-[10px] font-medium uppercase tracking-[0.1em] text-purple-600/60 mb-16">

          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full glass border-purple-500/20">
            <Zap className="h-3 w-3" /> Bio-Aging Science
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full glass border-violet-500/20">
            <span className="w-1.5 h-1.5 rounded-full bg-violet-500 animate-pulse" />
            Live Insights
          </div>
        </div>

        {/* Introduction */}
        <div className="prose prose-slate max-w-none 
          prose-p:text-lg prose-p:leading-[1.7] prose-p:text-slate-600 prose-p:mb-12 font-medium text-left
          prose-h2:text-2xl prose-h2:md:text-3xl prose-h2:font-medium prose-h2:mt-16 prose-h2:mb-6 prose-h2:text-slate-900
          prose-h3:text-xl prose-h3:font-medium prose-h3:mt-10 prose-h3:mb-4 prose-h3:text-slate-900">
          <p>
            You have two birthdays. One is marked on your driver's license—that is your <strong>chronological age</strong>. The other is written in your DNA, your blood, and your cells—that is your <strong>biological age</strong>.
          </p>
          <p>
            In 2026, longevity science has hit a breakthrough: we now know that chronological age is a poor predictor of how long you will live. Two people can both be 40 years old on our chronological age calculator, yet one may have the heart and lungs of a 30-year-old, while the other's body functions like a 55-year-old.
          </p>

          <AgeGapVisualizer />

          <h2 className="text-2xl md:text-3xl font-medium mt-16 mb-6 text-slate-900">What is Biological Age? (The "Phenotypic" Truth)</h2>
          <p>
            While chronological age simply measures the number of times you have orbited the sun, biological age (or physiological age) measures the functional state of your organs and systems. It is a snapshot of your healthspan—the period of life spent in good health.
          </p>

          {/* Interactive Bento Tiles */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-16">
            <div className="p-8 rounded-[2.5rem] glass-strong border-white/60 space-y-6 shadow-sm">
              <h4 className="text-[10px] font-semibold text-purple-600 uppercase tracking-widest">The Telomere Clock</h4>
              <div className="flex items-center gap-4 py-8">
                {[0.4, 0.6, 0.8, 1.0].map((h, i) => (
                  <div key={i} className="flex-1 space-y-2">
                    <div className="w-full bg-gradient-to-t from-purple-600 to-indigo-400 rounded-lg shadow-lg shadow-purple-500/20" style={{ height: `${h * 40}px` }} />
                    <div className="w-full h-1 bg-slate-200 rounded-full" />
                  </div>
                ))}
              </div>
              <p className="text-xs text-slate-400 font-medium whitespace-nowrap overflow-hidden text-ellipsis">Visual representation of DNA caps. Shorter caps = Accelerated aging.</p>
            </div>

            <div className="p-8 rounded-[2.5rem] glass-strong border-white/60 space-y-6 shadow-sm">
              <div className="flex justify-between items-center text-left">
                <h4 className="text-[10px] font-semibold text-violet-600 uppercase tracking-widest">DNA Methylation</h4>
                <button
                  onClick={() => setMethActive(!methActive)}
                  className={`w-10 h-5 rounded-full relative transition-colors ${methActive ? 'bg-violet-600' : 'bg-slate-300'}`}
                >
                  <div className={`absolute top-1 w-3 h-3 bg-white rounded-full transition-all ${methActive ? 'left-6' : 'left-1'}`} />
                </button>
              </div>
              <div className="py-4 space-y-4">
                <div className="flex justify-between items-center text-[12px] font-semibold uppercase tracking-tight text-left">
                  <span className={methActive ? 'text-slate-900 border-b-2 border-purple-500 pb-1' : 'text-slate-400'}>Gene Expressed</span>
                  <span className={!methActive ? 'text-slate-900 border-b-2 border-slate-500 pb-1' : 'text-slate-400'}>Gene Silenced</span>
                </div>
                <div className={`h-2 rounded-full overflow-hidden flex ${methActive ? 'bg-violet-600/10' : 'bg-slate-100'}`}>
                  <div className={`h-full bg-violet-600 transition-all duration-700 ${methActive ? 'w-20' : 'w-full'}`} />
                </div>
              </div>
              <p className="text-xs text-slate-400 font-medium">Toggle lifestyle factors: Stress and diet "turn on/off" specific aging genes.</p>
            </div>
          </div>

          <h2 className="text-2xl md:text-3xl font-medium mt-16 mb-6 text-slate-900">The "Age Gap": Why the Difference Matters</h2>
          <p>
            Research published in 2025/2026 shows that individuals whose biological age is higher than their chronological age have a significantly higher risk of age-related diseases, regardless of their actual birth year.
          </p>
          <ul className="space-y-4 my-8 list-none p-0">
            <li className="flex gap-4 p-6 rounded-2xl glass-strong border-red-200 bg-red-50/30 text-left">
              <span className="text-red-600 font-black text-[10px] uppercase tracking-widest shrink-0">Accelerated Aging:</span>
              <span className="text-sm font-medium">When your cells are "older" than your calendar years. Often caused by high stress, poor sleep, or environmental toxins.</span>
            </li>
            <li className="flex gap-4 p-6 rounded-2xl glass-strong border-purple-200 bg-purple-50/30 text-left">
              <span className="text-purple-600 font-black text-[10px] uppercase tracking-widest shrink-0">Decelerated Aging:</span>
              <span className="text-sm font-medium text-slate-700">The "Biohacker's Goal." When your lifestyle interventions have kept your cellular function "younger" than your birth year.</span>
            </li>
          </ul>

          <h2 className="text-2xl md:text-3xl font-medium mt-16 mb-6 text-slate-900">Can You Reverse Your Biological Age?</h2>
          <p>
            Unlike your chronological age, which is an immutable mathematical fact, your biological age is plastic. Clinical trials using "Epigenetic Reprogramming" and targeted lifestyle changes have shown that it is possible to reduce your biological age by 3 to 5 years in as little as 8 weeks.
          </p>

          <div className="my-16 grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
            {[
              { t: "Targeted Nutrition", d: "High intake of polyphenols (berries, green tea) to support DNA repair." },
              { t: "Sleep Hygiene", d: "Prioritizing Deep Sleep and REM to clear metabolic waste from the brain." },
              { t: "Hormetic Stress", d: "Cold plunges or HIIT to trigger cellular cleanup (Autophagy)." },
            ].map((item, i) => (
              <div key={i} className="p-6 rounded-3xl glass border-white/60 shadow-sm">
                <h4 className="text-slate-900 font-black text-sm mb-2">{item.t}</h4>
                <p className="text-xs text-slate-500 leading-relaxed font-medium">{item.d}</p>
              </div>
            ))}
          </div>

          <h2 className="text-2xl md:text-3xl font-medium mt-16 mb-6 text-slate-900">Frequently Asked Questions</h2>
          <div className="space-y-6 text-left">
            {[
              { q: "How do I calculate my biological age at home?", a: "While our online chronological age calculator gives you your exact calendar age, biological age requires a blood test or a saliva-based 'Epigenetic Clock' kit." },
              { q: "Is biological age more accurate than chronological age?", a: "For predicting disease risk and mortality, yes. Chronological age is useful for legal records and standardized testing, but biological age is the gold standard for health." },
              { q: "Does my biological age change quickly?", a: "It can! Major life stressors (like surgery or pregnancy) can temporarily spike your biological age, but healthy recovery can bring it back down." },
            ].map((item) => (
              <div key={item.q} className="p-8 rounded-[2rem] glass-strong border-white/80 border-l-4 border-l-violet-500 shadow-sm">
                <h4 className="font-semibold text-slate-900 mb-4 flex gap-3 text-base"><HelpIcon className="h-5 w-5 text-violet-500 hidden md:block mt-0.5" /> {item.q}</h4>
                <p className="text-sm text-slate-600 leading-relaxed md:pl-8 font-medium">{item.a}</p>
              </div>
            ))}
          </div>

          <div className="mt-24 pt-16 border-t border-slate-200 text-left">
            <h3 className="text-xl md:text-2xl font-medium mb-8 text-slate-900">Continue Reading</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Link href={`${toolBase}/blog/how-to-calculate-chronological-age-for-testing`} className="group p-8 rounded-[2.5rem] bg-white border border-slate-100 hover:border-purple-200 transition-all shadow-sm no-underline">
                <h4 className="font-bold text-slate-900 group-hover:text-purple-600 transition-colors no-underline">How to Calculate Age for Testing &rarr;</h4>
                <p className="text-sm text-slate-500 mt-2 no-underline">The professional guide to manual age calculation.</p>
              </Link>
              <Link href={`${toolBase}/blog/age-in-days-weeks-seconds`} className="group p-8 rounded-[2.5rem] bg-white border border-slate-100 hover:border-purple-200 transition-all shadow-sm no-underline">
                <h4 className="font-bold text-slate-900 group-hover:text-purple-600 transition-colors no-underline">Age in Days, Weeks & Seconds &rarr;</h4>
                <p className="text-sm text-slate-500 mt-2 no-underline">See your life journey in precise detail.</p>
              </Link>
            </div>
          </div>
        </div>

        {/* CTA Box */}
        <div className="mt-24 p-12 rounded-[3.5rem] bg-slate-900 text-center relative overflow-hidden group shadow-2xl">
          <div className="relative z-10">
            <h2 className="text-white text-3xl font-black tracking-tight mb-4 leading-tight">Your Birthday is fixed,<br />but your cells are plastic.</h2>
            <p className="text-white/40 mb-10 max-w-sm mx-auto font-bold text-sm">Verify your exact chronological age for legal and clinical records using our precision tool.</p>
            <Link href={toolBase}>
              <button className="bg-gradient-to-r from-purple-500 to-violet-500 text-white px-10 py-5 rounded-full font-black uppercase tracking-[0.2em] text-[10px] hover:scale-105 active:scale-95 transition-all flex items-center gap-3 mx-auto shadow-xl shadow-purple-500/40">
                Calculate My Legal Age <ArrowRight className="h-4 w-4" />
              </button>
            </Link>
          </div>
          {/* Scanline Effect */}
          <div className="absolute top-0 left-0 w-full h-1 bg-purple-500/20 animate-[moveVertical_3s_linear_infinite]" />
        </div>
      </div>
    </main>
  );
};

const HelpIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <circle cx="12" cy="12" r="10" strokeWidth="2" opacity="0.2" />
    <path strokeLinecap="round" strokeWidth="2" d="M12 16h.01M12 8c.5-1 2-1 2 1s-1.5 2-2 2" />
  </svg>
);

export default BlogPost_Longevity;
