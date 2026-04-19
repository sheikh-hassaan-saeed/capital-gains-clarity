"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Calculator, Heart, Baby } from "lucide-react";

const MythBusterCard = ({ question, answer, fact }: { question: string; answer: boolean; fact: string }) => {
  const [revealed, setRevealed] = useState(false);

  return (
    <div
      className={`relative p-6 rounded-[2rem] border transition-all duration-500 cursor-pointer overflow-hidden text-left ${revealed ? 'bg-white/80 border-purple-200/50 shadow-xl' : 'bg-white/40 border-white/20 hover:bg-white/60'
        }`}
      onClick={() => setRevealed(!revealed)}
    >
      <div className="flex justify-between items-start mb-4">
        <h4 className="font-bold text-sm pr-8 text-neutral-800">{question}</h4>
        <div className={`p-1.5 rounded-full ${revealed ? (answer ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600') : 'bg-purple-100 text-purple-600'}`}>
          <HelpIcon className="h-4 w-4" />
        </div>
      </div>

      {revealed && (
        <div className="animate-in fade-in slide-in-from-top-2 duration-500">
          <div className={`text-[10px] font-black uppercase tracking-widest mb-2 ${answer ? 'text-green-600' : 'text-red-600'}`}>
            {answer ? "True" : "False"}
          </div>
          <p className="text-xs text-neutral-600 leading-relaxed italic border-l-2 border-pink-200 pl-3">
            {fact}
          </p>
        </div>
      )}
      {!revealed && (
        <p className="text-[10px] text-purple-400 font-medium uppercase tracking-wider animate-pulse">Click to reveal the truth</p>
      )}
    </div>
  );
};

const HelpIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <circle cx="12" cy="12" r="10" strokeWidth="2" opacity="0.2" />
    <path strokeLinecap="round" strokeWidth="2" d="M12 16h.01M12 8c.5-1 2-1 2 1s-1.5 2-2 2" />
  </svg>
);

const BlogPost_PreemieAge = () => {
  const toolBase = "/tools/chronological-age-calculator";

  return (
    <main className="min-h-screen pb-24 bg-gradient-to-b from-pink-50/50 via-indigo-50/30 to-white selection:bg-pink-100 text-left px-2 md:px-0">
      {/* Article Header */}
      <div className="container max-w-4xl pt-16 md:pt-24 pb-12 font-sans">
        <Link
          href={`${toolBase}/blog`}
          className="inline-flex items-center gap-2 text-sm font-bold text-pink-500 hover:gap-3 transition-all mb-8"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Blogs
        </Link>

        <h1 className="text-2xl md:text-4xl lg:text-5xl font-medium mb-8 text-neutral-800 font-sans flex flex-col items-start gap-2">
          <span className="leading-tight">Understanding Corrected Age:</span>
          <span className="bg-gradient-to-r from-purple-500 to-indigo-500 bg-clip-text text-transparent leading-tight">The Ultimate Guide for Parents</span>
        </h1>

        <div className="flex flex-wrap items-center gap-6 text-sm font-black uppercase tracking-widest text-purple-600 mb-12">
          <div className="flex items-center gap-2">
            <Baby className="h-4 w-4" /> Parental Support
          </div>
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-300" />
            Empowerment
          </div>
        </div>

        {/* Introduction */}
        <div className="prose prose-purple max-w-none 
          prose-p:text-lg prose-p:leading-[1.7] prose-p:text-neutral-600 prose-p:mb-12 font-medium text-left
          prose-h2:text-2xl prose-h2:md:text-3xl prose-h2:font-medium prose-h2:mt-16 prose-h2:mb-6 prose-h2:text-neutral-800
          prose-h3:text-xl prose-h3:font-medium prose-h3:mt-10 prose-h3:mb-4 prose-h3:text-neutral-800">

          <p>
            If your little one arrived earlier than expected, you probably have two important dates etched in your heart: the day they were born and the day they were supposed to be born. In the world of pediatrics, these two dates create two different ages: <strong>Chronological Age</strong> and <strong>Corrected Age</strong>.
          </p>
          <p>
            Seeing your baby "miss" milestones based on their birthday can be stressful. But here is the secret: <strong>Your baby isn't behind; they are simply on their own unique timeline.</strong> In this guide, we’ll explain the gestational age correction formula, why doctors use it, and when your "preemie" will finally catch up.
          </p>

          <h2 className="text-2xl md:text-3xl font-semibold tracking-normal mt-16 mb-6 text-neutral-800">What is Corrected Age? (The "Due Date" Reset)</h2>
          <p>
            Corrected age (also known as adjusted age) is the age your baby would be if they had been born on their original due date.
          </p>
          <p>
            Think of it this way: If a baby is born 2 months early, they spent those 2 months growing in an incubator instead of the womb. It is unrealistic to expect them to reach the same milestones as a full-term baby who had those extra 8 weeks of "internal" development.
          </p>

          {/* Simple Math Box */}
          <div className="my-12 p-12 rounded-[3.5rem] bg-gradient-to-br from-purple-600 to-indigo-700 text-white shadow-2xl shadow-purple-200/50 text-center relative overflow-hidden group border-4 border-white">
            <div className="relative z-10">
              <h3 className="text-white text-xl font-semibold mb-4 uppercase tracking-widest">The Precision Formula</h3>
              <div className="text-2xl md:text-3xl font-medium mb-8 leading-tight">
                Corrected Age = <br className="md:hidden" /> Chronological Age - <br className="md:hidden" /> Weeks of Prematurity
              </div>
              <p className="text-slate-900 text-base font-semibold max-w-xl mx-auto leading-relaxed bg-white/95 p-8 rounded-[2rem] shadow-xl shadow-amber-500/10 border-2 border-amber-200/50 relative">
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-amber-400 text-slate-900 px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest shadow-lg">Case Study</span>
                Example: If your baby is 16 weeks old (Chronological) but was born 8 weeks early, their corrected age is 8 weeks.
              </p>
            </div>
            <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-white/10 rounded-full blur-3xl group-hover:scale-125 transition-transform duration-700" />
          </div>

          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mt-16 mb-6 text-neutral-800">Why Corrected Age is a "Parental Superpower"</h2>
          <p>
            Using corrected age for premature babies prevents unnecessary worry. It helps you understand that:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 my-10">
            {[
              { title: "Feeding", color: "bg-pink-100/50 text-pink-600", desc: "A 4-month-old preemie might not be ready for solids because their digestive system has a 'corrected age' of only 2 months." },
              { title: "Sleep", color: "bg-indigo-100/50 text-indigo-600", desc: "Their sleep cycles are based on brain maturity, which follows the due date, not the birthday." },
              { title: "Growth", color: "bg-amber-100/50 text-amber-600", desc: "Pediatricians use special preemie growth charts to ensure your baby is gaining weight appropriately for their adjusted size." },
            ].map((item) => (
              <div key={item.title} className={`${item.color} rounded-[2rem] p-8 text-left`}>
                <h4 className="font-semibold uppercase tracking-widest text-xs mb-4">{item.title}</h4>
                <p className="text-neutral-700 text-sm leading-relaxed font-semibold">{item.desc}</p>
              </div>
            ))}
          </div>

          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mt-16 mb-6 text-neutral-800">When Do Premature Babies "Catch Up"?</h2>
          <p>
            The most common question parents ask is, "When can we stop correcting?" According to the American Academy of Pediatrics (AAP), most health professionals recommend using corrected age until your child is <strong>2 to 3 years old</strong>. By this time, most premature children have "caught up" to their peers, and the small gap in weeks no longer makes a significant developmental difference.
          </p>

          {/* Milestone Bento Grid */}
          <div className="my-20 space-y-8">
            <div className="text-center max-w-xl mx-auto mb-12">
              <h3 className="text-2xl font-semibold mb-2 text-neutral-800">A Quick Milestone Guide</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">Understand the difference between the calendar date and your baby's unique progress.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { m: "Social Smile", term: "2 Months", preemie: "2 Months after Due Date" },
                { m: "Rolling Over", term: "4-6 Months", preemie: "4-6 Months after Due Date" },
                { m: "Sitting Up", term: "6-9 Months", preemie: "6-9 Months after Due Date" },
              ].map((item) => (
                <div key={item.m} className="bg-white/60 border border-white p-8 rounded-[2.5rem] shadow-sm hover:shadow-md transition-shadow text-left">
                  <h4 className="font-semibold text-indigo-950 mb-3 flex items-center justify-between">
                    {item.m} <Baby className="h-5 w-5 opacity-20" />
                  </h4>
                  <div className="space-y-4">
                    <div>
                      <div className="text-[10px] uppercase tracking-widest text-muted-foreground mb-1 font-bold">Standard</div>
                      <div className="text-lg font-bold text-neutral-700">{item.term}</div>
                    </div>
                    <div className="pt-4 border-t border-indigo-100">
                      <div className="text-[10px] uppercase tracking-widest text-indigo-400 mb-1 font-bold">Corrected</div>
                      <div className="text-sm font-bold text-indigo-600">{item.preemie}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Myth Buster */}
          <div className="space-y-8 my-20">
            <h3 className="text-2xl font-black text-center mb-8 text-neutral-800">Interactive Myth-Buster</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <MythBusterCard
                question="Should I use corrected age for vaccinations?"
                answer={false}
                fact="No. Most doctors follow chronological age for vaccines as the immune system needs protection as soon as they enter the world."
              />
              <MythBusterCard
                question="Does every baby born early need an age correction?"
                answer={false}
                fact="Generally, correction is used for babies born before 37 weeks. If your baby was just a few days early, it's usually not necessary."
              />
            </div>
          </div>

          {/* Preemie Mode Callout */}
          <div className="my-16 bg-white/80 border-2 border-dashed border-indigo-200 p-10 rounded-[3rem] text-center shadow-inner">
            <Calculator className="h-12 w-12 text-indigo-500 mx-auto mb-6" />
            <h3 className="text-2xl font-black mb-4 text-neutral-800">Ready to calculate?</h3>
            <p className="text-neutral-600 mb-8 max-w-sm mx-auto leading-relaxed font-medium">
              Our precision tool has a built-in <strong>'Preemie Mode'</strong> toggle. Simply turn it on to enter the weeks of prematurity and get your result instantly.
            </p>
            <Link href={toolBase}>
              <button className="bg-purple-600 text-white px-10 py-4 rounded-full font-black uppercase tracking-widest text-xs hover:bg-purple-700 hover:scale-105 active:scale-95 transition-all shadow-lg shadow-purple-100">
                Go to Calculator
              </button>
            </Link>
          </div>

          <h2 className="text-neutral-800">Frequently Asked Questions</h2>
          <div className="space-y-6 !mt-8 text-left">
            {[
              { q: "How do I explain this to family members?", a: "Simply tell them: 'He’s 6 months old by the calendar, but 4 months old by his due date. We track his milestones by his due date so we don’t rush his amazing progress!'" },
            ].map((item) => (
              <div key={item.q} className="p-8 rounded-[2rem] bg-pink-50/50 border border-pink-100">
                <h4 className="font-bold mb-4 flex gap-3 items-start text-neutral-800">
                  <HelpIcon className="h-5 w-5 text-pink-400 shrink-0 mt-0.5 hidden md:block" />
                  {item.q}
                </h4>
                <p className="text-sm text-neutral-600 leading-relaxed font-medium">{item.a}</p>
              </div>
            ))}
          </div>

          <div className="mt-24 pt-16 border-t border-neutral-100 text-left">
            <h3 className="text-2xl font-black mb-8 text-neutral-800 italic">Continue Reading</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Link href={`${toolBase}/blog/how-to-calculate-chronological-age-for-testing`} className="group p-8 rounded-[2.5rem] bg-white border border-neutral-100 hover:border-purple-200 transition-all shadow-sm no-underline">
                <h4 className="font-bold text-slate-900 group-hover:text-purple-600 transition-colors no-underline">How to Calculate Age for Testing &rarr;</h4>
                <p className="text-sm text-slate-500 mt-2 no-underline">The professional guide to manual age calculation.</p>
              </Link>
              <Link href={`${toolBase}/blog/age-in-days-weeks-seconds`} className="group p-8 rounded-[2.5rem] bg-white border border-neutral-100 hover:border-purple-200 transition-all shadow-sm no-underline">
                <h4 className="font-bold text-slate-900 group-hover:text-purple-600 transition-colors no-underline">Age in Days, Weeks & Seconds &rarr;</h4>
                <p className="text-sm text-slate-500 mt-2 no-underline">See your life journey in precise detail.</p>
              </Link>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-24 pt-12 border-t border-neutral-100 text-center">
          <Heart className="h-8 w-8 text-pink-300 mx-auto mb-6 animate-pulse" />
          <p className="text-xs text-muted-foreground uppercase tracking-widest font-black leading-loose">
            Dedicated to all the little warriors<br />and the parents who love them.
          </p>
        </div>
      </div>
    </main>
  );
};

export default BlogPost_PreemieAge;
