import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-border bg-card py-8">
      <div className="mx-auto max-w-5xl px-4 flex flex-col items-center">
        {/* SEO Resources Section */}
        <div className="w-full max-w-4xl grid grid-cols-1 sm:grid-cols-3 gap-6 text-left mb-10 pt-4 border-t border-border/50">
          <div className="space-y-3">
            <h3 className="font-semibold text-foreground text-sm">US Capital Gains Tax Calculator</h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Understand how federal rates impact your net profit in 2026. Whether you're dealing with short-term flips or long-term investments, keeping track of federal rates is crucial for accurate planning.
            </p>
          </div>
          <div className="space-y-3">
            <h3 className="font-semibold text-foreground text-sm">Tax Calculator with Capital Gains</h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Capital gains directly stack on top of your standard income. Use our complete tax calculator with capital gains factors to see precisely how it fits into your total taxable income.
            </p>
          </div>
          <div className="space-y-3">
            <h3 className="font-semibold text-foreground text-sm">State Specifics</h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              State rules vary drastically. While states like TX have a 0% capital gains tax, others like VA and MN have distinct brackets. Always select your specific state for targeted real estate or stock planning.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-6 text-center text-xs font-medium text-muted-foreground mb-6 w-full max-w-2xl">
          <Link href="/privacy-policy" rel="nofollow" className="hover:text-primary transition-colors">Privacy Policy</Link>
          <Link href="/terms-of-service" rel="nofollow" className="hover:text-primary transition-colors">Terms of Service</Link>
          <Link href="/disclaimer" rel="nofollow" className="hover:text-primary transition-colors">Disclaimer</Link>
          <Link href="/contact" rel="nofollow" className="hover:text-primary transition-colors">Contact Us</Link>
          <Link href="/about" rel="nofollow" className="hover:text-primary transition-colors">About</Link>
        </div>

        <div className="mb-8 p-4 rounded-lg bg-primary/5 border border-primary/10 text-center max-w-xl">
          <p className="text-sm font-medium text-foreground">
            Calculate more than just tax! Try our new{" "}
            <a 
              href="https://www.utilitymania.com/fraction-to-percentage-calculator" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-primary hover:underline font-bold"
            >
              Fraction to Percentage Calculator
            </a>.
          </p>
        </div>

        <p className="text-xs text-muted-foreground text-center">
          © 2026 Capital Gains Clarity - Professional Tax Tools
        </p>
      </div>
    </footer>
  );
}
