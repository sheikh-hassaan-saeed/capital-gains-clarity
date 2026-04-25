import React from "react";
import Link from "next/link";
import { ArrowLeft, Clock, Heart, Wind, Globe, Timer, Calculator, ArrowRight } from "lucide-react";
import { constructMetadata } from "@/lib/seo";

export const metadata = constructMetadata({
  title: "Age in Days, Weeks, and Seconds: Your Life Metrics | Utilitymania",
  description: "Beyond years: Discover your exact age in days, breaths taken, and when you'll hit your billionth second milestone.",
  path: "/tools/chronological-age-calculator/blog/age-in-days-weeks-seconds",
});



const BlogPost_ShortMetrics = () => {
  const toolBase = "/tools/chronological-age-calculator";

  return (
    <main className="min-h-screen pb-32 bg-[#FDFCFB] text-slate-700 selection:bg-orange-500 selection:text-white text-left px-2 md:px-0">
      {/* Hero Section */}
      <div className="container max-w-4xl pt-16 md:pt-24 pb-12 font-sans">
        <Link
          href={`${toolBase}/blog`}
          className="inline-flex items-center gap-2 text-sm font-bold text-purple-600 hover:gap-3 transition-all mb-8"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Blogs
        </Link>

        <h1 className="text-2xl md:text-4xl lg:text-5xl font-medium mb-8 text-slate-900 font-sans flex flex-col items-start gap-2 text-left">
          <span className="leading-tight">Beyond the Birthday:</span>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-orange-600 leading-tight">Your Age in Days, Weeks, and Seconds</span>
        </h1>

        <div className="flex flex-wrap items-center gap-6 text-[10px] font-black uppercase tracking-[0.2em] text-purple-600/60 mb-16">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full glass border-purple-500/20">
            <Timer className="h-3 w-3" /> Viral Metrics
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full glass border-orange-500/20">
            <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-bounce" />
            Trending Science
          </div>
        </div>

        {/* Introduction */}
        <div className="prose prose-slate max-w-none 
          prose-p:text-lg prose-p:leading-[1.7] prose-p:text-slate-600 prose-p:mb-12 font-medium text-left
          prose-h2:text-2xl prose-h2:md:text-3xl prose-h2:font-medium prose-h2:mt-16 prose-h2:mb-6 prose-h2:text-slate-900
          prose-h3:text-xl prose-h3:font-medium prose-h3:mt-10 prose-h3:mb-4 prose-h3:text-slate-900">
          <p>
            We all know how many "years" old we are. But have you ever stopped to think about the sheer scale of your life in smaller units? Every day is a masterpiece of biological engineering.
          </p>
          <p>
            If you are 25 years old, you haven't just orbited the sun 25 times—you’ve lived through over <strong>9,100 days</strong>, inhaled over <strong>180 million breaths</strong>, and your heart has beaten nearly <strong>1 billion times</strong>. In this guide, we dive into the "Micro-Metrics" of your life.
          </p>

          <h2 className="text-2xl md:text-3xl font-semibold mt-20 mb-8 text-slate-900 italic">The Magic of Your First Billion Seconds</h2>
          <p>
            Most people celebrate their 18th, 21st, or 30th birthdays. But the most "epic" milestone is one you probably missed: <strong>Your 1-Billionth Second.</strong>
          </p>

          <div className="bg-purple-50 border-l-8 border-purple-600 p-8 rounded-r-[2.5rem] my-12 text-left">
            <h4 className="text-purple-600 font-semibold uppercase text-[10px] tracking-widest mb-2">Did You Know?</h4>
            <p className="text-slate-800 text-lg font-bold">The billion-second celebration happens at approximately <strong>31.7 years old</strong>.</p>
          </div>

          <p>
            Why it matters: It is the ultimate "Chronological Milestone." Most people reach this in their early 30s—a perfect time to reflect on the billion moments that have shaped who you are today.
          </p>

          {/* Stats Bento Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 my-20">
            {[
              { icon: Heart, label: "Heartbeats", val: "1.1 Billion", des: "Based on 30 years of continuous work.", color: "text-red-500", bg: "bg-red-50" },
              { icon: Wind, label: "Breaths Taken", val: "300 Million", des: "By the time you reach age 40.", color: "text-blue-500", bg: "bg-blue-50" },
              { icon: Globe, label: "Earth's Journey", val: "11 Billion Miles", des: "Traveled through space by age 20.", color: "text-green-500", bg: "bg-green-50" },
            ].map((stat, i) => (
              <div key={i} className={`p-8 rounded-[2.5rem] ${stat.bg} hover:scale-105 transition-transform duration-500 cursor-default group text-left`}>
                <stat.icon className={`h-8 w-8 ${stat.color} mb-6 group-hover:animate-bounce`} />
                <h4 className="font-semibold text-slate-900 mb-2">{stat.label}</h4>
                <div className="text-2xl font-semibold text-slate-900 mb-2">{stat.val}</div>
                <p className="text-xs text-slate-500 font-semibold leading-relaxed">{stat.des}</p>
              </div>
            ))}
          </div>

          <h2 className="text-2xl md:text-3xl font-semibold mt-20 mb-8 text-slate-900">The "Milestone Tracker": Dates to Celebrate</h2>
          <p>
            Why wait for a yearly birthday? Use our age calculator in days to find and celebrate these "Hidden Milestones":
          </p>

          <div className="space-y-4 my-10">
            {[
              { t: "10,000th Day", d: "Happens around age 27 and 4 months." },
              { t: "20,000th Day", d: "Happens around age 54 and 9 months." },
              { t: "500th Month", d: "Halfway to 1,000! Reach this at age 41 and 8 months." },
            ].map((m) => (
              <div key={m.t} className="flex items-center justify-between p-6 rounded-2xl glass border-slate-200 text-left">
                <span className="font-semibold text-slate-900">{m.t}</span>
                <span className="text-sm font-bold text-purple-600 bg-purple-100 px-4 py-1 rounded-full">{m.d}</span>
              </div>
            ))}
          </div>



          <h2 className="text-2xl md:text-3xl font-semibold mb-10 text-slate-900 text-left">Frequently Asked Questions</h2>

          <div className="space-y-6 text-left">
            {[
              { q: "Is age in total weeks accurate on a calculator?", a: "Yes! Our tool calculates total weeks lived by taking the total days and dividing by 7, ensuring that even partial weeks are accounted for in your life timeline." },
              { q: "Why does my age in seconds keep changing?", a: "Because you are living! Our live age ticker updates every 1,000 milliseconds to show you the beauty of the passing moment." },
              { q: "Can I see my age on other planets?", a: "Coming soon! While our current tool is Earth-based, we are building a 'Space Island' where you can see your age in 'Martian Years'." },
            ].map((item) => (
              <div key={item.q} className="p-8 rounded-[2rem] glass-strong border-white shadow-sm hover:border-orange-200 transition-colors">
                <h4 className="font-semibold text-slate-900 mb-4 flex gap-3 text-base tracking-normal">
                  <span className="max-md:!hidden md:block">
                    <Clock className="h-5 w-5 text-orange-500 shrink-0 mt-0.5" />
                  </span>
                  {item.q}
                </h4>
                <p className="text-sm text-slate-600 leading-relaxed md:pl-8 font-medium">{item.a}</p>
              </div>
            ))}
          </div>

          <div className="mt-24 pt-16 border-t border-slate-200 text-left">
            <h3 className="text-xl md:text-2xl font-medium mb-8 text-slate-900 italic">Continue Reading</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
              <Link href={`${toolBase}/blog/how-to-calculate-chronological-age-for-testing`} className="group p-8 rounded-[2.5rem] bg-white border border-slate-100 hover:border-purple-200 transition-all shadow-sm no-underline">
                <h4 className="font-medium text-slate-900 group-hover:text-purple-600 transition-colors no-underline">How to Calculate Age for Testing &rarr;</h4>
                <p className="text-sm text-slate-500 mt-2 no-underline">The professional guide to manual age calculation.</p>
              </Link>
              <Link href={`${toolBase}/blog/biological-vs-chronological-age`} className="group p-8 rounded-[2.5rem] bg-white border border-slate-100 hover:border-purple-200 transition-all shadow-sm no-underline">
                <h4 className="font-medium text-slate-900 group-hover:text-purple-600 transition-colors no-underline">Biological vs Chronological Age &rarr;</h4>
                <p className="text-sm text-slate-500 mt-2 no-underline">Understanding the difference between time and health.</p>
              </Link>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-24 p-12 rounded-[4rem] bg-slate-900 text-center relative overflow-hidden group">
          <div className="relative z-10">
            <h2 className="text-white text-2xl md:text-3xl font-medium mb-6">Discover Your Micro-Metrics.</h2>
            <p className="text-white/60 mb-10 max-w-sm mx-auto font-medium text-sm">Calculate your exact age in days, weeks, and billionth seconds instantly.</p>
            <Link href={toolBase}>
              <button className="bg-gradient-to-r from-purple-600 to-orange-500 text-white px-10 py-5 rounded-full font-medium uppercase tracking-[0.1em] text-[10px] hover:scale-105 active:scale-95 transition-all flex items-center gap-3 mx-auto shadow-xl shadow-orange-500/20">
                Open Viral Age Tool <Calculator className="h-4 w-4" />
              </button>
            </Link>
          </div>
          {/* Floating Orbs */}
          <div className="absolute top-10 right-10 w-32 h-32 bg-orange-500/10 blur-[60px] rounded-full group-hover:scale-150 transition-transform duration-1000" />
          <div className="absolute bottom-10 left-10 w-32 h-32 bg-purple-500/10 blur-[60px] rounded-full group-hover:scale-150 transition-transform duration-1000" />
        </div>
      </div>
    </main>
  );
};

export default BlogPost_ShortMetrics;
