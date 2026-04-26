"use client";

import { useState, useEffect } from "react";
import { Sparkles, ArrowRight, History, Info } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { 
  type Gender, 
  type JapaneseName, 
  generateJapaneseName, 
  themeLabels 
} from "@/lib/japanese-name-data";
import { translateNameToJapanese } from "@/lib/name-translator";
import NameCard from "@/components/NameCard";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Languages, UserCircle } from "lucide-react";

export default function JapaneseNameGeneratorClient() {
  const [gender, setGender] = useState<Gender | "any">("female");
  const [theme, setTheme] = useState<string>("any");
  const [result, setResult] = useState<JapaneseName | null>(null);
  const [englishName, setEnglishName] = useState("");
  const [translationResult, setTranslationResult] = useState<{ katakana: string; romaji: string } | null>(null);

  // Default to showing a name on mount
  useEffect(() => {
    if (!result) {
      handleGenerate();
    }
  }, []);

  const handleGenerate = () => {
    const newName = generateJapaneseName(gender as Gender, theme);
    setResult(newName);
    setTranslationResult(null);
  };

  const handleTranslate = () => {
    if (!englishName.trim()) return;
    const translation = translateNameToJapanese(englishName);
    setTranslationResult(translation);
    setResult(null);
  };

  const themes = Object.entries(themeLabels);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "name": "Authentic Japanese Name Generator",
    "description": "Discover a random japanese name generator that provides authentic kanji, meanings, and pronunciation guides for every result.",
    "url": "https://www.utilitymania.com/tools/japanese-name-generator",
    "applicationCategory": "EducationalApplication",
    "operatingSystem": "All"
  };

  return (
    <div className="min-h-screen bg-gradient-zen pb-10 pt-4 font-sans">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      
      <header id="top" className="mx-auto max-w-5xl px-8 pt-8 pb-6 text-center md:pt-12 scroll-mt-32">
        <p className="font-jp text-sm tracking-[0.3em] text-primary font-bold">
          名前ジェネレーター
        </p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight text-foreground md:text-5xl leading-tight">
          Authentic Japanese Name Generator 2026: Names with Meanings & Kanji
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-base text-muted-foreground md:text-lg">
          Discover a random japanese name generator that provides authentic kanji,
          meanings, and pronunciation guides for every result.
        </p>
      </header>

      <main className="container mx-auto max-w-3xl px-4">
        <Tabs defaultValue="generate" className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-8 h-12 bg-card border border-border/60 rounded-xl">
            <TabsTrigger value="generate" className="rounded-lg data-[state=active]:bg-primary data-[state=active]:text-white font-bold gap-2">
              <Sparkles className="h-4 w-4" />
              Random Generator
            </TabsTrigger>
            <TabsTrigger value="translate" className="rounded-lg data-[state=active]:bg-primary data-[state=active]:text-white font-bold gap-2">
              <Languages className="h-4 w-4" />
              Name Translator
            </TabsTrigger>
          </TabsList>

          <TabsContent value="generate">
            {/* Tool Section */}
            <section className="rounded-2xl border border-border/60 bg-card p-6 shadow-soft md:p-8">
              <div className="space-y-6">
                <div>
                  <p className="mb-3 text-sm font-medium text-foreground">Gender Selection</p>
                  <ToggleGroup
                    type="single"
                    value={gender}
                    onValueChange={(v) => v && setGender(v as Gender)}
                    className="grid grid-cols-3 gap-2"
                  >
                    <ToggleGroupItem
                      value="male"
                      className="data-[state=on]:bg-primary data-[state=on]:text-white font-bold"
                    >
                      Male
                    </ToggleGroupItem>
                    <ToggleGroupItem
                      value="female"
                      className="data-[state=on]:bg-primary data-[state=on]:text-white font-bold"
                    >
                      Female
                    </ToggleGroupItem>
                    <ToggleGroupItem
                      value="any"
                      className="data-[state=on]:bg-primary data-[state=on]:text-white font-bold"
                    >
                      Neutral
                    </ToggleGroupItem>
                  </ToggleGroup>
                </div>

                <div>
                  <p className="mb-3 text-sm font-medium text-foreground">Theme / Category</p>
                  <Select value={theme} onValueChange={(v) => setTheme(v)}>
                    <SelectTrigger className="w-full h-12 rounded-xl text-base">
                      <SelectValue placeholder="Any theme" />
                    </SelectTrigger>
                    <SelectContent className="rounded-xl">
                      <SelectItem value="any">Any theme</SelectItem>
                      {themes.map(([value, label]) => (
                        <SelectItem key={value} value={value}>
                          {label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <Button
                  size="lg"
                  onClick={handleGenerate}
                  className="w-full h-14 gap-2 bg-primary text-white hover:bg-primary/90 text-lg font-bold rounded-xl shadow-lg shadow-primary/20 transition-all"
                >
                  <Sparkles className="h-5 w-5" />
                  Generate Name
                </Button>
              </div>
            </section>

            {result && (
              <section className="mt-8 animate-in fade-in slide-in-from-top-2 duration-500">
                <NameCard result={result} onRegenerate={handleGenerate} />
              </section>
            )}
          </TabsContent>

          <TabsContent value="translate">
            <section className="rounded-2xl border border-border/60 bg-card p-6 shadow-soft md:p-8">
              <div className="space-y-6">
                <div>
                  <p className="mb-3 text-sm font-medium text-foreground">Enter Your Name in English</p>
                  <div className="flex gap-2">
                    <Input
                      placeholder="e.g. John Smith"
                      value={englishName}
                      onChange={(e) => setEnglishName(e.target.value)}
                      className="h-12 rounded-xl text-base border-border/60 focus-visible:ring-primary"
                      onKeyDown={(e) => e.key === 'Enter' && handleTranslate()}
                    />
                  </div>
                </div>

                <Button
                  size="lg"
                  onClick={handleTranslate}
                  className="w-full h-14 gap-2 bg-primary text-white hover:bg-primary/90 text-lg font-bold rounded-xl shadow-lg shadow-primary/20 transition-all"
                >
                  <Languages className="h-5 w-5" />
                  See My Name in Japanese
                </Button>
              </div>
            </section>

            {translationResult && (
              <section className="mt-8 animate-in fade-in slide-in-from-top-2 duration-500">
                <div className="rounded-2xl border border-primary/20 bg-card p-8 shadow-soft text-center relative overflow-hidden group">
                  <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                    <UserCircle className="h-24 w-24 text-primary" />
                  </div>
                  
                  <p className="text-sm font-jp tracking-[0.2em] text-primary font-bold mb-4">YOUR NAME IN KATAKANA</p>
                  
                  <div className="space-y-2">
                    <h2 className="text-6xl font-bold text-foreground font-jp mb-2">
                      {translationResult.katakana}
                    </h2>
                    <p className="text-xl text-muted-foreground italic">
                      Pronounced: <span className="text-foreground font-semibold not-italic">{translationResult.romaji}</span>
                    </p>
                  </div>

                  <div className="mt-8 pt-6 border-t border-border/40 text-left">
                    <div className="flex items-start gap-3">
                      <div className="mt-1 rounded-full bg-primary/10 p-1">
                        <Info className="h-4 w-4 text-primary" />
                      </div>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        In Japan, foreign names are written in <span className="text-foreground font-medium">Katakana</span>, 
                        a phonetic alphabet. This translation uses standard phonetic mappings to capture how your name sounds 
                        to a Japanese speaker.
                      </p>
                    </div>
                  </div>
                  
                  <Button 
                    variant="ghost" 
                    className="mt-6 text-primary hover:text-primary hover:bg-primary/5 font-bold"
                    onClick={() => {
                      setEnglishName("");
                      setTranslationResult(null);
                    }}
                  >
                    Translate Another
                  </Button>
                </div>
              </section>
            )}
          </TabsContent>
        </Tabs>

        {/* SEO SNIPING SECTION */}
        <section id="specialized" className="mt-20 space-y-12 border-t border-border/40 pt-16 scroll-mt-20 text-left">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight text-foreground">
              Specialized Japanese Generators
            </h2>
            <p className="mt-4 text-muted-foreground">
              Beyond individuals, our engine can be tuned to provide culturally accurate names for a variety of specific needs.
            </p>

            <div className="mt-8 grid gap-6 md:grid-cols-2">
              <div className="rounded-xl border border-border/60 bg-card/50 p-6">
                <h3 className="text-lg font-medium text-primary">Town & City Names</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Need a setting for your story? Our japanese city name generator and
                  japanese village name generator provide evocative locations grounded in actual geography.
                </p>
              </div>
              <div className="rounded-xl border border-border/60 bg-card/50 p-6">
                <h3 className="text-lg font-medium text-primary">Clan & Samurai Names</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Forge a legacy with our japanese clan name generator.
                  Perfect for dymio or rōnin characters that require surnames with historical weight.
                </p>
              </div>
              <div className="rounded-xl border border-border/60 bg-card/50 p-6">
                <h3 className="text-lg font-medium text-primary">Sword (Katana) Names</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Every legendary blade deserves a soul. Use our japanese sword name generator to
                  find names that reflect the spirit and craftsmanship of a master-forged katana.
                </p>
              </div>
              <div className="rounded-xl border border-border/60 bg-card/50 p-6">
                <h3 className="text-lg font-medium text-primary">Restaurant & Business Names</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Starting a venture? Our japanese restaurant name generator creates authentic names
                  for sushiya, izakaya, or small businesses based in Japan.
                </p>
              </div>
            </div>
          </div>

          {/* EDUCATIONAL SECTION */}
          <div id="guide" className="space-y-6 scroll-mt-20">
            <h2 className="text-2xl font-semibold tracking-tight text-foreground">
              How to Choose an Authentic Japanese Name
            </h2>
            <div className="prose prose-sm prose-zinc dark:prose-invert max-w-none text-muted-foreground space-y-4">
              <p>
                Choosing the right identity from a japanese name generator involves more than just picking a cool-sounding word.
                In Japanese culture, names are deeply symbolic and are almost always written in Kanji—logographic characters.
                Each character carries a specific meaning, and parents often spend weeks deciding on combinations that represent their hopes,
                such as "soaring sunlight" or "dignified beauty." While a japanese name generator from english can help
                you find an equivalent based on phonetics, understanding the underlying Kanji is essential for true authenticity.
                Our new <strong>Name Translator</strong> feature allows you to see exactly how your English name is written in Katakana,
                the script used for foreign names in Japan.
              </p>
              <p>
                Beyond Kanji, names are often represented in Hiragana for informal settings, and Katakana is
                used specifically for foreign names. When using a japanese last name generator, remember the traditional
                naming convention: the surname comes first, followed by the given name. For example, in "Sato Haruto," Sato is the family name.
                This order reflects the cultural emphasis on family and lineage over individualism.
              </p>
              <p>
                Our japanese name generator with meanings is designed to bridge the gap between simple random generation and
                cultural precision. Whether you need a japanese girl name generator or a japanese male name generator,
                our tool ensures that gender-specific nuances and seasonal themes are respected. By providing the Kanji, Hiragana, and English Romaji,
                we help you understand exactly what a name represents before you commit to it.
              </p>
            </div>
          </div>

          {/* BLOG PILLAR LINKS */}
          <div className="space-y-6">
            <h2 className="text-2xl font-semibold tracking-tight text-foreground">
              Japanese Naming Blog
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <Link href="/tools/japanese-name-generator/blog/girl-names-meanings" className="p-4 rounded-xl border border-border/60 hover:bg-muted/50 transition-colors">
                <h4 className="font-bold text-foreground">Girl Names & Meanings</h4>
                <p className="text-xs text-muted-foreground mt-1">100+ beautiful names with Kanji and deep significance.</p>
              </Link>
              <Link href="/tools/japanese-name-generator/blog/samurai-clan-guide" className="p-4 rounded-xl border border-border/60 hover:bg-muted/50 transition-colors">
                <h4 className="font-bold text-foreground">Samurai Clan Guide</h4>
                <p className="text-xs text-muted-foreground mt-1">Legendary families and the history of Buke lineages.</p>
              </Link>
              <Link href="/tools/japanese-name-generator/blog/naming-conventions" className="p-4 rounded-xl border border-border/60 hover:bg-muted/50 transition-colors">
                <h4 className="font-bold text-foreground">Naming Conventions</h4>
                <p className="text-xs text-muted-foreground mt-1">Master the order, honorifics, and etiquette.</p>
              </Link>
              <Link href="/tools/japanese-name-generator/blog/anime-name-guide" className="p-4 rounded-xl border border-border/60 hover:bg-muted/50 transition-colors">
                <h4 className="font-bold text-foreground">Anime Name Ideas</h4>
                <p className="text-xs text-muted-foreground mt-1">120+ cool names for OCs and characters.</p>
              </Link>
            </div>
          </div>

          {/* FAQ SECTION */}
          <div id="faq" className="space-y-6 scroll-mt-20">
            <h2 className="text-2xl font-semibold tracking-tight text-foreground">
              Frequently Asked Questions
            </h2>
            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="item-1" className="border-border/60">
                <AccordionTrigger className="text-left font-medium text-foreground">
                  Can I generate a Japanese name from my English name?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground text-left">
                  Yes! Use our <strong>Name Translator</strong> tab at the top of this tool. It will convert your English name 
                  into Katakana phonetically. While you can find a phonetic translation, many people also prefer to find a Japanese name that
                  matches the *meaning* of their English name. For instance, if your name is "Leo" (meaning Lion), you might
                  choose a name like "Shishi" or one with powerful kanji like "Raiden" to capture that spirit.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-2" className="border-border/60">
                <AccordionTrigger className="text-left font-medium text-foreground">
                  How do Japanese name meanings work?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground text-left">
                  Japanese name meanings are derived from the specific Kanji characters used. A single sound can be written
                  in dozens of different ways. For example, the name "Hana" could mean "Flower" (花) or "Beginning" (端).
                  Our generator provides both the characters and their specific meanings.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-3" className="border-border/60">
                <AccordionTrigger className="text-left font-medium text-foreground">
                  Are these names suitable for Anime OCs (Original Characters)?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground text-left">
                  Absolutely. We have a dedicated "Anime & Cool" category specifically for those looking for names with
                  protagonist energy. These names are chosen for their striking Kanji and modern appeal, making them
                  perfect for manga, light novels, or gaming avatars.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-4" className="border-border/60">
                <AccordionTrigger className="text-left font-medium text-foreground">
                  What is the difference between Kanji and Hiragana in names?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground text-left">
                  Kanji are symbols that represent concepts or objects, providing the "meaning" of the name.
                  Hiragana is a phonetic alphabet used to show how the Kanji should be pronounced.
                  Most official Japanese documents require both for total clarity.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </section>
      </main>
    </div>
  );
}
