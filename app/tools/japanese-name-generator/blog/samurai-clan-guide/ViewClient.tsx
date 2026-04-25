"use client";

import { Button } from "@/components/ui/button";
import { ArrowLeft, Sword, Shield, History, MapPin, Sparkles } from "lucide-react";
import NextLink from "next/link";

const ClanTable = ({ data }: { data: { name: string; region: string; leader: string; legacy: string }[] }) => (
  <div className="overflow-x-auto my-8 rounded-xl border border-border/60 shadow-sm text-left">
    <table className="w-full text-left border-collapse">
      <thead className="bg-muted/50">
        <tr>
          <th className="px-4 py-3 font-semibold text-sm">Clan Name</th>
          <th className="px-4 py-3 font-semibold text-sm">Region</th>
          <th className="px-4 py-3 font-semibold text-sm">Famous Leader</th>
          <th className="px-4 py-3 font-semibold text-sm">Legacy</th>
        </tr>
      </thead>
      <tbody className="divide-y divide-border/40">
        {data.map((item) => (
          <tr key={item.name} className="hover:bg-muted/20 transition-colors">
            <td className="px-4 py-3 text-sm font-bold text-primary">{item.name}</td>
            <td className="px-4 py-3 text-sm text-muted-foreground">{item.region}</td>
            <td className="px-4 py-3 text-sm font-medium">{item.leader}</td>
            <td className="px-4 py-3 text-sm text-muted-foreground">{item.legacy}</td>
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
              <History className="mr-2 h-3 w-3" />
              Historical Archives
            </div>
            <h1 className="text-3xl font-bold tracking-tight text-foreground md:text-5xl lg:text-6xl mb-6 leading-tight">
              Samurai Clan Names: The Legendary Families of Feudal Japan
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
              In feudal Japan, a name was more than just an identity—it was a declaration of power, loyalty, and lineage. Samurai clans, or Buke (武家), were military families that shaped the history of the nation for nearly seven centuries.
            </p>
          </header>

          <div className="prose prose-zinc max-w-none space-y-16 text-slate-600 leading-relaxed font-medium">
            <section className="space-y-6">
              <p>
                In feudal Japan, a name was never just a means of identification; it was a declaration of power, loyalty, and historical lineage. The samurai clans, collectively known as the <strong>Buke</strong> (武家), were military families that formed the ruling class of Japan for nearly seven centuries. These bloodlines dictated everything from political influence to the right to carry the <em>daishō</em> (the pair of samurai swords).
              </p>
              <p>
                Whether you are a novelist building a character for a historical epic, a gamer looking for an authentic clan handle, or a history enthusiast, understanding these legendary bloodlines is essential. In this ultimate guide, we explore the most powerful samurai clans that shaped the nation, their regional territories, and the lasting legacy of their family crests (Mon) in 2026.
              </p>
            </section>

            <section id="great-clans">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-1.5 md:p-2 rounded-lg bg-secondary/50 text-primary flex-shrink-0">
                  <Sword className="h-5 w-5 md:h-6 md:w-6" />
                </div>
                <h2 className="text-xl md:text-3xl font-bold text-foreground m-0 leading-tight">
                  1. The Four Great Clans (Gempeitōkitsu)
                </h2>
              </div>
              <p>
                During the Heian period, four massive aristocratic clans dominated Japanese politics. Almost all later samurai families claimed descent from one of these "Big Four".
              </p>
              <div className="grid gap-6 sm:grid-cols-2 mt-8 not-prose">
                {[
                  { name: "Minamoto Clan", kanji: "源", desc: "Also known as the Genji. They established the first Shogunate in Kamakura. They are the ultimate symbols of samurai victory." },
                  { name: "Taira Clan", kanji: "平", desc: "The Heike. Arch-rivals of the Minamoto. Though they were defeated in the Genpei War, their cultural legacy remains legendary." },
                  { name: "Fujiwara Clan", kanji: "藤原", desc: "While primarily court nobles, they controlled the emperors through marriage and politics for centuries." },
                  { name: "Tachibana Clan", kanji: "橘", desc: "A noble family meaning 'Citrus,' often holding high positions in the Imperial court." }
                ].map((clan) => (
                  <div key={clan.name} className="p-6 rounded-2xl border border-border/60 bg-muted/20">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="font-bold text-xl text-foreground">{clan.name}</h3>
                      <span className="text-2xl font-jp text-primary">{clan.kanji}</span>
                    </div>
                    <p className="text-sm text-muted-foreground text-left">{clan.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            <section id="sengoku-clans">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-1.5 md:p-2 rounded-lg bg-secondary/50 text-primary flex-shrink-0">
                  <Shield className="h-5 w-5 md:h-6 md:w-6" />
                </div>
                <h2 className="text-xl md:text-3xl font-bold text-foreground m-0 leading-tight">
                  2. Iconic Clans of the Sengoku Period
                </h2>
              </div>
              <p>
                These families rose to power during the "Age of Warring States," where tactical genius meant survival.
              </p>
              <ClanTable data={[
                { name: "Oda", region: "Owari", leader: "Oda Nobunaga", legacy: "The Great Unifier; first to use firearms effectively." },
                { name: "Takeda", region: "Kai", leader: "Takeda Shingen", legacy: "Famous for the 'Cavalry Charge' and mountain warfare." },
                { name: "Uesugi", region: "Echigo", leader: "Uesugi Kenshin", legacy: "Known as the 'God of War' for his tactical brilliance." },
                { name: "Date", region: "Mutsu", leader: "Date Masamune", legacy: "The 'One-Eyed Dragon'; known for his iconic crescent moon helmet." },
                { name: "Tokugawa", region: "Mikawa", leader: "Tokugawa Ieyasu", legacy: "Founded the Edo Shogunate, bringing 250 years of peace." },
              ]} />
            </section>

            <section id="specialized-clans">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-1.5 md:p-2 rounded-lg bg-secondary/50 text-primary flex-shrink-0">
                  <MapPin className="h-5 w-5 md:h-6 md:w-6" />
                </div>
                <h2 className="text-xl md:text-3xl font-bold text-foreground m-0 leading-tight">
                  3. Specialized & Niche Clan Lineages
                </h2>
              </div>
              <p className="mb-4">
                Beyond the major houses, specific clans dominated specialized areas of Japanese warfare and culture.
              </p>
              <div className="space-y-6 text-left">
                <div className="flex gap-4 items-start">
                  <div className="mt-2 flex-shrink-0 h-2 w-2 rounded-full bg-primary" />
                  <div>
                    <h3 className="font-bold text-foreground leading-none mb-2">Naval Clans</h3>
                    <p className="text-sm text-muted-foreground m-0 leading-relaxed">The Mori and Murakami clans were the masters of the Japanese seas, controlling trade and pirate activity.</p>
                  </div>
                </div>
                <div className="flex gap-4 items-start">
                  <div className="mt-2 flex-shrink-0 h-2 w-2 rounded-full bg-primary" />
                  <div>
                    <h3 className="font-bold text-foreground leading-none mb-2">Warrior Monks</h3>
                    <p className="text-sm text-muted-foreground m-0 leading-relaxed">While not a "clan" in the blood sense, the Ikko-ikki were a powerful religious force that challenged the greatest samurai lords.</p>
                  </div>
                </div>
                <div className="flex gap-4 items-start">
                  <div className="mt-2 flex-shrink-0 h-2 w-2 rounded-full bg-primary" />
                  <div>
                    <h3 className="font-bold text-foreground leading-none mb-2">The 47 Ronin (Asano Clan)</h3>
                    <p className="text-sm text-muted-foreground m-0 leading-relaxed">The most famous story of samurai loyalty stems from the downfall of the Asano family.</p>
                  </div>
                </div>
              </div>
            </section>

            <section id="choosing-name" className="bg-muted/30 rounded-2xl p-8 border border-border/60 text-center">
              <div className="flex items-center gap-3 mb-6 justify-center">
                <div className="p-1.5 md:p-2 rounded-lg bg-secondary/50 text-primary flex-shrink-0">
                  <Sparkles className="h-5 w-5 md:h-6 md:w-6" />
                </div>
                <h2 className="text-xl md:text-3xl font-bold text-foreground m-0 font-jp leading-tight">
                  4. How to Choose a Clan Name
                </h2>
              </div>
              <p className="mb-6">
                If you are creating an Original Character (OC), follow these naming conventions:
              </p>
              <div className="grid gap-6 sm:grid-cols-3 mb-8 not-prose">
                <div className="text-center p-4">
                  <h4 className="font-bold text-foreground mb-2">Geography</h4>
                  <p className="text-sm text-muted-foreground">Names taken from the land, like Yamamoto (Base of the mountain).</p>
                </div>
                <div className="text-center p-4">
                  <h4 className="font-bold text-foreground mb-2">Animal Totems</h4>
                  <p className="text-sm text-muted-foreground">Strong imagery like Kurobane (Black Feathers).</p>
                </div>
                <div className="text-center p-4">
                  <h4 className="font-bold text-foreground mb-2">The Mon (Crest)</h4>
                  <p className="text-sm text-muted-foreground">Geometric family crests used to identify warriors.</p>
                </div>
              </div>
              <div className="text-center flex justify-center flex-col items-center">
                <NextLink href="/tools/japanese-name-generator" className="w-full sm:w-auto">
                  <Button size="lg" className="bg-primary hover:bg-primary/90 text-white px-6 md:px-8 rounded-full shadow-elegant w-full sm:w-auto h-auto py-3 md:py-4 text-sm md:text-base whitespace-normal font-bold">
                    Create Your Own Legend Name
                  </Button>
                </NextLink>
                <p className="mt-4 text-sm italic text-muted-foreground">
                  Want an authentic-sounding name without the history lesson? Use our Japanese Name Generator instantly.
                </p>
              </div>
            </section>

            <section id="faq" className="text-left">
              <h2 className="text-3xl font-bold text-foreground mb-8">Frequently Asked Questions</h2>
              <div className="space-y-8">
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">What is the strongest samurai clan in history?</h3>
                  <p>Historically, the Minamoto are often considered the strongest for establishing the first military government, but the Tokugawa were the most successful at maintaining long-term peace.</p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">Do samurai clans still exist today?</h3>
                  <p>While the samurai class was officially abolished in 1868, many families still carry these prestigious surnames and maintain their ancestral records and family crests.</p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">What is a cool clan name for gaming?</h3>
                  <p>Names like Kurosawa (Black Marsh), Tsukishiro (Moon Castle), and Arashi (Storm) are highly popular for their "cool" factor in RPGs and MMOs.</p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">Were Samurai names given randomly?</h3>
                  <p>No. Samurai naming was a highly structured process called Nanori. Typically, a samurai’s name combined a character from his father’s or grandfather’s name with a new character to signify a "continuation of the bloodline."</p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">What is a "Mon" and why did clans have them?</h3>
                  <p>A Mon (or Kamon) is a Japanese family crest. Samurai adopted them for the battlefield so that warriors could distinguish friend from foe in the chaos of combat.</p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">Did female samurai have different clan names?</h3>
                  <p>Female samurai, or Onna-musha, carried their birth clan’s family name just like the men. While their given names were often softer, their clan identity remained their primary source of status.</p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">What happened to a samurai's name if they became a "Ronin"?</h3>
                  <p>A Ronin was a samurai without a master. While they technically kept their family name, they often lost the right to use it in official ceremonies.</p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">Are there any samurai clans that still exist today?</h3>
                  <p>Yes. Many legendary clans like the Tokugawa, Date, and Shimazu still have living descendants who often manage historical foundations and ancestral shrines.</p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">What is the rarest samurai surname?</h3>
                  <p>Some of the rarest surnames today are those of clans that fell during the Sengoku wars, such as Kobayakawa or Ukita, whose lineages were dissolved after 1600.</p>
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
