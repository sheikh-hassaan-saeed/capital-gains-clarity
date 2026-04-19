import React from 'react';

export interface JapaneseBlogPost {
  title: string;
  slug: string;
  excerpt: string;
  date: string;
  content: string;
}

export const JAPANESE_BLOG_CONTENT: Record<string, JapaneseBlogPost> = {
  "naming-conventions": {
    title: "Japanese Naming Conventions: Order, Kanji, and Etiquette",
    slug: "naming-conventions",
    excerpt: "Master Japanese naming conventions. Learn about the Surname-First rule, Kanji script usage, and how to use honorifics correctly.",
    date: "2026-04-05",
    content: `
      <p>Japanese naming customs are deeply rooted in history and social hierarchy. In this guide, we break down the technical side of Japanese names so you can navigate social situations or character creation like a pro.</p>
      
      <h3>1. The Golden Rule: Family Name First</h3>
      <p>In Japan, the collective comes before the individual. This is reflected in the name order: <strong>[Family Name] + [Given Name]</strong>.</p>
      <div class="bg-muted/30 p-6 rounded-2xl border border-border/40 my-6">
        <p class="font-medium text-foreground m-0">Example: In the name <span class="text-primary italic font-semibold">Tanaka Yuki</span>, Tanaka is the family name (surname) and Yuki is the given name.</p>
      </div>
      <p>Since 2020, the Japanese government has officially recommended that Japanese names be written in the traditional order even in English documents. To avoid confusion, many now write the surname in ALL CAPS (e.g., TANAKA Yuki).</p>

      <h3>2. The Three Scripts: Kanji, Hiragana, and Katakana</h3>
      <p>A Japanese name isn't just a sound; it’s a visual choice. Names are usually written using one of three systems:</p>
      <ul>
        <li><strong>Kanji:</strong> Most common; each character has a specific meaning. (e.g., 明 - Akira - 'Bright')</li>
        <li><strong>Hiragana:</strong> Used for a 'softer,' more feminine or approachable feel. (e.g., さくら - Sakura)</li>
        <li><strong>Katakana:</strong> Used for foreign names or 'modern/cool' nicknames. (e.g., マイケル - Michael)</li>
      </ul>

      <h3>3. The Power of Honorifics (-san, -kun, -chan)</h3>
      <p>In Japan, calling someone just by their name is often considered rude or "weirdly intimate." You must add a suffix (honorific) to show respect:</p>
      <ul>
        <li><strong>-san (さん):</strong> The 'Safe' option. Gender-neutral. Use this for 90% of people you meet.</li>
        <li><strong>-sama (様):</strong> Ultra-polite. Used for customers, deities, or people of rank.</li>
        <li><strong>-kun (くん):</strong> Traditionally used for younger males or peers.</li>
        <li><strong>-chan (ちゃん):</strong> Diminutive and cute. Used for children or close friends.</li>
        <li><strong>-sensei (先生):</strong> Reserved for masters of their craft—teachers, doctors, artists.</li>
      </ul>

      <h3>4. Choosing a Name as a Foreigner</h3>
      <p>If you are looking for a Japanese "alias" or writing a non-Japanese character, you have two main paths:</p>
      <ol>
        <li><strong>Transliteration (Katakana):</strong> Converting your name based on sound (e.g., "David" becomes Deibiddo). This is the standard route.</li>
        <li><strong>Ateji (Kanji by Sound):</strong> Choosing Kanji that sound like your name but have cool meanings (e.g., "Maria" becomes True-Village-Asia).</li>
      </ol>
      <hr />
      <h3>Frequently Asked Questions</h3>
      <p><strong>Can I name my child "Miku"?</strong><br />Yes! Miku is a popular modern name often associated with music and the future.</p>
      <p><strong>Is Mizuki a first or last name?</strong><br />It can be both! While it is most commonly a given name, it can occasionally appear as a surname depending on the Kanji used.</p>
      <p><strong>Do Japanese people have middle names?</strong><br />Traditionally, no. The concept of a middle name does not exist in Japanese culture.</p>
    `
  },
  "samurai-clan-guide": {
    title: "Samurai Clan Names: The Legendary Families of Feudal Japan",
    slug: "samurai-clan-guide",
    excerpt: "A complete guide to famous samurai clan names, their history, and family crests. Explore the legends of the Minamoto, Oda, and Takeda clans.",
    date: "2026-04-10",
    content: `
      <p>In feudal Japan, a name was more than just an identity—it was a declaration of power, loyalty, and lineage. Samurai clans, or Buke (武家), were military families that shaped the history of the nation for nearly seven centuries.</p>
      
      <h3>1. The Four Great Clans (Gempeitōkitsu)</h3>
      <p>During the Heian period, four massive aristocratic clans dominated Japanese politics. Almost all later samurai families claimed descent from one of these "Big Four":</p>
      <ul>
        <li><strong>Minamoto Clan (源):</strong> Also known as the Genji. They established the first Shogunate in Kamakura. They are the ultimate symbols of samurai victory.</li>
        <li><strong>Taira Clan (平):</strong> The Heike. Arch-rivals of the Minamoto. Though they were defeated, their legacy remains legendary.</li>
        <li><strong>Fujiwara Clan (藤原):</strong> While primarily court nobles, they controlled the emperors through marriage and politics.</li>
        <li><strong>Tachibana Clan (橘):</strong> A noble family meaning 'Citrus,' often holding high positions in the court.</li>
      </ul>

      <h3>2. Iconic Clans of the Sengoku Period</h3>
      <p>These families rose to power during the "Age of Warring States," where tactical genius meant survival.</p>
      <ul>
        <li><strong>Oda (Owari):</strong> Oda Nobunaga; The Great Unifier; first to use firearms effectively.</li>
        <li><strong>Takeda (Kai):</strong> Takeda Shingen; Famous for the 'Cavalry Charge' and mountain warfare.</li>
        <li><strong>Uesugi (Echigo):</strong> Uesugi Kenshin; Known as the 'God of War' for tactical brilliance.</li>
        <li><strong>Date (Mutsu):</strong> Date Masamune; The 'One-Eyed Dragon'; known for his iconic crescent moon helmet.</li>
        <li><strong>Tokugawa (Mikawa):</strong> Tokugawa Ieyasu; Founded the Edo Shogunate, bringing 250 years of peace.</li>
      </ul>

      <h3>3. Specialized & Niche Clan Lineages</h3>
      <p>Beyond the major houses, specific clans dominated specialized areas:</p>
      <ul>
        <li><strong>Naval Clans:</strong> The Mori and Murakami clans were the masters of the Japanese seas.</li>
        <li><strong>Warrior Monks:</strong> The Ikko-ikki were a powerful religious force that challenged the greatest samurai lords.</li>
        <li><strong>The 47 Ronin (Asano Clan):</strong> The most famous story of samurai loyalty stems from the downfall of the Asano family.</li>
      </ul>

      <hr />
      <h3>Frequently Asked Questions</h3>
      <p><strong>Strongest samurai clan?</strong><br />Historically, the Minamoto are often considered the strongest for establishing the first military government.</p>
      <p><strong>Do samurai clans still exist?</strong><br />While the class was abolished in 1868, many families still carry these prestigious surnames and maintain records.</p>
      <p><strong>What is a "Mon"?</strong><br />A Mon (or Kamon) is a Japanese family crest used to identify warriors on the battlefield.</p>
    `
  },
  "girl-names-meanings": {
    title: "100+ Best Japanese Girl Names with Meanings & Kanji (2026 Guide)",
    slug: "girl-names-meanings",
    excerpt: "Explore 100+ beautiful Japanese girl names with Kanji and meanings. From modern trends like Himari to rare nature names and dark-themed aesthetics.",
    date: "2026-04-15",
    content: `
      <p>Choosing a Japanese name is about more than just a beautiful sound; it's about the Kanji (漢字). Each character carries a unique story, a wish from the parents, or a connection to the natural world.</p>
      
      <h3>1. Top 20 Modern & Popular Names (2025-2026 Trends)</h3>
      <p>Recent data indicates these names focus on brightness and social connection:</p>
      <ul>
        <li><strong>Sui (翠):</strong> Green / Jade (The most popular name of 2026)</li>
        <li><strong>Himari (陽葵):</strong> Sunshine + Hollyhock</li>
        <li><strong>Rin (凛):</strong> Dignified and cold / Majestic</li>
        <li><strong>Mei (芽依):</strong> Sprouting bud + Reliance</li>
        <li><strong>Hina (陽菜):</strong> Good vegetables / Sunny greens</li>
        <li><strong>Tsumugi (紬):</strong> Silk fabric</li>
        <li><strong>Yua (結愛):</strong> Tie, bind, and love</li>
        <li><strong>Mio (美桜):</strong> Beautiful cherry blossom</li>
      </ul>

      <h3>2. Nature-Inspired & Aesthetic Names</h3>
      <p>These reflect the value of Kacho Fugetsu (the beauty of nature):</p>
      <ul>
        <li><strong>Sakura (桜):</strong> Cherry Blossom</li>
        <li><strong>Hana (花):</strong> Flower</li>
        <li><strong>Aoi (葵):</strong> Hollyhock</li>
        <li><strong>Izumi (泉):</strong> Spring / Fountain</li>
        <li><strong>Kaede (楓):</strong> Maple tree</li>
        <li><strong>Nanami (七海):</strong> Seven seas</li>
        <li><strong>Sora (空):</strong> Sky</li>
      </ul>

      <h3>3. Dark & Mysterious Meanings</h3>
      <p>Ideal for those looking for a sophisticated, darker aesthetic:</p>
      <ul>
        <li><strong>Ahmya (暗夜):</strong> Black rain / Dark night</li>
        <li><strong>Yami (闇):</strong> Complete darkness</li>
        <li><strong>Kageko (影子):</strong> Child of shadow</li>
        <li><strong>Higure (日暮れ):</strong> Sunset / Dusk</li>
        <li><strong>Oboro (朧):</strong> Hazy / Misty moon</li>
        <li><strong>Kuroha (黒羽):</strong> Black feather</li>
      </ul>

      <h3>4. Character & Anime-Ready Names</h3>
      <ul>
        <li><strong>Mikasa (三笠):</strong> Three bamboo hats</li>
        <li><strong>Asuna (明日菜):</strong> Tomorrow's apple</li>
        <li><strong>Hinata (日向):</strong> Sunny place</li>
        <li><strong>Nobara (野薔薇):</strong> Wild rose</li>
        <li><strong>Saki (咲):</strong> Hope / To bloom</li>
      </ul>

      <hr />
      <h3>Frequently Asked Questions</h3>
      <p><strong>Rare female Japanese name?</strong><br />Names like Yaeko (Multilayered child) or Shinju (Pearl) are elegant but rare today.</p>
      <p><strong>What is a "Kira-Kira" name?</strong><br />"Kira-Kira" (sparkly) names are modern names that use non-traditional Kanji readings, like Kokorohime (Princess at heart).</p>
      <p><strong>Why end in -ko, -mi, or -ka?</strong><br />These are traditional suffixes: -ko means "child", -mi means "beauty", and -ka means "flower/fragrance".</p>
    `
  },
  "anime-name-guide": {
    title: "120+ Cool Anime Name Ideas: The Ultimate 2026 Character Database",
    slug: "anime-name-guide",
    excerpt: "Discover cool anime name ideas for boys, girls, and OCs. Learn the naming schemes of Dragon Ball, Naruto, and One Piece.",
    date: "2026-04-01",
    content: `
      <p>In the anime world, names are the soul of the character. Manga artists use names to hint at a character's destiny. Whether it's Goku (Aware of Emptiness) or Tanjiro (High-valued second son), a name carries weight.</p>
      
      <h3>1. Top 40 Male Anime Names (Power & Leadership)</h3>
      <ul>
        <li><strong>Haruto (陽翔):</strong> Sunlight + Soaring (Modern Hero vibe)</li>
        <li><strong>Raiden (雷電):</strong> Thunder and Lightning</li>
        <li><strong>Satoru (悟):</strong> Enlightenment (Inspired by Gojo Satoru)</li>
        <li><strong>Kenshin (謙信):</strong> Humble Truth (Warrior spirit)</li>
        <li><strong>Izuku (出久):</strong> From a long time ago (Deku)</li>
        <li><strong>Kaito (海翔):</strong> Ocean + Soaring</li>
        <li><strong>Goku (悟空):</strong> Aware of Emptiness</li>
      </ul>

      <h3>2. Top 40 Female Anime Names (Grace & Resilience)</h3>
      <ul>
        <li><strong>Yuki (雪):</strong> Snow (Serene and pure)</li>
        <li><strong>Hikari (光):</strong> Light / Hope</li>
        <li><strong>Sakura (桜):</strong> Cherry Blossom</li>
        <li><strong>Nobara (野薔薇):</strong> Wild Rose</li>
        <li><strong>Miku (未来):</strong> Beautiful Future</li>
        <li><strong>Nezuko (禰豆子):</strong> Red bean child</li>
      </ul>

      <h3>3. Niche, Dark & Villain Names (The 'Edge' Factor)</h3>
      <ul>
        <li><strong>Sukuna (宿儺):</strong> Expelling a ghost / Curse</li>
        <li><strong>Akuma (悪魔):</strong> Demon / Devil</li>
        <li><strong>Naraku (奈落):</strong> Hell / Abyss</li>
        <li><strong>Yami (闇):</strong> Darkness</li>
        <li><strong>Muzan (無惨):</strong> Cruel / Pitiless</li>
      </ul>

      <hr />
      <h3>Frequently Asked Questions</h3>
      <p><strong>What makes a good anime character name?</strong><br />A strong name combines phonetic appeal with cultural authenticity. Aim for 2-3 syllables for easy recall.</p>
      <p><strong>Real names vs Invented?</strong><br />Real names add authenticity, but "anime-style" names can use creative Kanji combinations.</p>
      <p><strong>Surname-first format?</strong><br />In Japan, the family name always comes first (e.g., Uchiha Sasuke).</p>
    `
  }
};
