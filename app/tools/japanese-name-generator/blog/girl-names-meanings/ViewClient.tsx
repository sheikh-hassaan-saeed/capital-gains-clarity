"use client";

import { Button } from "@/components/ui/button";
import { ArrowLeft, Sparkles, BookOpen, Moon, Heart } from "lucide-react";
import NextLink from "next/link";

const NameTable = ({ data }: { data: { no: number; name: string; kanji: string; meaning: string }[] }) => (
  <div className="overflow-x-auto my-8 rounded-xl border border-border/60 shadow-sm">
    <table className="w-full text-left border-collapse">
      <thead className="bg-muted/50">
        <tr>
          <th className="px-4 py-3 font-semibold text-sm">No.</th>
          <th className="px-4 py-3 font-semibold text-sm">Name</th>
          <th className="px-4 py-3 font-semibold text-sm font-jp">Kanji (漢字)</th>
          <th className="px-4 py-3 font-semibold text-sm">Meaning</th>
        </tr>
      </thead>
      <tbody className="divide-y divide-border/40">
        {data.map((item) => (
          <tr key={item.no} className="hover:bg-muted/20 transition-colors">
            <td className="px-4 py-3 text-sm text-muted-foreground">{item.no}</td>
            <td className="px-4 py-3 text-sm font-medium">{item.name}</td>
            <td className="px-4 py-3 text-lg font-jp text-primary">{item.kanji}</td>
            <td className="px-4 py-3 text-sm text-muted-foreground">{item.meaning}</td>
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
        <div className="mb-10">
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
              <Sparkles className="mr-2 h-3 w-3" />
              2026 Naming Guide
            </div>
            <h1 className="text-3xl font-bold tracking-tight text-foreground md:text-5xl lg:text-6xl mb-6 leading-tight">
              100+ Best Japanese Girl Names with Meanings & Kanji
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
              Choosing a Japanese name is about more than just a beautiful sound; it's about the Kanji (漢字). Each character carries a unique story, a wish from the parents, or a connection to the natural world.
            </p>
          </header>

          <div className="prose prose-zinc max-w-none space-y-12 text-slate-600 leading-relaxed font-medium">
            <section className="space-y-6">
              <p>
                In Japanese culture, the act of naming a child is a sacred ritual known as <em>meimei</em>. It is guided by the philosophy of <strong>Kotodama</strong> (言霊)—the belief that mystical powers dwell in words and names. When parents choose a name, they are not just selecting a label; they are weaving a tapestry of hopes, ancestral connections, and natural beauty into their child's identity.
              </p>
              <p>
                In this comprehensive guide, we've compiled over 100 authentic Japanese girl names, meticulously categorized by their modern popularity, deep nature roots, and mysterious "dark" aesthetics. Whether you are looking for a name for your child, a fictional character, or a unique social handle, understanding the Kanji and the logic behind these choices will help you find a name that resonates with 2026 standards.
              </p>
            </section>

            <section id="modern-names">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-1.5 md:p-2 rounded-lg bg-secondary/50 text-primary flex-shrink-0">
                  <Heart className="h-5 w-5 md:h-6 md:w-6" />
                </div>
                <h2 className="text-xl md:text-3xl font-bold text-foreground m-0 leading-tight">
                  1. Top 20 Modern & Popular Names (2025-2026 Trends)
                </h2>
              </div>
              <p>
                According to recent data from Japan (SoraNews24, 2026), these names focus on brightness and social connection.
              </p>
              <NameTable data={[
                { no: 1, name: "Sui", kanji: "翠", meaning: "Green / Jade (The most popular name of 2026)" },
                { no: 2, name: "Himari", kanji: "陽葵", meaning: "Sunshine + Hollyhock" },
                { no: 3, name: "Rin", kanji: "凛", meaning: "Dignified and cold / Majestic" },
                { no: 4, name: "Mei", kanji: "芽依", meaning: "Sprouting bud + Reliance" },
                { no: 5, name: "Hina", kanji: "陽菜", meaning: "Good vegetables / Sunny greens" },
                { no: 6, name: "Tsumugi", kanji: "紬", meaning: "Silk fabric (Symbolizes strong connections)" },
                { no: 7, name: "Yua", kanji: "結愛", meaning: "Tie, bind, and love" },
                { no: 8, name: "Mio", kanji: "美桜", meaning: "Beautiful cherry blossom" },
                { no: 9, name: "Koharu", kanji: "小春", meaning: "Small heart / Late summer" },
                { no: 10, name: "Ema", kanji: "恵麻", meaning: "Favor, benefit + Flax" },
                { no: 11, name: "Yuzuki", kanji: "結月", meaning: "Bound moon" },
                { no: 12, name: "Ai", kanji: "愛", meaning: "Pure love / Affection" },
                { no: 13, name: "Iroha", kanji: "彩葉", meaning: "Colorful leaves" },
                { no: 14, name: "Ami", kanji: "亜美", meaning: "Second + Beautiful" },
                { no: 15, name: "Asana", kanji: "朝菜", meaning: "Calm morning" },
                { no: 16, name: "Koto", kanji: "心都", meaning: "City of the heart" },
                { no: 17, name: "Riko", kanji: "莉子", meaning: "White jasmine child" },
                { no: 18, name: "Yui", kanji: "結衣", meaning: "Bound garment / Gentleness" },
                { no: 19, name: "Airi", kanji: "愛莉", meaning: "Love + Jasmine" },
                { no: 20, name: "Noa", kanji: "乃愛", meaning: "My love" },
              ]} />
            </section>

            <section id="nature-names">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-1.5 md:p-2 rounded-lg bg-secondary/50 text-primary flex-shrink-0">
                  <Sparkles className="h-5 w-5 md:h-6 md:w-6" />
                </div>
                <h2 className="text-xl md:text-3xl font-bold text-foreground m-0 leading-tight">
                  2. 25 Nature-Inspired & Aesthetic Names
                </h2>
              </div>
              <p>
                These names reflect the Japanese cultural value of Kacho Fugetsu (the beauty of nature).
              </p>
              <NameTable data={[
                { no: 21, name: "Sakura", kanji: "桜", meaning: "Cherry Blossom" },
                { no: 22, name: "Hana", kanji: "花", meaning: "Flower" },
                { no: 23, name: "Aoi", kanji: "葵", meaning: "Hollyhock" },
                { no: 24, name: "Momoka", kanji: "百花", meaning: "A hundred flowers" },
                { no: 25, name: "Izumi", kanji: "泉", meaning: "Spring / Fountain" },
                { no: 26, name: "Ayame", kanji: "菖蒲", meaning: "Iris flower" },
                { no: 27, name: "Kaede", kanji: "楓", meaning: "Maple tree" },
                { no: 28, name: "Natsumi", kanji: "夏美", meaning: "Summer beauty" },
                { no: 29, name: "Fuyuko", kanji: "冬子", meaning: "Winter child" },
                { no: 30, name: "Haruki", kanji: "春樹", meaning: "Spring tree" },
                { no: 31, name: "Misaki", kanji: "美咲", meaning: "Beautiful blossom" },
                { no: 32, name: "Nanami", kanji: "七海", meaning: "Seven seas" },
                { no: 33, name: "Sora", kanji: "空", meaning: "Sky" },
                { no: 34, name: "Asumi", kanji: "明海", meaning: "Bright sea" },
                { no: 35, name: "Hikari", kanji: "光", meaning: "Light / Radiance" },
                { no: 36, name: "Hotaru", kanji: "蛍", meaning: "Firefly" },
                { no: 37, name: "Chiharu", kanji: "千春", meaning: "A thousand springs" },
                { no: 38, name: "Akari", kanji: "明里", meaning: "Bright village" },
                { no: 39, name: "Kohaku", kanji: "琥珀", meaning: "Amber" },
                { no: 40, name: "Shinju", kanji: "真珠", meaning: "Pearl" },
                { no: 41, name: "Aratani", kanji: "荒谷", meaning: "Precious stone" },
                { no: 42, name: "Kazuki", kanji: "和樹", meaning: "Peaceful tree" },
                { no: 43, name: "Anzu", kanji: "杏", meaning: "Apricot" },
                { no: 44, name: "Cho", kanji: "蝶", meaning: "Butterfly" },
                { no: 45, name: "Umeko", kanji: "梅子", meaning: "Apricot child" },
              ]} />
            </section>

            <section id="dark-names">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-1.5 md:p-2 rounded-lg bg-secondary/50 text-primary flex-shrink-0">
                  <Moon className="h-5 w-5 md:h-6 md:w-6" />
                </div>
                <h2 className="text-xl md:text-3xl font-bold text-foreground m-0 leading-tight">
                  3. 25 Dark & Mysterious Meanings
                </h2>
              </div>
              <p>
                From the quiet beauty of the moon to the depth of shadows, these names evoke a sense of mystery and elegance. They are ideal for those looking for a name with a sophisticated, darker aesthetic.
              </p>
              <NameTable data={[
                { no: 46, name: "Ahmya", kanji: "暗夜", meaning: "Black rain / Dark night" },
                { no: 47, name: "Yami", kanji: "闇", meaning: "Complete darkness" },
                { no: 48, name: "Kageko", kanji: "影子", meaning: "Child of shadow" },
                { no: 49, name: "Akumu", kanji: "悪夢", meaning: "Nightmare" },
                { no: 50, name: "Higure", kanji: "日暮れ", meaning: "Sunset / Dusk" },
                { no: 51, name: "Kurai", kanji: "暗い", meaning: "Gloomy / Dark" },
                { no: 52, name: "Mayoi", kanji: "迷い", meaning: "Lost in darkness" },
                { no: 53, name: "Kumori", kanji: "曇り", meaning: "Cloudy / Overcast" },
                { no: 54, name: "Shizuku", kanji: "雫", meaning: "Water droplet (Symbolic of dark rain)" },
                { no: 55, name: "Oboro", kanji: "朧", meaning: "Hazy / Misty moon" },
                { no: 56, name: "Kuroha", kanji: "黒羽", meaning: "Black feather" },
                { no: 57, name: "Tsukiko", kanji: "月子", meaning: "Moon child" },
                { no: 58, name: "Yozora", kanji: "夜空", meaning: "Night sky" },
                { no: 59, name: "Hisoka", kanji: "密", meaning: "Secretive / Reserved" },
                { no: 60, name: "Komorebi", kanji: "木漏れ日", meaning: "Light through dark leaves" },
                { no: 61, name: "Anri", kanji: "闇里", meaning: "Dark village" },
                { no: 62, name: "Yamitsuki", kanji: "闇月", meaning: "Dark moon" },
                { no: 63, name: "Yoruhikari", kanji: "夜光", meaning: "Night light" },
                { no: 64, name: "Inei", kanji: "陰影", meaning: "Graceful shadow" },
                { no: 65, name: "Kageri", kanji: "陰", meaning: "Shade / Subtle darkness" },
                { no: 66, name: "Kagen", kanji: "下弦", meaning: "Waning moon" },
                { no: 67, name: "Yorunami", kanji: "夜波", meaning: "Night wave" },
                { no: 68, name: "Kurozora", kanji: "黒空", meaning: "Black sky" },
                { no: 69, name: "Anko", kanji: "暗子", meaning: "Dark child" },
                { no: 70, name: "Yamako", kanji: "闇子", meaning: "Child of darkness" },
              ]} />
            </section>

            <section id="character-names">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-1.5 md:p-2 rounded-lg bg-secondary/50 text-primary flex-shrink-0">
                  <BookOpen className="h-5 w-5 md:h-6 md:w-6" />
                </div>
                <h2 className="text-xl md:text-3xl font-bold text-foreground m-0 leading-tight">
                  4. 30 Character & Anime-Ready Names
                </h2>
              </div>
              <p>
                These names pull from popular culture and strong, character-driven traits.
              </p>
              <NameTable data={[
                { no: 71, name: "Mikasa", kanji: "三笠", meaning: "Three bamboo hats" },
                { no: 72, name: "Asuna", kanji: "明日菜", meaning: "Tomorrow's apple" },
                { no: 73, name: "Hinata", kanji: "日向", meaning: "Sunny place" },
                { no: 74, name: "Akame", kanji: "赤目", meaning: "Red eyes" },
                { no: 75, name: "Winry", kanji: "温里", meaning: "Peaceful melody" },
                { no: 76, name: "Saeko", kanji: "冴子", meaning: "Serene child" },
                { no: 77, name: "Nobara", kanji: "野薔薇", meaning: "Wild rose" },
                { no: 78, name: "Sumire", kanji: "菫", meaning: "Violet flower" },
                { no: 79, name: "Hitomi", kanji: "瞳", meaning: "Pupil of the eye / Vision" },
                { no: 80, name: "Aia", kanji: "亜亜", meaning: "Ruler" },
                { no: 81, name: "Kanna", kanji: "夏波", meaning: "Summer wave" },
                { no: 82, name: "Niko", kanji: "虹子", meaning: "Rainbow child" },
                { no: 83, name: "Fumi", kanji: "文", meaning: "Writing / History" },
                { no: 84, name: "Rei", kanji: "霊", meaning: "Spirit / Bell" },
                { no: 85, name: "Masako", kanji: "雅子", meaning: "Elegant child" },
                { no: 86, name: "Hiroko", kanji: "寛子", meaning: "Generous child" },
                { no: 87, name: "Sachiko", kanji: "幸子", meaning: "Child of joy" },
                { no: 88, name: "Junko", kanji: "純子", meaning: "Pure child" },
                { no: 89, name: "Noriko", kanji: "典子", meaning: "Rule / Ceremony child" },
                { no: 90, name: "Wakana", kanji: "和奏", meaning: "Harmony + Music" },
                { no: 91, name: "Kyoko", kanji: "恭子", meaning: "Respectful child" },
                { no: 92, name: "Masae", kanji: "雅江", meaning: "Elegant bay" },
                { no: 93, name: "Hideko", kanji: "秀子", meaning: "Splendid child" },
                { no: 94, name: "Takara", kanji: "宝", meaning: "Jewel / Treasure" },
                { no: 95, name: "Ruri", kanji: "瑠璃", meaning: "Emerald / Lapis Lazuli" },
                { no: 96, name: "Saki", kanji: "咲", meaning: "Hope / To bloom" },
                { no: 97, name: "Michi", kanji: "道", meaning: "Path / Way" },
                { no: 98, name: "Kiko", kanji: "希子", meaning: "Hopeful child" },
                { no: 99, name: "Momo", kanji: "桃", meaning: "Peach" },
                { no: 100, name: "Yuki", kanji: "雪", meaning: "Snow" },
              ]} />
            </section>

            <section className="bg-muted/30 rounded-2xl p-8 border border-border/60 text-center">
              <h2 className="text-2xl font-bold text-foreground mb-4">Why Kanji Matters (The "Utilitymania" Pro-Tip)</h2>
              <p>
                When searching for the perfect name, always look at the characters. For example, Akari can be written as 明里 (Bright Village) or 朱里 (Red Plum). Our generator allows you to see these variations instantly.
              </p>
              <div className="mt-8 flex justify-center">
                <NextLink href="/tools/japanese-name-generator" className="w-full sm:w-auto">
                  <Button size="lg" className="bg-primary hover:bg-primary/90 text-white px-6 md:px-8 rounded-full shadow-elegant w-full sm:w-auto h-auto py-3 md:py-4 text-sm md:text-base whitespace-normal font-bold">
                    Explore AI Japanese Name Generator
                  </Button>
                </NextLink>
              </div>
              <p className="mt-4 text-sm italic text-center">
                Tired of scrolling? Let our AI-Powered Japanese Name Generator find a unique name combination for you with just one click.
              </p>
            </section>

            <section id="faq">
              <h2 className="text-3xl font-bold text-foreground mb-8 text-left">Frequently Asked Questions</h2>
              <div className="space-y-8 text-left">
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">What is a rare female Japanese name?</h3>
                  <p>Names like Yaeko (Multilayered child) or Shinju (Pearl) are elegant but rare in modern Japan.</p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">Can I name my child an Anime name?</h3>
                  <p>Yes, many anime names like Hinata or Mio are actually very common and respected real-world names.</p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">Is the surname always first?</h3>
                  <p>In official Japanese contexts, yes (e.g., Suzuki Himari). In Western contexts, it is often flipped.</p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">What is a "Kira-Kira" name?</h3>
                  <p>"Kira-Kira" (sparkly) names are modern Japanese names that use non-traditional Kanji readings or Western sounds. Examples like Kokorohime (Princess at heart) or Luna written with the Kanji for "Moon" are trending in 2026.</p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">How do I find a Japanese name that sounds Western?</h3>
                  <p>If you want a name that works in both Japan and the West, choose short, "crossover" names like Mei (May), Ema (Emma), Naomi, or Hana (Hannah). These are currently among the most popular choices for international families.</p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">Why do so many Japanese girl names end in -ko, -mi, or -ka?</h3>
                  <p>These are traditional suffixes that add specific meanings:</p>
                  <ul className="list-disc pl-6 space-y-2 mt-2">
                    <li><strong>-ko (子):</strong> Means "child" (e.g., Sachiko).</li>
                    <li><strong>-mi (美):</strong> Means "beauty" (e.g., Nanami).</li>
                    <li><strong>-ka (花/香):</strong> Means "flower" or "fragrance" (e.g., Ichika).</li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">What are some Japanese girl names meaning "Fire"?</h3>
                  <p>For a strong, spirited name, consider Homura (Flame), Akane (Brilliant Red), or Kaen (Blazing Fire). These are popular for characters with powerful personalities.</p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">Is there a specific way to write "Butterfly" as a name?</h3>
                  <p>The most traditional name for butterfly is Chō (蝶). It is considered a rare and elegant name representing transformation and grace.</p>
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
