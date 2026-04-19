"use client";

import { useEffect, useMemo, useState } from "react";
import { format, differenceInYears, differenceInMonths, differenceInWeeks, differenceInDays, addYears, isAfter } from "date-fns";
import { CalendarIcon, Copy, Check, Sparkles, Heart, Cake, Stars, Zap } from "lucide-react";
import confetti from "canvas-confetti";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

const numberToWords = (n: number): string => {
  const ones = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen"];
  const tens = ["", "", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety"];
  if (n < 20) return ones[n];
  if (n < 100) return tens[Math.floor(n / 10)] + (n % 10 ? "-" + ones[n % 10] : "");
  return n.toString();
};

const getZodiac = (d: Date): { sign: string; symbol: string } => {
  const m = d.getMonth() + 1, day = d.getDate();
  const z = [
    { sign: "Capricorn", symbol: "♑", end: [1, 19] },
    { sign: "Aquarius", symbol: "♒", end: [2, 18] },
    { sign: "Pisces", symbol: "♓", end: [3, 20] },
    { sign: "Aries", symbol: "♈", end: [4, 19] },
    { sign: "Taurus", symbol: "♉", end: [5, 20] },
    { sign: "Gemini", symbol: "♊", end: [6, 20] },
    { sign: "Cancer", symbol: "♋", end: [7, 22] },
    { sign: "Leo", symbol: "♌", end: [8, 22] },
    { sign: "Virgo", symbol: "♍", end: [9, 22] },
    { sign: "Libra", symbol: "♎", end: [10, 22] },
    { sign: "Scorpio", symbol: "♏", end: [11, 21] },
    { sign: "Sagittarius", symbol: "♐", end: [12, 21] },
    { sign: "Capricorn", symbol: "♑", end: [12, 31] },
  ];
  for (const item of z) {
    if (m < item.end[0] || (m === item.end[0] && day <= item.end[1])) return item;
  }
  return z[0];
};

const countLeapYears = (start: Date, end: Date): number => {
  let count = 0;
  for (let y = start.getFullYear(); y <= end.getFullYear(); y++) {
    const isLeap = (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;
    if (!isLeap) continue;
    const feb29 = new Date(y, 1, 29);
    if (feb29 >= start && feb29 <= end) count++;
  }
  return count;
};

const TickingDigit = ({ value }: { value: string }) => (
  <span key={value} className="inline-block animate-tick">{value}</span>
);

const TickingNumber = ({ value }: { value: number }) => {
  const str = value.toLocaleString();
  return (
    <span className="tabular flex flex-row items-baseline justify-center whitespace-nowrap">
      {str.split("").map((ch, i) => (
        <TickingDigit key={`${i}-${ch}`} value={ch} />
      ))}
    </span>
  );
};

const DatePickerField = ({ label, value, onChange, max, hint }: { label: string; value: Date | undefined; onChange: (d: Date | undefined) => void; max?: Date; hint?: string }) => (
  <div className="flex flex-col gap-2">
    <Label className="text-xs uppercase tracking-wider text-muted-foreground font-medium">{label}</Label>
    <Popover ripple-off="true">
      <PopoverTrigger asChild>
        <div className="glow-input rounded-xl transition-all duration-300 border border-border bg-input/40">
          <Button
            variant="ghost"
            className={cn(
              "h-12 w-full justify-start text-left font-medium text-base hover:bg-primary/5 hover:text-primary transition-all duration-300 rounded-xl",
              !value && "text-muted-foreground"
            )}
          >
            <CalendarIcon className="mr-3 h-5 w-5 text-primary" />
            {value ? format(value, "PPP") : <span>Pick a date</span>}
          </Button>
        </div>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0 glass-strong border-border" align="start">
        <Calendar
          mode="single"
          selected={value}
          onSelect={onChange}
          disabled={(d) => (max ? d > max : false) || d < new Date("1900-01-01")}
          captionLayout="dropdown-buttons"
          fromYear={1900}
          toYear={new Date().getFullYear() + 1}
          initialFocus
          className={cn("p-3 pointer-events-auto")}
        />
      </PopoverContent>
    </Popover>
    {hint && <p className="text-xs text-muted-foreground/70 mt-1">{hint}</p>}
  </div>
);

const BentoTile = ({ children, className, delay = 0, ...props }: React.HTMLAttributes<HTMLDivElement> & { delay?: number }) => (
  <div
    className={cn(
      "glass rounded-3xl p-6 relative overflow-hidden group transition-all duration-500 hover:border-primary/30 animate-scale-in",
      className
    )}
    style={{ animationDelay: `${delay}ms` }}
    {...props}
  >
    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
      style={{ background: "radial-gradient(circle at 50% 0%, hsl(var(--primary) / 0.15), transparent 70%)" }} />
    <div className="relative z-10">{children}</div>
  </div>
);

export const AgeCalculator = () => {
  const [dob, setDob] = useState<Date | undefined>(new Date(1995, 5, 15));
  const [target, setTarget] = useState<Date | undefined>(new Date());
  const [proMode, setProMode] = useState(false);
  const [weeksPremature, setWeeksPremature] = useState(0);
  const [now, setNow] = useState(new Date(2024, 0, 1));
  const [copied, setCopied] = useState(false);
  const [confettiFired, setConfettiFired] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setTarget(new Date());
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const isToday = useMemo(() => {
    if (!target) return false;
    return target.toDateString() === new Date().toDateString();
  }, [target]);

  const liveTarget = useMemo(() => {
    return isToday ? now : (target || now);
  }, [isToday, now, target]);

  const result = useMemo(() => {
    if (!dob || !target || !mounted || !liveTarget) return null;
    if (isAfter(dob, liveTarget)) return null;

    let adjustedDob = dob;
    if (proMode && weeksPremature > 0) {
      adjustedDob = new Date(dob.getTime() + weeksPremature * 7 * 24 * 60 * 60 * 1000);
    }

    const years = differenceInYears(liveTarget, adjustedDob);
    const afterYears = addYears(adjustedDob, years);
    const months = differenceInMonths(liveTarget, afterYears);
    const afterMonths = new Date(afterYears);
    afterMonths.setMonth(afterMonths.getMonth() + months);
    const days = differenceInDays(liveTarget, afterMonths);

    const totalMonths = differenceInMonths(liveTarget, adjustedDob);
    const totalWeeks = differenceInWeeks(liveTarget, adjustedDob);
    const totalDays = differenceInDays(liveTarget, adjustedDob);
    const totalSeconds = Math.floor((liveTarget.getTime() - adjustedDob.getTime()) / 1000);
    const totalMinutes = Math.floor(totalSeconds / 60);
    const totalHours = Math.floor(totalMinutes / 60);
    const heartbeats = Math.floor(totalSeconds * 1.16); // ~70bpm

    const today = now;
    const todayMidnight = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    let nextBday = new Date(today.getFullYear(), dob.getMonth(), dob.getDate());

    // If birthday has passed today, move to next year
    if (nextBday.getTime() < todayMidnight.getTime()) {
      nextBday = new Date(today.getFullYear() + 1, dob.getMonth(), dob.getDate());
    }
    const lastBday = new Date(nextBday);
    lastBday.setFullYear(nextBday.getFullYear() - 1);
    const yearProgress = ((today.getTime() - lastBday.getTime()) / (nextBday.getTime() - lastBday.getTime())) * 100;

    const diffMs = nextBday.getTime() - today.getTime();
    const bDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    const bHours = Math.floor((diffMs / (1000 * 60 * 60)) % 24);
    const bMinutes = Math.floor((diffMs / (1000 * 60)) % 60);
    const bSeconds = Math.floor((diffMs / 1000) % 60);

    const isBirthdayToday = liveTarget.getMonth() === dob.getMonth() && liveTarget.getDate() === dob.getDate();
    const zodiac = getZodiac(dob);
    const leapYears = countLeapYears(adjustedDob, liveTarget);

    return {
      years, months, days,
      totalMonths, totalWeeks, totalDays,
      totalHours, totalMinutes, totalSeconds, heartbeats,
      nextBday, bDays, bHours, bMinutes, bSeconds, yearProgress,
      isBirthdayToday, zodiac, leapYears,
    };
  }, [dob, liveTarget, proMode, weeksPremature, now]);

  // Confetti on birthday
  useEffect(() => {
    if (result?.isBirthdayToday && !confettiFired) {
      setConfettiFired(true);
      const fire = (particleRatio: number, opts: confetti.Options) => {
        confetti({
          origin: { y: 0.6 },
          colors: ["#a78bfa", "#22d3ee", "#f0abfc", "#818cf8"],
          ...opts,
          particleCount: Math.floor(200 * particleRatio),
        });
      };
      fire(0.25, { spread: 26, startVelocity: 55 });
      fire(0.2, { spread: 60 });
      fire(0.35, { spread: 100, decay: 0.91, scalar: 0.8 });
      fire(0.1, { spread: 120, startVelocity: 25, decay: 0.92, scalar: 1.2 });
      fire(0.1, { spread: 120, startVelocity: 45 });
    }
    if (!result?.isBirthdayToday) setConfettiFired(false);
  }, [result?.isBirthdayToday, confettiFired]);

  const handleCopy = async () => {
    if (!result) return;
    const text = `${result.years} Years, ${result.months} Months, ${result.days} Days`;
    await navigator.clipboard.writeText(text);
    setCopied(true);
    toast.success("Copied to clipboard");
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="w-full max-w-6xl mx-auto space-y-5 text-left">
      {/* Inputs */}
      <div className="glass-strong rounded-3xl p-5 md:p-6 animate-fade-in">
        <div className="grid gap-3 md:grid-cols-2">
          <DatePickerField label="When were you born?" value={dob} onChange={setDob} max={new Date()} />
          <DatePickerField label="Calculate age on this day" value={target} onChange={setTarget} hint={isToday ? "Live — ticking in real time" : undefined} />
        </div>

        <div className="mt-4 pt-4 border-t border-border/50">
          <div className="flex items-center justify-between gap-4 flex-wrap">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-purple-600" />
              <Label htmlFor="pro-mode" className="text-sm font-medium cursor-pointer">
                Professional Mode <span className="text-muted-foreground font-normal">· Gestational correction</span>
              </Label>
            </div>
            <Switch id="pro-mode" checked={proMode} onCheckedChange={setProMode} />
          </div>
          {proMode && (
            <div className="mt-4 flex items-center gap-3 animate-fade-in">
              <Label htmlFor="weeks" className="text-sm whitespace-nowrap text-muted-foreground">Weeks premature:</Label>
              <Input
                id="weeks"
                type="number"
                min={1}
                max={10}
                value={weeksPremature || ""}
                onChange={(e) => setWeeksPremature(Math.min(10, Math.max(0, Number(e.target.value))))}
                className="w-24 h-10 bg-input/40"
                placeholder="0"
              />
              <span className="text-xs text-muted-foreground">(1–10)</span>
            </div>
          )}
        </div>
      </div>

      {!result && (
        <div className="glass rounded-3xl p-10 text-center">
          <p className="text-muted-foreground">Pick a valid date of birth to see your age.</p>
        </div>
      )}

      {result && (
        <>
          {/* Hero — premium age display */}
          <section
            aria-label="Your age"
            className="hero-card rounded-[2.5rem] p-8 md:p-10 animate-scale-in relative overflow-hidden"
          >
            {/* Decorative background elements */}
            <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/3 w-64 h-64 bg-primary/20 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/3 w-64 h-64 bg-accent/20 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10 flex flex-col items-center">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/40 backdrop-blur-md border border-white/60 text-[10px] uppercase tracking-[0.3em] text-primary/80 font-bold mb-6 shadow-sm">
                <Zap className="h-3 w-3 fill-primary/20" /> Your Life Journey
              </div>

              <div className="grid grid-cols-3 gap-1 md:gap-2 items-start justify-center w-full max-w-lg px-1">
                <div className="flex flex-col items-center">
                  <span className="text-[11vw] sm:text-5xl md:text-8xl font-black text-primary tabular leading-none">{result.years}</span>
                  <span className="mt-3 text-[9px] md:text-xs uppercase tracking-[0.1em] md:tracking-[0.2em] font-bold text-muted-foreground/80">Years</span>
                </div>
                
                <div className="flex flex-col items-center">
                  <span className="text-[11vw] sm:text-5xl md:text-8xl font-black text-foreground/90 tabular leading-none">{result.months}</span>
                  <span className="mt-3 text-[9px] md:text-xs uppercase tracking-[0.1em] md:tracking-[0.2em] font-bold text-muted-foreground/80">Months</span>
                </div>
                
                <div className="flex flex-col items-center">
                  <span className="text-[11vw] sm:text-5xl md:text-8xl font-black text-foreground/90 tabular leading-none">{result.days}</span>
                  <span className="mt-3 text-[9px] md:text-xs uppercase tracking-[0.1em] md:tracking-[0.2em] font-bold text-muted-foreground/80">Days</span>
                </div>
              </div>

              <div className="mt-8 py-4 px-8 rounded-2xl bg-white/30 backdrop-blur-sm border border-white/40 shadow-inner">
                <p className="text-sm md:text-base text-muted-foreground font-medium text-center">
                  You have been on this planet for <span className="text-foreground font-bold">{numberToWords(result.years)}</span> years,
                  {" "}<span className="text-foreground font-bold">{numberToWords(result.months)}</span> months,
                  and <span className="text-foreground font-bold">{numberToWords(result.days)}</span> days.
                </p>
              </div>

              <Button
                onClick={handleCopy}
                size="lg"
                className="mt-6 rounded-full px-8 bg-foreground text-background hover:bg-foreground/90 shadow-xl transition-all duration-300 hover:shadow-primary/20 hover:-translate-y-1"
              >
                {copied ? <Check className="mr-2 h-4 w-4" /> : <Copy className="mr-2 h-4 w-4" />}
                {copied ? "Copied Successfully" : "Copy Result"}
              </Button>
            </div>
          </section>

          {/* Bento Grid */}
          <section aria-label="Detailed statistics" className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[minmax(120px,auto)]">
            {/* Months & Days — large */}
            <BentoTile delay={50} className="col-span-2 md:row-span-2 flex flex-col justify-between p-7">
              <div className="flex items-center gap-2 text-primary">
                <Heart className="h-5 w-5" fill="currentColor" />
                <span className="text-xs uppercase tracking-wider font-semibold">Time Lived</span>
              </div>
              <div className="my-6 space-y-5">
                <div>
                  <div className="text-5xl md:text-6xl font-black tabular text-foreground leading-none">{result.totalMonths.toLocaleString()}</div>
                  <p className="text-sm text-muted-foreground mt-1.5">total months</p>
                </div>
                <div>
                  <div className="text-4xl md:text-5xl font-bold tabular text-foreground/90 leading-none">{result.totalDays.toLocaleString()}</div>
                  <p className="text-sm text-muted-foreground mt-1.5">total days</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3 text-sm pt-4 border-t border-border/60">
                <div>
                  <div className="text-foreground font-bold tabular">{result.totalHours.toLocaleString()}</div>
                  <div className="text-xs text-muted-foreground">Hours</div>
                </div>
                <div>
                  <div className="text-foreground font-bold tabular">{result.totalWeeks.toLocaleString()}</div>
                  <div className="text-xs text-muted-foreground">Weeks</div>
                </div>
              </div>
            </BentoTile>

            {/* Next Birthday */}
            <BentoTile delay={120} className="col-span-2 p-7">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-muted-foreground font-semibold">
                    <Cake className="h-4 w-4 text-primary" /> Next Birthday
                  </div>
                  <p className="text-sm text-foreground/80 mt-1">{format(result.nextBday, "EEEE, MMM d")}</p>
                </div>
                <div className="text-right">
                  <div className="text-3xl font-black tabular text-foreground">{result.bDays}</div>
                  <div className="text-[10px] uppercase text-muted-foreground tracking-wider">days left</div>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-3 mb-5">
                {[
                  { v: result.bHours, l: "Hrs" },
                  { v: result.bMinutes, l: "Min" },
                  { v: result.bSeconds, l: "Sec" },
                ].map((u) => (
                  <div key={u.l} className="bg-secondary/60 rounded-xl py-3 text-center border border-border/60">
                    <div className="text-xl font-bold tabular text-foreground">
                      <TickingNumber value={u.v} />
                    </div>
                    <div className="text-[10px] uppercase text-muted-foreground tracking-wider">{u.l}</div>
                  </div>
                ))}
              </div>
              <div className="h-2 rounded-full bg-background/60 overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-1000"
                  style={{
                    width: `${result.yearProgress}%`,
                    background: "var(--gradient-hero)",
                    boxShadow: "0 0 20px hsl(var(--primary) / 0.6)",
                  }}
                />
              </div>
              <p className="text-[10px] text-muted-foreground mt-3 text-center">{result.yearProgress.toFixed(1)}% through your current year</p>
            </BentoTile>

            {/* Zodiac Sign — visually fixed */}
            <BentoTile delay={180} className="col-span-1 flex flex-col items-center justify-center text-center p-4 bg-gradient-to-br from-white/40 to-white/10 group-hover:from-white/50 transition-colors">
              <div className="text-5xl md:text-6xl animate-float drop-shadow-sm filter contrast-125">{result.zodiac.symbol}</div>
              <div className="mt-3 text-sm font-black text-foreground/80 tracking-tight">{result.zodiac.sign}</div>
              <div className="text-[10px] text-muted-foreground uppercase tracking-widest font-bold">Zodiac</div>
            </BentoTile>

            {/* Life Milestone — with paragraph */}
            <BentoTile delay={240} className="col-span-1 flex flex-col items-center justify-center text-center p-4">
              <div className="mb-2 text-primary p-2 rounded-xl bg-primary/5 border border-primary/10">
                <Stars className="h-5 w-5 fill-primary/20" />
              </div>
              <div className="text-2xl font-black text-foreground">{result.leapYears}</div>
              <div className="text-[10px] text-muted-foreground uppercase tracking-widest font-bold mb-2">Leap Years</div>
              <p className="text-[10px] leading-tight text-muted-foreground/70 max-w-[140px] mx-auto">
                Extra days keeping your calendar in seasonal sync.
              </p>
            </BentoTile>
          </section>
        </>
      )}
    </div>
  );
};
