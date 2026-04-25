"use client";

export default function Disclaimer() {
  return (
    <main className="mx-auto max-w-3xl w-full px-4 py-16 text-left">
      <h1 className="text-3xl font-bold text-[#1a1a2e] mb-8 tracking-tight">Legal Disclaimer</h1>
      
      <div className="space-y-8 text-sm leading-relaxed text-slate-600">
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-[#1a1a2e]">Informational Purposes Only</h2>
          <p>
            The content and calculators provided on Utilitymania are for informational and educational purposes only. They do not constitute professional mathematical, financial, clinical, or academic advice.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-[#1a1a2e]">Accuracy of Results</h2>
          <p>
            While we strive to ensure the highest precision in our calculation logic, results are provided without warranty of any kind. Users should independently verify any critical results—especially those related to taxation, clinical medicine, or financial planning—with a qualified professional.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-[#1a1a2e]">No Professional Relationship</h2>
          <p>
            Use of these tools does not create any professional relationship (client, patient, or otherwise) between you and Utilitymania. Any reliance you place on such information is therefore strictly at your own risk.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-[#1a1a2e]">Third-Party Advertising</h2>
          <p>
            Utilitymania may display advertisements via Google AdSense. We do not endorse the products or services advertised, and we are not responsible for the content or accuracy of any third-party advertisements.
          </p>
        </section>

        <section className="space-y-3 border-t border-slate-100 pt-8">
          <h2 className="text-lg font-bold text-[#1a1a2e]">Contact Us</h2>
          <p>
            If you have any questions regarding this disclaimer, please <a href="mailto:sheikhhassaansaeed@gmail.com" className="text-primary font-bold hover:underline">email us</a>.
          </p>
        </section>
      </div>
    </main>
  );
}
