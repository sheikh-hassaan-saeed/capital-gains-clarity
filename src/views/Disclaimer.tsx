import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function Disclaimer() {
  return (
    <main className="mx-auto max-w-3xl w-full px-4 py-16 text-left">
      <h1 className="text-3xl font-bold text-[#1a1a2e] mb-8">Legal Disclaimer</h1>
      
      <div className="space-y-6 text-sm leading-relaxed text-slate-600">
        <section className="space-y-2">
          <h2 className="text-lg font-semibold text-[#1a1a2e]">Informational Purposes Only</h2>
          <p>
            The content and calculators provided on Utilitymania are for informational and educational purposes only. They do not constitute professional mathematical, financial, or academic advice.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-semibold text-[#1a1a2e]">Accuracy of Results</h2>
          <p>
            While we strive to ensure the accuracy of our calculation logic, results are provided without warranty. Users should independently verify any critical results with a qualified professional.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-semibold text-[#1a1a2e]">No Professional Relationship</h2>
          <p>
            Use of these tools does not create any professional relationship between you and Utilitymania.
          </p>
        </section>
      </div>
    </main>
  );
}
