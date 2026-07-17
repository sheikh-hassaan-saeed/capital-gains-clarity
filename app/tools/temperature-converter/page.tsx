import { temperatureConverter } from "@/lib/content/tools/temperature-converter";
import { buildContentMetadata } from "@/lib/content/seo-service";
import ToolPageLayout from "@/components/tool-page/ToolPageLayout";
import TemperatureClient from "./TemperatureClient";

export const metadata = buildContentMetadata(temperatureConverter);

export default function TemperatureConverterPage() {
  return (
    <ToolPageLayout
      tool={temperatureConverter}
      extraContent={
        <section className="space-y-6">
          <h2 className="text-2xl font-bold text-slate-900">How It Works</h2>
          <div className="grid md:grid-cols-3 gap-5">
            {[
              { title: "Celsius to Fahrenheit", formula: "(C × 9/5) + 32", desc: "37°C × 9/5 + 32 = 98.6°F" },
              { title: "Fahrenheit to Celsius", formula: "(F − 32) × 5/9", desc: "(98.6°F − 32) × 5/9 = 37°C" },
              { title: "Celsius to Kelvin", formula: "C + 273.15", desc: "37°C + 273.15 = 310.15K" },
            ].map((item) => (
              <div key={item.title} className="bg-white border border-slate-100 rounded-2xl p-6">
                <h3 className="font-bold text-slate-800 mb-1">{item.title}</h3>
                <code className="block text-cyan-600 font-mono text-sm mb-3 bg-cyan-50 px-3 py-1.5 rounded-lg">{item.formula}</code>
                <p className="text-slate-500 text-xs leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>
      }
    >
      <TemperatureClient />
    </ToolPageLayout>
  );
}
