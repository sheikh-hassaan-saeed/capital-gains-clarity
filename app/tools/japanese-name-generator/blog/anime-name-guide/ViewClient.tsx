"use client";

import { Button } from "@/components/ui/button";
import { ArrowLeft, Play, Heart, Ghost, Zap, Sparkles } from "lucide-react";
import NextLink from "next/link";

const AnimeNameTable = ({ data, title, icon: Icon }: { data: { no: number; name: string; kanji: string; meaning: string }[], title: string, icon: any }) => (
  <div className="space-y-6 text-left">
    <div className="flex items-center gap-3">
      <div className="p-1.5 md:p-2 rounded-lg bg-secondary/50 text-primary flex-shrink-0">
        <Icon className="h-5 w-5 md:h-6 md:w-6" />
      </div>
      <h2 className="text-xl md:text-3xl font-bold text-foreground m-0 leading-tight">{title}</h2>
    </div>
    <div className="overflow-x-auto rounded-xl border border-border/60 shadow-sm">
      <table className="w-full text-left border-collapse">
        <thead className="bg-muted/50">
          <tr>
            <th className="px-4 py-3 font-semibold text-sm">No.</th>
            <th className="px-4 py-3 font-semibold text-sm">Name</th>
            <th className="px-4 py-3 font-semibold text-sm font-jp">Kanji</th>
            <th className="px-4 py-3 font-semibold text-sm">Meaning / Inspiration</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border/40">
          {data.map((item) => (
            <tr key={item.no} className="hover:bg-muted/20 transition-colors">
              <td className="px-4 py-3 text-sm text-muted-foreground">{item.no}</td>
              <td className="px-4 py-3 text-sm font-bold text-foreground">{item.name}</td>
              <td className="px-4 py-3 text-lg font-jp text-primary">{item.kanji}</td>
              <td className="px-4 py-3 text-sm text-muted-foreground">{item.meaning}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

const AnimeNameGuide = () => {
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
              <Play className="mr-2 h-3 w-3 fill-current" />
              Anime & Manga Guide
            </div>
            <h1 className="text-3xl font-bold tracking-tight text-foreground md:text-5xl lg:text-6xl mb-6 leading-tight">
              120+ Cool Anime Name Ideas: The Ultimate 2026 Database
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
              In the anime world, names are the soul of the character. Manga artists use names to hint at a character's destiny.
            </p>
          </header>

          <div className="prose prose-zinc max-w-none space-y-16 text-slate-600 leading-relaxed font-medium">
            <section className="space-y-6">
              <p>
                In the Japanese creative industry, a name is never "just a name." For manga artists and novelists, the process of naming a character is known as <em>seimei handan</em>—a deliberate selection of phonetics and Kanji that reflects the character's personality, their secret history, or their ultimate destiny within the narrative arc.
              </p>
              <p>
                Whether it's Goku (Aware of Emptiness) or Tanjiro (High-valued second son), a name carries the weight of cultural heritage and artistic intent. To help you build your next Original Character (OC), name your gaming avatar, or find a unique social handle, we’ve compiled the largest 2026 database of anime names, complete with their authentic meanings and Kanji symbols.
              </p>
            </section>

            <section className="bg-slate-50 p-8 rounded-3xl border border-border/40">
              <h2 className="text-2xl font-bold text-foreground mb-4">The Evolution of Anime Names in 2026</h2>
              <p>
                Modern anime naming trends have shifted from the traditional "grand" names of the 90s to more localized, nature-based, or abstract phonetic sounds. We are seeing a rise in "crossover" names that sound appealing in both Japanese and Western languages, as global anime distribution continues to hit record highs. Below, we've categorized over 120 names to help you find the specific "vibe" your character needs.
              </p>
            </section>

            <AnimeNameTable 
              title="1. Top 40 Male Anime Names (Power & Leadership)"
              icon={Zap}
              data={[
                { no: 1, name: "Haruto", kanji: "陽翔", meaning: "Sunlight + Soaring (Modern Hero vibe)" },
                { no: 2, name: "Raiden", kanji: "雷電", meaning: "Thunder and Lightning" },
                { no: 3, name: "Satoru", kanji: "悟", meaning: "Enlightenment (Inspired by Gojo Satoru)" },
                { no: 4, name: "Kenshin", kanji: "謙信", meaning: "Humble Truth (Warrior spirit)" },
                { no: 5, name: "Izuku", kanji: "出久", meaning: "From a long time ago (Deku)" },
                { no: 6, name: "Daisuke", kanji: "大輔", meaning: "Great help / Big blessing" },
                { no: 7, name: "Kaito", kanji: "海翔", meaning: "Ocean + Soaring" },
                { no: 8, name: "Akira", kanji: "明", meaning: "Bright / Wisdom" },
                { no: 9, name: "Ren", kanji: "蓮", meaning: "Lotus (Purity/Serenity)" },
                { no: 10, name: "Daisuke", kanji: "大助", meaning: "Large assistant" },
                { no: 11, name: "Shigure", kanji: "時雨", meaning: "Drizzling rain (Mysterious vibe)" },
                { no: 12, name: "Tetsuya", kanji: "哲也", meaning: "Philosophy / Intelligence" },
                { no: 13, name: "Gohan", kanji: "悟飯", meaning: "Gracious / Realizing a meal" },
                { no: 14, name: "Hiroshi", kanji: "弘", meaning: "Generous / Vast" },
                { no: 15, name: "Isamu", kanji: "勇", meaning: "Courage" },
                { no: 16, name: "Kouki", kanji: "幸輝", meaning: "Light and Happiness" },
                { no: 17, name: "Osamu", kanji: "治", meaning: "Discipline / Rule" },
                { no: 18, name: "Seiji", kanji: "聖司", meaning: "Lawful / Holy Manager" },
                { no: 19, name: "Nagisa", kanji: "渚", meaning: "A calm beach" },
                { no: 20, name: "Taiga", kanji: "大河", meaning: "Great River" },
                { no: 21, name: "Makoto", kanji: "真", meaning: "Truth / Sincerity" },
                { no: 22, name: "Masashi", kanji: "雅史", meaning: "Ambition / Elegant History" },
                { no: 23, name: "Kisuke", kanji: "喜助", meaning: "Joyful Help" },
                { no: 24, name: "Hideaki", kanji: "秀明", meaning: "Splendid Brightness" },
                { no: 25, name: "Ken", kanji: "拳", meaning: "Strong / Healthy (Fist)" },
                { no: 26, name: "Kenta", kanji: "健太", meaning: "Healthy and Strong" },
                { no: 27, name: "Daiki", kanji: "大輝", meaning: "Big and Shining" },
                { no: 28, name: "Masaru", kanji: "勝", meaning: "Victory" },
                { no: 29, name: "Jiro", kanji: "次郎", meaning: "Second Son" },
                { no: 30, name: "Ichiro", kanji: "一郎", meaning: "First Son" },
                { no: 31, name: "Tatsuya", kanji: "竜也", meaning: "To become a dragon" },
                { no: 32, name: "Shinji", kanji: "真二", meaning: "True Warrior" },
                { no: 33, name: "Lelouch", kanji: "ルルーシュ", meaning: "Leader of rebellion" },
                { no: 34, name: "Sasuke", kanji: "佐助", meaning: "Helpful one" },
                { no: 35, name: "Itachi", kanji: "鼬", meaning: "Weasel (Symbol of mystery)" },
                { no: 36, name: "Natsu", kanji: "夏", meaning: "Summer" },
                { no: 37, name: "Bakugo", kanji: "爆豪", meaning: "Explosive master" },
                { no: 38, name: "Levi", kanji: "リヴァイ", meaning: "Joined / Attached" },
                { no: 39, name: "Eren", kanji: "エレン", meaning: "Saint / Holy person" },
                { no: 40, name: "Goku", kanji: "悟空", meaning: "Aware of Emptiness" },
              ]}
            />

            <AnimeNameTable 
              title="2. Top 40 Female Anime Names (Grace & Resilience)"
              icon={Heart}
              data={[
                { no: 41, name: "Yuki", kanji: "雪", meaning: "Snow (Serene and pure)" },
                { no: 42, name: "Hikari", kanji: "光", meaning: "Light / Hope" },
                { no: 43, name: "Sakura", kanji: "桜", meaning: "Cherry Blossom" },
                { no: 44, name: "Hinata", kanji: "日向", meaning: "Sunny place" },
                { no: 45, name: "Asuna", kanji: "明日菜", meaning: "Tomorrow's greens" },
                { no: 46, name: "Nobara", kanji: "野薔薇", meaning: "Wild Rose" },
                { no: 47, name: "Mikasa", kanji: "三笠", meaning: "Three Bamboo Hats" },
                { no: 48, name: "Sumire", kanji: "菫", meaning: "Violet Flower" },
                { no: 49, name: "Hitomi", kanji: "瞳", meaning: "Pupil / Vision" },
                { no: 50, name: "Mio", kanji: "美桜", meaning: "Beautiful Cherry Blossom" },
                { no: 51, name: "Nanami", kanji: "七海", meaning: "Seven Seas" },
                { no: 52, name: "Chihiro", kanji: "千尋", meaning: "A thousand searches" },
                { no: 53, name: "Kaede", kanji: "楓", meaning: "Maple Tree" },
                { no: 54, name: "Aoi", kanji: "蒼", meaning: "Blue / Hollyhock" },
                { no: 55, name: "Rin", kanji: "凛", meaning: "Dignified / Cold" },
                { no: 56, name: "Sora", kanji: "空", meaning: "Sky" },
                { no: 57, name: "Hana", kanji: "花", meaning: "Flower" },
                { no: 58, name: "Kanna", kanji: "栞奈", meaning: "Guidance / Summer Wave" },
                { no: 59, name: "Haruka", kanji: "遥", meaning: "Distant / Faraway" },
                { no: 60, name: "Wakana", kanji: "和奏", meaning: "Harmony + Music" },
                { no: 61, name: "Miku", kanji: "未来", meaning: "Beautiful Future" },
                { no: 62, name: "Nezuko", kanji: "禰豆子", meaning: "Red bean child" },
                { no: 63, name: "Tohru", kanji: "透", meaning: "Clear / Transparent" },
                { no: 64, name: "Nami", kanji: "浪", meaning: "Wave" },
                { no: 65, name: "Robin", kanji: "ロビン", meaning: "Bright Fame" },
                { no: 66, name: "Hancock", kanji: "ハンコック", meaning: "Strong Spirit" },
                { no: 67, name: "Uraraka", kanji: "麗", meaning: "Bright and Beautiful" },
                { no: 68, name: "Momo", kanji: "桃", meaning: "Peach" },
                { no: 69, name: "Rem", kanji: "レム", meaning: "Sweet / Gentle" },
                { no: 70, name: "Emilia", kanji: "エミリア", meaning: "Rival / Industrious" },
                { no: 71, name: "Saber", kanji: "セイバー", meaning: "Guardian / Sword" },
                { no: 72, name: "Ritsu", kanji: "律", meaning: "Law / Rhythm" },
                { no: 73, name: "Azusa", kanji: "梓", meaning: "Catalpa Tree" },
                { no: 74, name: "Tsumugi", kanji: "紬", meaning: "Silk cloth" },
                { no: 75, name: "Yui", kanji: "唯", meaning: "Sole / Only one" },
                { no: 76, name: "Nagisa", kanji: "渚", meaning: "Shore" },
                { no: 77, name: "Akame", kanji: "赤目", meaning: "Red Eyes" },
                { no: 78, name: "Esdeath", kanji: "エスデス", meaning: "Cold / Sadistic vibe" },
                { no: 79, name: "Rei", kanji: "零", meaning: "Zero / Spirit" },
                { no: 80, name: "Asuka", kanji: "飛鳥", meaning: "Flying Bird" },
              ]}
            />

            <AnimeNameTable 
              title="3. 40 Niche, Dark & Villain Names (The 'Edge' Factor)"
              icon={Ghost}
              data={[
                { no: 81, name: "Akuma", kanji: "悪魔", meaning: "Demon / Devil" },
                { no: 82, name: "Naraku", kanji: "奈落", meaning: "Hell / Abyss" },
                { no: 83, name: "Hisoka", kanji: "密", meaning: "Secret / Reserved" },
                { no: 84, name: "Yami", kanji: "闇", meaning: "Darkness" },
                { no: 85, name: "Orochi", kanji: "大蛇", meaning: "Eight-headed serpent" },
                { no: 86, name: "Kage", kanji: "影", meaning: "Shadow" },
                { no: 87, name: "Madara", kanji: "斑", meaning: "Mottled / Spotted" },
                { no: 88, name: "Aizen", kanji: "藍染", meaning: "Indigo Dye (Manipulator vibe)" },
                { no: 89, name: "Dio", kanji: "ディオ", meaning: "God (Italian)" },
                { no: 90, name: "Frieza", kanji: "フリーザ", meaning: "Frozen heart" },
                { no: 91, name: "Ulquiorra", kanji: "ウルキオラ", meaning: "Those who cry" },
                { no: 92, name: "Griffith", kanji: "グリフィス", meaning: "Strong prince" },
                { no: 93, name: "Johan", kanji: "ヨハン", meaning: "God is gracious" },
                { no: 94, name: "Kirei", kanji: "綺麗", meaning: "Beautiful (Ironically used)" },
                { no: 95, name: "Gilgamesh", kanji: "ギルガメッシュ", meaning: "King of heroes" },
                { no: 96, name: "Sukuna", kanji: "宿儺", meaning: "Expelling a ghost / Curse" },
                { no: 97, name: "Toji", kanji: "冬士", meaning: "Winter Warrior" },
                { no: 98, name: "Geto", kanji: "夏油", meaning: "Summer Oil" },
                { no: 100, name: "Enmu", kanji: "厭夢", meaning: "Dream / Nightmare" },
                { no: 101, name: "Akaza", kanji: "猗窩座", meaning: "Striped / Elegant" },
                { no: 102, name: "Douma", kanji: "童磨", meaning: "Child Grinder" },
                { no: 103, name: "Kokushibo", kanji: "黒死牟", meaning: "Black Death Vision" },
                { no: 104, name: "Muzan", kanji: "無惨", meaning: "Cruel / Pitiless" },
                { no: 105, name: "Shigaraki", kanji: "死柄木", meaning: "Death Handle Wood" },
                { no: 106, name: "Dabi", kanji: "荼毘", meaning: "Cremation" },
                { no: 107, name: "Toga", kanji: "渡我", meaning: "Passing Self" },
                { no: 108, name: "Stain", kanji: "ステイン", meaning: "Corruption" },
                { no: 109, name: "All For One", kanji: "オール・フォー・ワン", meaning: "Absolute Greed" },
                { no: 110, name: "Shishio", kanji: "志々雄", meaning: "Ambition of the Hero" },
                { no: 111, name: "Envy", kanji: "エンヴィー", meaning: "Jealousy" },
                { no: 112, name: "Wrath", kanji: "ラース", meaning: "Anger" },
                { no: 113, name: "Gluttony", kanji: "グラトニー", meaning: "Hunger" },
                { no: 114, name: "Lust", kanji: "ラスト", meaning: "Desire" },
                { no: 115, name: "Pride", kanji: "プライド", meaning: "Hubris" },
                { no: 116, name: "Sloth", kanji: "スロウス", meaning: "Laziness" },
                { no: 117, name: "Greed", kanji: "グリード", meaning: "Avarice" },
                { no: 118, name: "Kuraim", kanji: "暗", meaning: "Dark and gloomy" },
                { no: 119, name: "Oni", kanji: "鬼", meaning: "Ogre / Demon" },
                { no: 120, name: "Youkai", kanji: "妖怪", meaning: "Strange Ghost" },
              ]}
            />

            <section className="bg-muted/30 rounded-2xl p-8 border border-border/60 text-center">
              <div className="flex items-center gap-3 mb-6 justify-center">
                <div className="p-1.5 md:p-2 rounded-lg bg-secondary/50 text-primary flex-shrink-0">
                  <Sparkles className="h-5 w-5 md:h-6 md:w-6" />
                </div>
                <h2 className="text-xl md:text-3xl font-bold text-foreground m-0 leading-tight">Create Your Own Legend</h2>
              </div>
              <p className="mb-8">
                Want an authentic-sounding name without the research? Use our AI-powered generator to combine historical Japanese phonetics with modern anime flair instantly.
              </p>
              <div className="text-center flex justify-center">
               <NextLink href="/tools/japanese-name-generator" className="w-full sm:w-auto">
                  <Button size="lg" className="bg-primary hover:bg-primary/90 text-white px-6 md:px-10 py-3 md:py-6 text-base md:text-xl rounded-full shadow-elegant transition-transform active:scale-95 w-full sm:w-auto h-auto whitespace-normal font-bold">
                    Launch AI Name Generator
                  </Button>
                </NextLink>
              </div>
            </section>

            <section id="faq" className="text-left">
              <h2 className="text-3xl font-bold text-foreground mb-8">Frequently Asked Questions</h2>
              <div className="space-y-8">
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">What makes a good anime character name?</h3>
                  <p>A strong name combines phonetic appeal with cultural authenticity. For protagonists, aim for 2-3 syllables (like Naruto) for easy recall.</p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">Should I use real Japanese names or invent ones?</h3>
                  <p>Real names add authenticity, but "anime-style" names often use creative Kanji combinations that follow Japanese phonetics while remaining unique.</p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">How do I find a name that matches a personality?</h3>
                  <p>Research Kanji meanings! If your character is mysterious, use Kanji like Yami (Darkness). If they are cheerful, use Hikari (Light).</p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">What is the "surname-first" format?</h3>
                  <p>In Japan, the family name always comes first. In "Uchiha Sasuke," Uchiha is the clan/family name and Sasuke is the given name.</p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">How many syllables are best for a main character?</h3>
                  <p>Under 3 syllables (e.g., Yugi, Yuki, Sora) makes the name punchy, memorable, and easy to shout during action sequences.</p>
                </div>
              </div>
            </section>
          </div>
        </article>
      </main>
    </div>
  );
};

export default AnimeNameGuide;
