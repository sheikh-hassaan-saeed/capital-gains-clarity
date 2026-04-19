import Footer from '@/components/Footer';
import Link from 'next/link';
import { Calculator, Mail } from 'lucide-react';

export default function ContactUs() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="border-b border-border bg-card">
        <div className="mx-auto flex max-w-5xl items-center px-4 py-5">
          <Link href="/" className="flex items-center gap-3 hover:opacity-90">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
              <Calculator size={18} className="text-primary-foreground" aria-hidden="true" />
            </div>
            <h1 className="text-lg font-bold text-foreground">Capital Gains Clarity</h1>
          </Link>
        </div>
      </header>

      <main className="flex-1 mx-auto max-w-3xl w-full px-4 py-16">
        <h1 className="text-3xl font-bold text-foreground mb-8">Contact Us</h1>

        <div className="space-y-6 text-sm leading-relaxed text-muted-foreground">
          <p>
            If you have questions, feedback, or business inquiries, feel free to reach out. We are always actively looking to improve Capital Gains Clarity for our users.
          </p>

          <div className="p-6 bg-card border border-border rounded-xl mt-8">
            <h2 className="text-lg font-semibold text-foreground mb-4">Business Inquiries</h2>
            <p className="mb-6">
              For professional partnerships or custom web development projects, please reach out via Email. We build high-converting, SEO-optimized applications.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="mailto:sheikhhassaansaeed@gmail.com"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
              >
                <Mail size={16} />
                Email Us
              </a>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
