export type Gender = "male" | "female" | "neutral";

export interface SurnameEntry {
  romaji: string;
  kanji: string;
  hiragana: string;
  meaning: string;
}

export interface GivenNameEntry {
  romaji: string;
  kanji: string;
  hiragana: string;
  meaning: string;
  gender: Gender;
  category: string;
}

export interface JapaneseName {
  surname: string;
  surnameKanji: string;
  surnameHiragana: string;
  givenName: string;
  givenNameKanji: string;
  givenNameHiragana: string;
  meaning: string;
  category: string;
  gender: string;
}

export const surnames: SurnameEntry[] = [
  { romaji: "Sato", kanji: "佐藤", hiragana: "さとう", meaning: "Helpful wisteria" },
  { romaji: "Suzuki", kanji: "鈴木", hiragana: "すずき", meaning: "Bell tree" },
  { romaji: "Takahashi", kanji: "高橋", hiragana: "たかはし", meaning: "High bridge" },
  { romaji: "Tanaka", kanji: "田中", hiragana: "たなか", meaning: "Middle of the rice field" },
  { romaji: "Yamamoto", kanji: "山本", hiragana: "やまもと", meaning: "Base of the mountain" },
  { romaji: "Miyamoto", kanji: "宮本", hiragana: "みやもと", meaning: "Base of the shrine" },
  { romaji: "Nakano", kanji: "中野", hiragana: "なかの", meaning: "Central field" },
  { romaji: "Aoyama", kanji: "青山", hiragana: "あおやま", meaning: "Blue-green mountain" },
  { romaji: "Shimizu", kanji: "清水", hiragana: "しみず", meaning: "Pure water" },
];

export const givenNames: GivenNameEntry[] = [
  // 1. Modern & Trendy
  { romaji: "Sui", kanji: "翠", hiragana: "すい", meaning: "Kingfisher / Jade", gender: "female", category: "Modern & Trendy" },
  { romaji: "Minato", kanji: "湊", hiragana: "みなと", meaning: "Harbor", gender: "male", category: "Modern & Trendy" },
  { romaji: "Himari", kanji: "陽葵", hiragana: "ひまり", meaning: "Sun + Hollyhock", gender: "female", category: "Modern & Trendy" },
  { romaji: "Haruto", kanji: "陽翔", hiragana: "はると", meaning: "Sunlight + Soaring", gender: "male", category: "Modern & Trendy" },
  { romaji: "Mashiro", kanji: "茉白", hiragana: "ましろ", meaning: "Jasmine + White", gender: "female", category: "Modern & Trendy" },
  { romaji: "Ren", kanji: "蓮", hiragana: "れん", meaning: "Lotus", gender: "male", category: "Modern & Trendy" },
  { romaji: "Tsumugi", kanji: "紬", hiragana: "つむぎ", meaning: "Silk fabric", gender: "female", category: "Modern & Trendy" },
  { romaji: "Ao", kanji: "碧", hiragana: "あお", meaning: "Deep blue / Green", gender: "male", category: "Modern & Trendy" },
  { romaji: "Rin", kanji: "凛", hiragana: "りん", meaning: "Dignified / Severe", gender: "female", category: "Modern & Trendy" },
  { romaji: "Ran", kanji: "藍", hiragana: "らん", meaning: "Indigo", gender: "male", category: "Modern & Trendy" },

  // 2. Anime & Cool
  { romaji: "Kaito", kanji: "海翔", hiragana: "かいと", meaning: "Ocean + Soaring", gender: "male", category: "Anime & Cool" },
  { romaji: "Akira", kanji: "明", hiragana: "あきら", meaning: "Bright / Clear / Intelligent", gender: "neutral", category: "Anime & Cool" },
  { romaji: "Raiden", kanji: "雷電", hiragana: "らいでん", meaning: "Thunder and Lightning", gender: "male", category: "Anime & Cool" },
  { romaji: "Hikari", kanji: "光", hiragana: "ひかり", meaning: "Light / Radiance", gender: "female", category: "Anime & Cool" },
  { romaji: "Tsukasa", kanji: "司", hiragana: "つかさ", meaning: "Chief / Manager", gender: "neutral", category: "Anime & Cool" },
  { romaji: "Yuki", kanji: "雪", hiragana: "ゆき", meaning: "Snow", gender: "female", category: "Anime & Cool" },
  { romaji: "Sora", kanji: "空", hiragana: "そら", meaning: "Sky", gender: "neutral", category: "Anime & Cool" },
  { romaji: "Kenzo", kanji: "賢三", hiragana: "けんぞう", meaning: "Wise + Three", gender: "male", category: "Anime & Cool" },
  { romaji: "Mio", kanji: "美桜", hiragana: "みお", meaning: "Beautiful + Cherry Blossom", gender: "female", category: "Anime & Cool" },
  { romaji: "Hayate", kanji: "颯", hiragana: "はやて", meaning: "Sudden sound of wind", gender: "male", category: "Anime & Cool" },

  // 3. Historical & Samurai
  { romaji: "Masamune", kanji: "正宗", hiragana: "まさむね", meaning: "True source", gender: "male", category: "Historical" },
  { romaji: "Tomoe", kanji: "巴", hiragana: "ともえ", meaning: "Swift warrior", gender: "female", category: "Historical" },
  { romaji: "Kenshin", kanji: "謙信", hiragana: "けんしん", meaning: "Humble + Truth", gender: "male", category: "Historical" },
  { romaji: "Masako", kanji: "雅子", hiragana: "まさこ", meaning: "Elegant + Truth", gender: "female", category: "Historical" },
  { romaji: "Ryuunosuke", kanji: "龍之介", hiragana: "りゅうのすけ", meaning: "Dragon's child/helper", gender: "male", category: "Historical" },
  { romaji: "Nobunaga", kanji: "信長", hiragana: "のぶなが", meaning: "Long-lasting faith", gender: "male", category: "Historical" },
  { romaji: "Keiko", kanji: "恵子", hiragana: "けいこ", meaning: "Blessed child", gender: "female", category: "Historical" },
  { romaji: "Tadashi", kanji: "忠", hiragana: "ただし", meaning: "Loyal / Faithful", gender: "male", category: "Historical" },

  // 4. Nature-Based
  { romaji: "Sakura", kanji: "桜", hiragana: "さくら", meaning: "Cherry Blossom", gender: "female", category: "Nature" },
  { romaji: "Daichi", kanji: "大地", hiragana: "だいち", meaning: "Great Earth", gender: "male", category: "Nature" },
  { romaji: "Ayaka", kanji: "彩花", hiragana: "あやか", meaning: "Colorful Flower", gender: "female", category: "Nature" },
  { romaji: "Arashi", kanji: "嵐", hiragana: "あらし", meaning: "Storm", gender: "male", category: "Nature" },
  { romaji: "Kaede", kanji: "楓", hiragana: "かえで", meaning: "Maple Tree", gender: "female", category: "Nature" },
  { romaji: "Taiga", kanji: "大河", hiragana: "たいが", meaning: "Great River", gender: "male", category: "Nature" },
  { romaji: "Izumi", kanji: "泉", hiragana: "いずみ", meaning: "Fountain / Spring", gender: "female", category: "Nature" },
  { romaji: "Fuyuki", kanji: "ふゆき", hiragana: "ふゆき", meaning: "Winter Tree", gender: "male", category: "Nature" },
  { romaji: "Natsumi", kanji: "夏美", hiragana: "なつみ", meaning: "Summer Beauty", gender: "female", category: "Nature" },
  { romaji: "Kazuki", kanji: "和樹", hiragana: "かずき", meaning: "Peaceful Tree", gender: "male", category: "Nature" },

  // 5. Traditional
  { romaji: "Ichiro", kanji: "一郎", hiragana: "いちろう", meaning: "First-born son", gender: "male", category: "Traditional" },
  { romaji: "Hanako", kanji: "花子", hiragana: "はなこ", meaning: "Flower child", gender: "female", category: "Traditional" },
  { romaji: "Hiroshi", kanji: "弘", hiragana: "ひろし", meaning: "Generous / Vast", gender: "male", category: "Traditional" },
  { romaji: "Nanami", kanji: "七海", hiragana: "ななみ", meaning: "Seven Seas", gender: "female", category: "Traditional" },
  { romaji: "Jiro", kanji: "次郎", hiragana: "じろう", meaning: "Second-born son", gender: "male", category: "Traditional" },
];

export const themeLabels: Record<string, string> = {
  "Modern & Trendy": "Modern & Trendy",
  "Anime & Cool": "Anime & Cool",
  "Historical": "Historical & Samurai",
  "Nature": "Nature-Based",
  "Traditional": "Traditional & Surnames",
};

export function generateJapaneseName(gender: Gender | "any", category: string | "any"): JapaneseName {
  // Pull surname randomly from pool
  const surname = surnames[Math.floor(Math.random() * surnames.length)];

  // Filter given names
  const filtered = givenNames.filter((n) => {
    const genderMatch = gender === "any" || n.gender === gender || n.gender === "neutral";
    const categoryMatch = category === "any" || n.category === category;
    return genderMatch && categoryMatch;
  });

  const pool = filtered.length > 0 ? filtered : givenNames;
  const given = pool[Math.floor(Math.random() * pool.length)];

  return {
    surname: surname.romaji,
    surnameKanji: surname.kanji,
    surnameHiragana: surname.hiragana,
    givenName: given.romaji,
    givenNameKanji: given.kanji,
    givenNameHiragana: given.hiragana,
    meaning: `${surname.meaning} + ${given.meaning}`,
    category: given.category,
    gender: given.gender,
  };
}
