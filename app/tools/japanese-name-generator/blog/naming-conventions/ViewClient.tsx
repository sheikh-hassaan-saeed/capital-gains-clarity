"use client";

import { Button } from "@/components/ui/button";
import { ArrowLeft, Book, Users, PenTool, Globe, Info } from "lucide-react";
import NextLink from "next/link";

const ScriptTable = ({ data }: { data: { name: string; usage: string; example: string }[] }) => (
  <div className="overflow-x-auto my-8 rounded-xl border border-border/60 shadow-sm text-left">
    <table className="w-full text-left border-collapse">
      <thead className="bg-muted/50">
        <tr>
          <th className="px-4 py-3 font-semibold text-sm">Script</th>
          <th className="px-4 py-3 font-semibold text-sm">Usage in Names</th>
          <th className="px-4 py-3 font-semibold text-sm">Example</th>
        </tr>
      </thead>
      <tbody className="divide-y divide-border/40">
        {data.map((item) => (
          <tr key={item.name} className="hover:bg-muted/20 transition-colors">
            <td className="px-4 py-3 text-sm font-bold text-primary">{item.name}</td>
            <td className="px-4 py-3 text-sm text-muted-foreground">{item.usage}</td>
            <td className="px-4 py-3 text-lg font-jp text-foreground">{item.example}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

const ViewClient = () => {
  return (
    <div className="min-h-screen bg-gradient-zen pb-24 pt-4 font-sans text-left">
      <main className="container mx-auto max-w-4xl px-4 pt-12 md:pt-20">
        <div className="mb-10 text-left">
          <NextLink href="/tools/japanese-name-generator/blog">
            <Button
              variant="outline"
              className="group bg-secondary/80 text-primary border-primary/10 hover:bg-secondary hover:border-primary/40 px-6 rounded-full transition-all"
            >
              <ArrowLeft className="mr-2 h-4 w-4 transition-transform group-hover:-translate-x-1" />
              <span className="font-bold">Back to Blogs</span>
            </Button>
          </NextLink>
        </div>

        <article className="rounded-3xl border border-border/60 bg-card p-6 md:p-12 shadow-soft mb-12">
          <header className="mb-10 text-center">
            <div className="inline-flex items-center rounded-full bg-secondary px-3 py-1 text-sm font-medium text-primary mb-4">
              <Book className="mr-2 h-3 w-3" />
              Etiquette Guide
            </div>
            <h1 className="text-3xl font-bold tracking-tight text-foreground md:text-5xl lg:text-6xl mb-6 leading-tight">
              Japanese Naming Conventions: Order, Kanji, and Etiquette
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
              If you’ve ever wondered why Japanese names are written "backwards" or what it means when someone is called "-chan" instead of "-san," you’re not alone.
            </p>
          </header>

          <div className="prose prose-zinc max-w-none space-y-12 text-slate-600 leading-relaxed font-medium">
            <section className="space-y-6">
              <p>
                Japanese naming customs are deeply rooted in a rich history that has evolved from the rigid court hierarchies of the Heian period to the modern civil registries of today. Unlike many Western cultures where names are primarily a matter of personal choice or family tradition, Japanese names are governed by specific linguistic rules, script systems, and social etiquettes that reflect the nation's collective values.
              </p>
              <p>
                In this comprehensive guide, we break down the technical side of Japanese names—from the family-first order to the complex script choices—so you can navigate social situations, legal documents, or character creation with professional-grade accuracy in 2026.
              </p>
            </section>

            <section id="family-first">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-1.5 md:p-2 rounded-lg bg-secondary/50 text-primary flex-shrink-0">
                  <Users className="h-5 w-5 md:h-6 md:w-6" />
                </div>
                <h2 className="text-xl md:text-3xl font-bold text-foreground m-0 leading-tight">
                  1. The Golden Rule: Family Name First
                </h2>
              </div>
              <p>
                In Japan, the collective comes before the individual. This is reflected in the name order: <strong>[Family Name] + [Given Name]</strong>.
              </p>
              <div className="bg-muted/30 p-6 rounded-2xl border border-border/40 my-6">
                <p className="font-medium text-foreground m-0">
                  Example: In the name <span className="text-primary italic font-semibold">Tanaka Yuki</span>, Tanaka is the family name (surname) and Yuki is the given name.
                </p>
              </div>
              <div className="flex gap-4 p-4 rounded-xl bg-secondary/20 border border-secondary/50 items-start">
                <Info className="h-5 w-5 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-bold text-foreground m-0">The 2026 Standard</h4>
                  <p className="text-sm mt-1 mb-0">
                    Since 2020, the Japanese government has officially recommended that Japanese names be written in the traditional order even in English documents. To avoid confusion, many now write the surname in ALL CAPS (e.g., TANAKA Yuki).
                  </p>
                </div>
              </div>
            </section>

            <section id="three-scripts">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-1.5 md:p-2 rounded-lg bg-secondary/50 text-primary flex-shrink-0">
                  <PenTool className="h-5 w-5 md:h-6 md:w-6" />
                </div>
                <h2 className="text-xl md:text-3xl font-bold text-foreground m-0 leading-tight">
                  2. The Three Scripts: Kanji, Hiragana, and Katakana
                </h2>
              </div>
              <p>
                A Japanese name isn't just a sound; it’s a visual choice. Names are usually written using one of three systems:
              </p>
              <ScriptTable data={[
                { name: "Kanji", usage: "Most common; each character has a specific meaning.", example: "明 (Akira - 'Bright')" },
                { name: "Hiragana", usage: "Used for a 'softer,' more feminine or approachable feel.", example: "さくら (Sakura)" },
                { name: "Katakana", usage: "Used for foreign names or 'modern/cool' nicknames.", example: "マイケル (Michael)" },
              ]} />
            </section>

            <section id="honorifics">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-1.5 md:p-2 rounded-lg bg-secondary/50 text-primary flex-shrink-0">
                  <Book className="h-5 w-5 md:h-6 md:w-6" />
                </div>
                <h2 className="text-xl md:text-3xl font-bold text-foreground m-0 leading-tight">
                  3. The Power of Honorifics (-san, -kun, -chan)
                </h2>
              </div>
              <p>
                In Japan, calling someone just by their name is often considered rude or "weirdly intimate." You must add a suffix (honorific) to show respect:
              </p>
              <div className="grid gap-4 sm:grid-cols-2 not-prose">
                {[
                  { tag: "-san (さん)", desc: "The 'Safe' option. Gender-neutral and equivalent to Mr./Ms. Use this for 90% of people you meet." },
                  { tag: "-sama (様)", desc: "Ultra-polite. Used for customers, deities, or people of very high rank." },
                  { tag: "-kun (くん)", desc: "Traditionally used for younger males or peers in a friendly/work setting." },
                  { tag: "-chan (ちゃん)", desc: "Diminutive and cute. Used for children, pets, or very close female friends." },
                  { tag: "-sensei (先生)", desc: "Reserved for masters of their craft—teachers, doctors, lawyers, or artists." }
                ].map((item) => (
                  <div key={item.tag} className="p-5 rounded-xl border border-border/60 bg-muted/10">
                    <h4 className="font-bold text-primary mb-1">{item.tag}</h4>
                    <p className="text-sm text-muted-foreground leading-snug">{item.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            <section id="foreigners" className="bg-muted/30 rounded-2xl p-8 border border-border/60 text-center">
              <div className="flex items-center gap-3 mb-6 justify-center">
                <div className="p-1.5 md:p-2 rounded-lg bg-secondary/50 text-primary flex-shrink-0">
                  <Globe className="h-5 w-5 md:h-6 md:w-6" />
                </div>
                <h2 className="text-xl md:text-3xl font-bold text-foreground m-0 leading-tight">
                  4. Choosing a Name as a Foreigner
                </h2>
              </div>
              <p className="mb-6">
                If you are looking for a Japanese "alias" or writing a non-Japanese character, you have two main paths:
              </p>
              <div className="space-y-6 mb-8 text-left">
                <div>
                  <h4 className="font-bold text-foreground">Transliteration (Katakana)</h4>
                  <p className="m-0 text-muted-foreground">Converting your name based on sound (e.g., "David" becomes Deibiddo). This is the standard, most respectful route for non-Japanese people.</p>
                </div>
                <div>
                  <h4 className="font-bold text-foreground">Ateji (Kanji by Sound)</h4>
                  <p className="m-0 text-muted-foreground">Choosing Kanji that sound like your name but have cool meanings (e.g., "Maria" becomes True-Village-Asia). This is stylized and common in art or calligraphy.</p>
                </div>
              </div>
              <div className="text-center pt-6 border-t border-border/40 flex flex-col items-center">
                <p className="mb-6 font-medium text-foreground">Need to see how your name looks in Japanese?</p>
                <NextLink href="/tools/japanese-name-generator" className="w-full sm:w-auto">
                  <Button size="lg" className="bg-primary hover:bg-primary/90 text-white px-6 md:px-8 rounded-full shadow-elegant w-full sm:w-auto h-auto py-3 md:py-4 text-sm md:text-base whitespace-normal font-bold">
                    Try Our Japanese Name Generator
                  </Button>
                </NextLink>
                <p className="mt-4 text-sm text-muted-foreground italic">
                  Our algorithm handles the Kanji and pronunciation logic for you automatically!
                </p>
              </div>
            </section>

            <section id="faq" className="text-left">
              <h2 className="text-3xl font-bold text-foreground mb-8">Frequently Asked Questions</h2>
              <div className="space-y-8">
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">Can I name my child "Miku"?</h3>
                  <p>Yes! Miku is a popular modern name often associated with music and the future. In 2026, names from popular culture are increasingly accepted.</p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">Is Mizuki a first or last name?</h3>
                  <p>It can be both! While it is most commonly a given name, it can occasionally appear as a surname depending on the Kanji used.</p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">What is "Seimei Handan"?</h3>
                  <p>It is the traditional Japanese practice of "Name Diagnosis." It analyzes the stroke count of a name's Kanji to determine if the name is lucky or auspicious.</p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">Do Japanese people have middle names?</h3>
                  <p>Traditionally, no. The concept of a middle name does not exist in Japanese culture. Many foreigners end up creating a "Legal Alias" (Tsuushou) to simplify their documents.</p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">Can a foreigner have an official Kanji name?</h3>
                  <p>Yes, but with conditions. While foreigners are registered in Katakana by default, you can register a Legal Alias in Kanji if you can prove you use it in your daily life.</p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">What are "Kira-Kira" names and are they legal?</h3>
                  <p>"Kira-Kira" (sparkly) names are unique names where Kanji and pronunciation don't traditionally match. As of 2026, new laws require that a name's reading must be "generally accepted" by society.</p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">How do Japanese nicknames (Aishō) work?</h3>
                  <p>Japanese nicknames are usually formed by shortening the name and adding a suffix like -chan or -kun. Sounds often blend (e.g., Katsuki becomes Kacchan).</p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">Why did the Japanese government change the name order in 2020?</h3>
                  <p>To preserve cultural identity. The government officially requested a shift back to Surname + Given Name to align with how Japanese names are used at home and in neighboring countries.</p>
                </div>
              </div>
            </section>
          </div>
        </article>
      </main>
    </div>
  );
};

export default ViewClient;
