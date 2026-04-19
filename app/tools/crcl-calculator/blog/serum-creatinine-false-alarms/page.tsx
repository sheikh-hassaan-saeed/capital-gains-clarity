import { Metadata } from "next";
import Link from "next/link";
import { ChevronLeft, AlertCircle, User, Calendar, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

export const metadata: Metadata = {
  title: "Serum Creatinine False Alarms: Why Your CrCl Might Be Wrong",
  description: "Is your creatinine high? Discover 5 common factors like diet and muscle mass that can skew your serum creatinine levels and CrCl calculator results.",
  keywords: "serum creatinine levels, normal crcl range, how to calculate creatinine clearance, urine creatinine clearance calculator",
  alternates: {
    canonical: "https://www.utilitymania.com/tools/crcl-calculator/blog/serum-creatinine-false-alarms",
  },
};

export default function SerumCreatinineBlog() {
  return (
    <article className="min-h-screen bg-white pb-20 theme-clinical">
      {/* Blog Header/Hero */}
      <div className="bg-slate-50 border-b py-12 md:py-20 mb-12">
        <div className="container mx-auto max-w-3xl px-4">
          <Link href="/tools/crcl-calculator">
            <Button variant="ghost" size="sm" className="mb-8 gap-2 text-muted-foreground hover:text-[#0056b3] font-medium">
              <ChevronLeft className="h-4 w-4" /> Back to Calculator
            </Button>
          </Link>
          
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0056b3]/10 text-[#0056b3] text-xs font-medium uppercase tracking-wider">
              Clinical Guide
            </div>
            <h1 
              className="text-4xl md:text-5xl font-medium text-[#1a1a1a] tracking-tight"
              style={{ lineHeight: '1.3' }}
            >
              Serum Creatinine False Alarms: 5 Things That Mess With Your Kidney Tests
            </h1>
            
            <div className="flex flex-wrap items-center gap-6 text-sm text-gray-500 pt-4 font-medium">
              <div className="flex items-center gap-2">
                <User className="h-4 w-4" /> UtilityMania Team
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4" /> April 2026
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4" /> 6 min read
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto max-w-3xl px-4">
        <div className="prose prose-slate prose-lg max-w-none">
          <p className="lead text-xl text-gray-600 mb-8" style={{ lineHeight: '1.8' }}>
            You just received your lab results, and your serum creatinine levels look high. Naturally, you head to an estimated creatinine clearance calculator, and the number comes back lower than expected. 
          </p>

          <p style={{ lineHeight: '1.8' }}>
            Before you panic, it is important to know that creatinine is not a perfect marker. Because creatinine is a waste product of muscle metabolism, several lifestyle factors can "fake" a bad kidney result when your kidneys are actually perfectly healthy.
          </p>

          <h2 className="text-[#0056b3] mt-12 mb-6 font-medium" style={{ lineHeight: '1.4' }}>1. The "Gym Effect" (Muscle Mass)</h2>
          <div className="my-8">
            <p style={{ lineHeight: '1.8' }}>
              Creatinine comes from your muscles. If you are a bodybuilder or have significantly more muscle mass than the average person, your baseline serum creatinine levels will be naturally higher.
            </p>
            <p className="mt-4 italic text-gray-500 font-medium">
              The Result: A standard calculator creatinine clearance might show "Stage 2" impairment simply because you have more muscle, not because your kidneys are failing.
            </p>
          </div>

          <h2 className="text-[#0056b3] mt-12 mb-6 font-medium" style={{ lineHeight: '1.4' }}>2. High-Protein Diets (The "Steak" Factor)</h2>
          <div className="my-8">
            <p style={{ lineHeight: '1.8' }}>
              Eating a large amount of cooked meat right before a blood test can temporarily spike your creatinine. The cooking process converts creatine in the meat to creatinine, which enters your bloodstream.
            </p>
            <div className="mt-6 bg-slate-50 border-l-4 border-[#0056b3] p-6 font-medium italic">
              Pro Tip: Doctors often recommend avoiding red meat for 24 hours before a renal function test to get the most accurate estimated creatinine clearance.
            </div>
          </div>

          <h2 className="text-[#0056b3] mt-12 mb-6 font-medium" style={{ lineHeight: '1.4' }}>3. Creatine Supplements</h2>
          <p style={{ lineHeight: '1.8' }}>
            If you take creatine monohydrate for athletic performance, your body will naturally have more creatinine to clear out. This doesn't mean your kidneys are stressed; it just means the "input" is higher. In these cases, a <span className="font-medium text-gray-900 border-b border-[#0056b3]/30">urine creatinine clearance calculator</span> (24-hour collection) is often more accurate than a blood-based estimate.
          </p>

          <h2 className="text-[#0056b3] mt-12 mb-6 font-medium" style={{ lineHeight: '1.4' }}>4. Common Medications</h2>
          <div className="my-8">
            <p style={{ lineHeight: '1.8' }}>
              Certain drugs can block the "secretion" of creatinine in the kidneys without actually hurting the kidneys' filtering ability (the GFR). These include:
            </p>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 mt-4">
              <li className="font-medium text-gray-700">Trimethoprim (antibiotic)</li>
              <li className="font-medium text-gray-700">Cimetidine (heartburn)</li>
              <li className="font-medium text-gray-700">Fenofibrate (cholesterol)</li>
            </ul>
          </div>

          <h2 className="text-[#0056b3] mt-12 mb-6 font-medium" style={{ lineHeight: '1.4' }}>5. Dehydration</h2>
          <div className="my-8">
            <p style={{ lineHeight: '1.8' }}>
              Creatinine is cleared through fluid. If you are severely dehydrated, your blood becomes more concentrated, and your creatinine levels will rise. Once you rehydrate, your normal CrCl range usually returns to baseline.
            </p>
          </div>

          <h2 className="text-[#0056b3] mt-12 mb-6 font-medium" style={{ lineHeight: '1.4' }}>How to Get a "Tie-Breaker" Result</h2>
          <p style={{ lineHeight: '1.8' }}>
            If your doctor suspects your estimated creatinine clearance is being skewed by muscle or diet, they will often order a 24-hour urine creatinine clearance calculator test. By measuring the actual amount of creatinine in your urine over a full day, the test bypasses the "snapshot" errors of a single blood draw.
          </p>

          <h2 className="text-[#0056b3] mt-12 mb-6 font-medium" style={{ lineHeight: '1.4' }}>Summary: When to Worry vs. When to Wait</h2>
          <div className="border rounded-xl overflow-hidden bg-white shadow-sm my-10">
            <Table>
              <TableHeader className="bg-slate-50">
                <TableRow>
                  <TableHead className="font-medium text-gray-900">Scenario</TableHead>
                  <TableHead className="font-medium text-gray-900">Impact on CrCl</TableHead>
                  <TableHead className="font-medium text-gray-900">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell className="font-medium">Just finished a workout</TableCell>
                  <TableCell>Falsely Low</TableCell>
                  <TableCell>Re-test after 48 hours of rest.</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-medium">Ate a 12oz Steak</TableCell>
                  <TableCell>Falsely Low</TableCell>
                  <TableCell>Re-test with a fasting blood draw.</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-medium">Bodybuilder</TableCell>
                  <TableCell>Constantly Low</TableCell>
                  <TableCell>Use a Cystatin C test or 24-hr urine.</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-medium">True Kidney Issues</TableCell>
                  <TableCell className="text-red-600 font-medium">Persistently Low</TableCell>
                  <TableCell className="font-medium">Consult a Nephrologist.</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </div>

          <div className="bg-[#0056b3] text-white p-8 rounded-2xl shadow-xl my-16 text-center">
            <h3 className="text-white text-2xl font-medium mb-4">Check your numbers again.</h3>
            <p className="text-white/80 mb-6 font-medium">Use our Clinical-Grade CrCl Tool after following these prep tips for precision results.</p>
            <Link href="/tools/crcl-calculator">
              <Button size="lg" variant="secondary" className="font-medium">
                Launch Precision CrCl Tool
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
