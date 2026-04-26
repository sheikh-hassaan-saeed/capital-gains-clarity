const commonNames: Record<string, { katakana: string; romaji: string }> = {
  "john": { katakana: "ジョン", romaji: "Jon" },
  "jane": { katakana: "ジェーン", romaji: "Jēn" },
  "mary": { katakana: "メアリー", romaji: "Mearī" },
  "michael": { katakana: "マイケル", romaji: "Maikeru" },
  "james": { katakana: "ジェームズ", romaji: "Jēmuzu" },
  "robert": { katakana: "ロバート", romaji: "Robāto" },
  "david": { katakana: "デイビッド", romaji: "Deibiddo" },
  "william": { katakana: "ウィリアム", romaji: "Uiriam" },
  "richard": { katakana: "リチャード", romaji: "Richādo" },
  "joseph": { katakana: "ジョセフ", romaji: "Josefu" },
  "thomas": { katakana: "トーマス", romaji: "Tōmasu" },
  "charles": { katakana: "チャールズ", romaji: "Chāruzu" },
  "christopher": { katakana: "クリストファー", romaji: "Kurisutofā" },
  "daniel": { katakana: "ダニエル", romaji: "Danieru" },
  "matthew": { katakana: "マシュー", romaji: "Mashū" },
  "anthony": { katakana: "アンソニー", romaji: "Ansonī" },
  "mark": { katakana: "マーク", romaji: "Māku" },
  "donald": { katakana: "ドナルド", romaji: "Donarudo" },
  "steven": { katakana: "スティーブン", romaji: "Sutībun" },
  "paul": { katakana: "ポール", romaji: "Pōru" },
  "andrew": { katakana: "アンドリュー", romaji: "Andoryū" },
  "joshua": { katakana: "ジョシュア", romaji: "Joshua" },
  "kevin": { katakana: "ケビン", romaji: "Kebin" },
  "brian": { katakana: "ブライアン", romaji: "Buraian" },
  "george": { katakana: "ジョージ", romaji: "Jōji" },
  "edward": { katakana: "エドワード", romaji: "Edowādo" },
  "ronald": { katakana: "ロナルド", romaji: "Ronarudo" },
  "timothy": { katakana: "ティモシー", romaji: "Timoshī" },
  "jason": { katakana: "ジェイソン", romaji: "Jeison" },
  "jeffrey": { katakana: "ジェフリー", romaji: "Jefurī" },
  "ryan": { katakana: "ライアン", romaji: "Raian" },
  "jacob": { katakana: "ジェイコブ", romaji: "Jeikobu" },
  "gary": { katakana: "ゲイリー", romaji: "Geirī" },
  "nicholas": { katakana: "ニコラス", romaji: "Nikorasu" },
  "eric": { katakana: "エリック", romaji: "Erikku" },
  "jonathan": { katakana: "ジョナサン", romaji: "Jonasan" },
  "stephen": { katakana: "スティーブン", romaji: "Sutībun" },
  "larry": { katakana: "ラリー", romaji: "Rarī" },
  "justin": { katakana: "ジャスティン", romaji: "Jasutin" },
  "scott": { katakana: "スコット", romaji: "Sukotto" },
  "brandon": { katakana: "ブランドン", romaji: "Burandon" },
  "frank": { katakana: "フランク", romaji: "Furanku" },
  "benjamin": { katakana: "ベンジャミン", romaji: "Benjamin" },
  "gregory": { katakana: "グレゴリー", romaji: "Guregorī" },
  "samuel": { katakana: "サミュエル", romaji: "Samyueru" },
  "raymond": { katakana: "レイモンド", romaji: "Reimondo" },
  "patrick": { katakana: "パトリック", romaji: "Patorikku" },
  "alexander": { katakana: "アレクサンダー", romaji: "Arekusandā" },
  "jack": { katakana: "ジャック", romaji: "Jakku" },
  "dennis": { katakana: "デニス", romaji: "Denisu" },
  "jerry": { katakana: "ジェリー", romaji: "Jerī" },
  "tyler": { katakana: "タイラー", romaji: "Tairā" },
  "aaron": { katakana: "アーロン", romaji: "Āron" },
  "henry": { katakana: "ヘンリー", romaji: "Henrī" },
  "douglas": { katakana: "ダグラス", romaji: "Dagurasu" },
  "peter": { katakana: "ピーター", romaji: "Pītā" },
  "jose": { katakana: "ホセ", romaji: "Hose" },
  "adam": { katakana: "アダム", romaji: "Adamu" },
  "zachary": { katakana: "ザカリー", romaji: "Zakarī" },
  "walter": { katakana: "ウォルター", romaji: "Uorutā" },
  "nathan": { katakana: "ネイサン", romaji: "Neisan" },
  "harold": { katakana: "ハロルド", romaji: "Harorudo" },
  "kyle": { katakana: "カイル", romaji: "Kairu" },
  "carl": { katakana: "カール", romaji: "Kāru" },
  "arthur": { katakana: "アーサー", romaji: "Āsā" },
  "gerald": { katakana: "ジェラルド", romaji: "Jerarudo" },
  "roger": { katakana: "ロジャー", romaji: "Rojā" },
  "keith": { katakana: "キース", romaji: "Kīsu" },
  "jeremy": { katakana: "ジェレミー", romaji: "Jeremī" },
  "terry": { katakana: "テリー", romaji: "Terī" },
  "lawrence": { katakana: "ローレンス", romaji: "Rōrensu" },
  "sean": { katakana: "ショーン", romaji: "Shōn" },
  "christian": { katakana: "クリスチャン", romaji: "Kurisuchan" },
  "albert": { katakana: "アルバート", romaji: "Arubāto" },
  "joe": { katakana: "ジョー", romaji: "Jō" },
  "ethan": { katakana: "イーサン", romaji: "Īsan" },
  "austin": { katakana: "オースティン", romaji: "Ōsutin" },
  "jesse": { katakana: "ジェシー", romaji: "Jeshī" },
  "willie": { katakana: "ウィリー", romaji: "Uirī" },
  "billy": { katakana: "ビリー", romaji: "Birī" },
  "bryan": { katakana: "ブライアン", romaji: "Buraian" },
  "bruce": { katakana: "ブルース", romaji: "Burūsu" },
  "jordan": { katakana: "ジョーダン", romaji: "Jōdan" },
  "eugene": { katakana: "ユージーン", romaji: "Yūjīn" },
  "louis": { katakana: "ルイス", romaji: "Ruisu" },
  "wayne": { katakana: "ウェイン", romaji: "Uein" },
  "alan": { katakana: "アラン", romaji: "Aran" },
  "harry": { katakana: "ハリー", romaji: "Harī" },
  "russell": { katakana: "ラッセル", romaji: "Rasseru" },
  "juan": { katakana: "フアン", romaji: "Fuan" },
  "randy": { katakana: "ランディ", romaji: "Randi" },
  "howard": { katakana: "ハワード", romaji: "Hawādo" },
  "vincent": { katakana: "ヴィンセント", romaji: "Vinsento" },
  "philip": { katakana: "フィリップ", romaji: "Firippu" },
  "bobby": { katakana: "ボビー", romaji: "Bobī" },
  "jeff": { katakana: "ジェフ", romaji: "Jefu" },
  "shawn": { katakana: "ショーン", romaji: "Shōn" },
  "linda": { katakana: "リンダ", romaji: "Rinda" },
  "barbara": { katakana: "バーバラ", romaji: "Bābara" },
  "elizabeth": { katakana: "エリザベス", romaji: "Erizabesu" },
  "jennifer": { katakana: "ジェニファー", romaji: "Jenifā" },
  "maria": { katakana: "マリア", romaji: "Maria" },
  "susan": { katakana: "スーザン", romaji: "Sūzan" },
  "margaret": { katakana: "マーガレット", romaji: "Māgaretto" },
  "dorothy": { katakana: "ドロシー", romaji: "Doroshī" },
  "lisa": { katakana: "リサ", romaji: "Risa" },
  "nancy": { katakana: "ナンシー", romaji: "Nanshī" },
  "karen": { katakana: "カレン", romaji: "Karen" },
  "betty": { katakana: "ベティ", romaji: "Beti" },
  "helen": { katakana: "ヘレン", romaji: "Heren" },
  "sandra": { katakana: "サンドラ", romaji: "Sandora" },
  "donna": { katakana: "ドナ", romaji: "Dona" },
  "carol": { katakana: "キャロル", romaji: "Kyaroru" },
  "ruth": { katakana: "ルース", romaji: "Rūsu" },
  "sharon": { katakana: "シャロン", romaji: "Sharon" },
  "michelle": { katakana: "ミシェル", romaji: "Misheru" },
  "laura": { katakana: "ローラ", romaji: "Rōra" },
  "sarah": { katakana: "サラ", romaji: "Sara" },
  "kimberly": { katakana: "キンバリー", romaji: "Kinbarī" },
  "deborah": { katakana: "デボラ", romaji: "Debora" },
  "jessica": { katakana: "ジェシカ", romaji: "Jeshika" },
  "shirley": { katakana: "シャーリー", romaji: "Shārī" },
  "cynthia": { katakana: "シンシア", romaji: "Shinshia" },
  "angela": { katakana: "アンジェラ", romaji: "Anjera" },
  "melissa": { katakana: "メリッサ", romaji: "Merissa" },
  "brenda": { katakana: "ブレンダ", romaji: "Burenda" },
  "amy": { katakana: "エイミー", romaji: "Eimī" },
  "anna": { katakana: "アンナ", romaji: "Anna" },
  "rebecca": { katakana: "レベッカ", romaji: "Rebekka" },
  "virginia": { katakana: "バージニア", romaji: "Bājinia" },
  "kathleen": { katakana: "キャスリーン", romaji: "Kyasurīn" },
  "pamela": { katakana: "パメラ", romaji: "Pamera" },
  "martha": { katakana: "マーサ", romaji: "Māsa" },
  "debra": { katakana: "デブラ", romaji: "Debura" },
  "amanda": { katakana: "アマンダ", romaji: "Amanda" },
  "stephanie": { katakana: "ステファニー", romaji: "Sutefanī" },
  "carolyn": { katakana: "キャロリン", romaji: "Kyarorin" },
  "christine": { katakana: "クリスティーン", romaji: "Kurisutīn" },
  "marie": { katakana: "マリー", romaji: "Marī" },
  "janet": { katakana: "ジャネット", romaji: "Janetto" },
  "catherine": { katakana: "キャサリン", romaji: "Kyasarin" },
  "frances": { katakana: "フランシス", romaji: "Furanshisu" },
  "ann": { katakana: "アン", romaji: "An" },
  "joyce": { katakana: "ジョイス", romaji: "Joisu" },
  "diane": { katakana: "ダイアン", romaji: "Daian" },
  "alice": { katakana: "アリス", romaji: "Arisu" },
  "julie": { katakana: "ジュリー", romaji: "Jurī" },
  "heather": { katakana: "ヘザー", romaji: "Hezā" },
  "teresa": { katakana: "テレサ", romaji: "Teresa" },
  "doris": { katakana: "ドリス", romaji: "Dorisu" },
  "gloria": { katakana: "グロリア", romaji: "Guroria" },
  "evelyn": { katakana: "エヴリン", romaji: "Evurin" },
  "jean": { katakana: "ジーン", romaji: "Jīn" },
  "cheryl": { katakana: "シェリル", romaji: "Sheriru" },
  "mildred": { katakana: "ミルドレッド", romaji: "Mirudoreddo" },
  "katherine": { katakana: "キャサリン", romaji: "Kyasarin" },
  "joan": { katakana: "ジョーン", romaji: "Jōn" },
  "ashley": { katakana: "アシュリー", romaji: "Ashurī" },
  "judith": { katakana: "ジュディス", romaji: "Judisu" },
  "rose": { katakana: "ローズ", romaji: "Rōzu" },
  "janice": { katakana: "ジャニス", romaji: "Janisu" },
  "kelly": { katakana: "ケリー", romaji: "Kerī" },
  "nicole": { katakana: "ニコール", romaji: "Nikōru" },
  "judy": { katakana: "ジュディ", romaji: "Judī" },
  "christina": { katakana: "クリスティーナ", romaji: "Kurisutīna" },
  "kathy": { katakana: "キャシー", romaji: "Kyashī" },
  "beverly": { katakana: "ビバリー", romaji: "Bibarī" },
  "denise": { katakana: "デニス", romaji: "Denisu" },
  "tammy": { katakana: "タミー", romaji: "Tamī" },
  "irene": { katakana: "アイリーン", romaji: "Airīn" },
  "lori": { katakana: "ロリ", romaji: "Rori" },
  "rachel": { katakana: "レイチェル", romaji: "Reicheru" },
  "marilyn": { katakana: "マリリン", romaji: "Maririn" },
  "andrea": { katakana: "アンドレア", romaji: "Andorea" },
  "kathryn": { katakana: "キャスリン", romaji: "Kyasurin" },
  "louise": { katakana: "ルイーズ", romaji: "Ruīzu" },
  "sara": { katakana: "サラ", romaji: "Sara" },
  "anne": { katakana: "アン", romaji: "An" },
  "jacqueline": { katakana: "ジャクリーン", romaji: "Jakurīn" },
  "julia": { katakana: "ジュリア", romaji: "Juria" },
};

const romajiToKatakanaMap: Record<string, string> = {
  'ka': 'カ', 'ki': 'キ', 'ku': 'ク', 'ke': 'ケ', 'ko': 'コ',
  'sa': 'サ', 'shi': 'シ', 'su': 'ス', 'se': 'セ', 'so': 'ソ',
  'ta': 'タ', 'chi': 'チ', 'tsu': 'ツ', 'te': 'テ', 'to': 'ト',
  'na': 'ナ', 'ni': 'ニ', 'nu': 'ヌ', 'ne': 'ネ', 'no': 'ノ',
  'ha': 'ハ', 'hi': 'ヒ', 'fu': 'フ', 'he': 'ヘ', 'ho': 'ホ',
  'ma': 'マ', 'mi': 'ミ', 'mu': 'ム', 'me': 'メ', 'mo': 'モ',
  'ya': 'ヤ', 'yu': 'ユ', 'yo': 'ヨ',
  'ra': 'ラ', 'ri': 'リ', 'ru': 'ル', 're': 'レ', 'ro': 'ロ',
  'wa': 'ワ', 'wo': 'ヲ', 'n': 'ン',
  'ga': 'ガ', 'gi': 'ギ', 'gu': 'グ', 'ge': 'ゲ', 'go': 'ゴ',
  'za': 'ザ', 'ji': 'ジ', 'zu': 'ズ', 'ze': 'ゼ', 'zo': 'ゾ',
  'da': 'ダ', 'di': 'ヂ', 'du': 'ヅ', 'de': 'デ', 'do': 'ド',
  'ba': 'バ', 'bi': 'ビ', 'bu': 'ブ', 'be': 'ベ', 'bo': 'ボ',
  'pa': 'パ', 'pi': 'ピ', 'pu': 'プ', 'pe': 'ペ', 'po': 'ポ',
  'kya': 'キャ', 'kyu': 'キュ', 'kyo': 'キョ',
  'sha': 'シャ', 'shu': 'シュ', 'sho': 'ショ',
  'cha': 'チャ', 'chu': 'チュ', 'cho': 'チョ',
  'nya': 'ニャ', 'nyu': 'ニュ', 'nyo': 'ニョ',
  'hya': 'ヒャ', 'hyu': 'ヒュ', 'hyo': 'ヒョ',
  'mya': 'ミャ', 'myu': 'ミュ', 'myo': 'ミョ',
  'rya': 'リャ', 'ryu': 'リュ', 'ryo': 'リョ',
  'gya': 'ギャ', 'gyu': 'ギュ', 'gyo': 'ギョ',
  'ja': 'ジャ', 'ju': 'ジュ', 'jo': 'ジョ',
  'bya': 'ビャ', 'byu': 'ビュ', 'byo': 'ビョ',
  'pya': 'ピャ', 'pyu': 'ピュ', 'pyo': 'ピョ',
  'a': 'ア', 'i': 'イ', 'u': 'ウ', 'e': 'エ', 'o': 'オ',
};

// Basic substitution rules to make English more Katakana-friendly
const substitutionRules = [
  { pattern: /ph/gi, replacement: 'f' },
  { pattern: /th/gi, replacement: 's' },
  { pattern: /l/gi, replacement: 'r' },
  { pattern: /v/gi, replacement: 'b' },
  { pattern: /c/gi, replacement: 'k' },
  { pattern: /qu/gi, replacement: 'kw' },
  { pattern: /x/gi, replacement: 'ks' },
];

export function translateNameToJapanese(name: string): { katakana: string; romaji: string } {
  const lowercaseName = name.toLowerCase().trim();

  // 1. Check dictionary first
  if (commonNames[lowercaseName]) {
    return commonNames[lowercaseName];
  }

  // 2. Fallback: Rule-based transliteration
  let processed = lowercaseName;
  
  // Apply substitution rules
  for (const rule of substitutionRules) {
    processed = processed.replace(rule.pattern, rule.replacement);
  }

  // Basic Romaji-to-Katakana logic (Simplified)
  let result = "";
  let i = 0;
  
  while (i < processed.length) {
    let found = false;
    
    // Try 3-char matches
    if (i + 2 < processed.length) {
      const trip = processed.substring(i, i + 3);
      if (romajiToKatakanaMap[trip]) {
        result += romajiToKatakanaMap[trip];
        i += 3;
        found = true;
      }
    }
    
    // Try 2-char matches
    if (!found && i + 1 < processed.length) {
      const duo = processed.substring(i, i + 2);
      if (romajiToKatakanaMap[duo]) {
        result += romajiToKatakanaMap[duo];
        i += 2;
        found = true;
      }
    }
    
    // Try 1-char matches
    if (!found) {
      const char = processed[i];
      if (romajiToKatakanaMap[char]) {
        result += romajiToKatakanaMap[char];
      } else {
        // Fallback for single consonants: add 'u' (Japanese default)
        // Except for 'n' which is handled in map, and vowels
        if (!['a', 'e', 'i', 'o', 'u'].includes(char) && char >= 'a' && char <= 'z') {
           // special case for 't' or 'd' -> 'to' or 'do'
           if (char === 't') result += 'ト';
           else if (char === 'd') result += 'ド';
           else result += (romajiToKatakanaMap[char + 'u'] || char);
        } else {
          result += char;
        }
      }
      i++;
    }
  }

  // Simple romaji reconstruction
  let romaji = result;
  
  // Define mappings for reconstruction, ordered from longest to shortest
  const katakanaToRomaji = [
    { k: 'キャ', r: 'kya' }, { k: 'キュ', r: 'kyu' }, { k: 'キョ', r: 'kyo' },
    { k: 'シャ', r: 'sha' }, { k: 'シュ', r: 'shu' }, { k: 'ショ', r: 'sho' },
    { k: 'チャ', r: 'cha' }, { k: 'チュ', r: 'chu' }, { k: 'チョ', r: 'cho' },
    { k: 'ニャ', r: 'nya' }, { k: 'ニュ', r: 'nyu' }, { k: 'ニョ', r: 'nyo' },
    { k: 'ヒャ', r: 'hya' }, { k: 'ヒュ', r: 'hyu' }, { k: 'ヒョ', r: 'hyo' },
    { k: 'ミャ', r: 'mya' }, { k: 'ミュ', r: 'myu' }, { k: 'ミョ', r: 'myo' },
    { k: 'リャ', r: 'rya' }, { k: 'リュ', r: 'ryu' }, { k: 'リョ', r: 'ryo' },
    { k: 'ギャ', r: 'gya' }, { k: 'ギュ', r: 'gyu' }, { k: 'ギョ', r: 'gyo' },
    { k: 'ジャ', r: 'ja' }, { k: 'ジュ', r: 'ju' }, { k: 'ジョ', r: 'jo' },
    { k: 'ビャ', r: 'bya' }, { k: 'ビュ', r: 'byu' }, { k: 'ビョ', r: 'byo' },
    { k: 'ピャ', r: 'pya' }, { k: 'ピュ', r: 'pyu' }, { k: 'ピョ', r: 'pyo' },
    { k: 'カ', r: 'ka' }, { k: 'キ', r: 'ki' }, { k: 'ク', r: 'ku' }, { k: 'ケ', r: 'ke' }, { k: 'コ', r: 'ko' },
    { k: 'サ', r: 'sa' }, { k: 'シ', r: 'shi' }, { k: 'ス', r: 'su' }, { k: 'セ', r: 'se' }, { k: 'ソ', r: 'so' },
    { k: 'タ', r: 'ta' }, { k: 'チ', r: 'chi' }, { k: 'ツ', r: 'tsu' }, { k: 'テ', r: 'te' }, { k: 'ト', r: 'to' },
    { k: 'ナ', r: 'na' }, { k: 'ニ', r: 'ni' }, { k: 'ヌ', r: 'nu' }, { k: 'ネ', r: 'ne' }, { k: 'ノ', r: 'no' },
    { k: 'ハ', r: 'ha' }, { k: 'ヒ', r: 'hi' }, { k: 'フ', r: 'fu' }, { k: 'ヘ', r: 'he' }, { k: 'ホ', r: 'ho' },
    { k: 'マ', r: 'ma' }, { k: 'ミ', r: 'mi' }, { k: 'ム', r: 'mu' }, { k: 'メ', r: 'me' }, { k: 'モ', r: 'mo' },
    { k: 'ヤ', r: 'ya' }, { k: 'ユ', r: 'yu' }, { k: 'ヨ', r: 'yo' },
    { k: 'ラ', r: 'ra' }, { k: 'リ', r: 'ri' }, { k: 'ル', r: 'ru' }, { k: 'レ', r: 're' }, { k: 'ロ', r: 'ro' },
    { k: 'ワ', r: 'wa' }, { k: 'ヲ', r: 'wo' }, { k: 'ン', r: 'n' },
    { k: 'ガ', r: 'ga' }, { k: 'ギ', r: 'gi' }, { k: 'グ', r: 'gu' }, { k: 'ゲ', r: 'ge' }, { k: 'ゴ', r: 'go' },
    { k: 'ザ', r: 'za' }, { k: 'ジ', r: 'ji' }, { k: 'ズ', r: 'zu' }, { k: 'ゼ', r: 'ze' }, { k: 'ゾ', r: 'zo' },
    { k: 'ダ', r: 'da' }, { k: 'ヂ', r: 'di' }, { k: 'ヅ', r: 'du' }, { k: 'デ', r: 'de' }, { k: 'ド', r: 'do' },
    { k: 'バ', r: 'ba' }, { k: 'ビ', r: 'bi' }, { k: 'ブ', r: 'bu' }, { k: 'ベ', r: 'be' }, { k: 'ボ', r: 'bo' },
    { k: 'パ', r: 'pa' }, { k: 'ピ', r: 'pi' }, { k: 'プ', r: 'pu' }, { k: 'ペ', r: 'pe' }, { k: 'ポ', r: 'po' },
    { k: 'ア', r: 'a' }, { k: 'イ', r: 'i' }, { k: 'ウ', r: 'u' }, { k: 'エ', r: 'e' }, { k: 'オ', r: 'o' }
  ];

  for (const mapping of katakanaToRomaji) {
    romaji = romaji.replace(new RegExp(mapping.k, 'g'), mapping.r);
  }

  return { katakana: result, romaji: romaji.charAt(0).toUpperCase() + romaji.slice(1) };
}
