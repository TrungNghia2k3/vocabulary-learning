// Complete Standard Mandarin Chinese (Putonghua) Hanyu Pinyin Dataset
// 21 Initials (Thanh mẫu) + Zero-Initial, 36 Finals (Vận mẫu), ~405 Valid Syllables,
// Vietnamese Pronunciation Guides, 4 Tones + Sandhi Rules, and Confusable Minimal Pairs.

export type PinyinTone = 1 | 2 | 3 | 4;
export type InitialGroupId =
  | 'all'
  | 'zero'
  | 'labial'
  | 'alveolar'
  | 'velar'
  | 'palatal'
  | 'retroflex'
  | 'sibilant';

export type FinalGroupId = 'a' | 'i' | 'u' | 'ü';

export interface PinyinInitial {
  id: string; // '' for zero-initial, 'b', 'p', ...
  label: string; // '∅' for zero-initial
  ipa: string;
  group: Exclude<InitialGroupId, 'all'>;
  sampleSyllable: string; // Standard Mandarin reading of this initial (bo, po, ..., zi, ci, si)
  viHint: string;
  mouthTip: string;
  aspirated?: boolean;
}

export interface PinyinFinal {
  id: string;
  label: string;
  ipa: string;
  group: FinalGroupId;
  standaloneSyllable: string;
  viHint: string;
  spellingRule?: string;
}

export interface ToneInfo {
  tone: PinyinTone | 0;
  nameZh: string;
  nameVi: string;
  mark: string;
  pitch: string; // e.g. '55', '35', '214', '51'
  viCompare: string;
  tip: string;
  samplePinyin: string;
  sampleSyllable: string;
  sampleHanzi: string;
  sampleMeaning: string;
  colorClass: string;
  badgeClass: string;
}

export interface SyllableExample {
  hanzi: string;
  meaningVi: string;
}

export interface ConfusablePair {
  id: string;
  title: string;
  category: string;
  tipVi: string;
  items: Array<{
    syllable: string;
    tone: PinyinTone;
    hanzi: string;
    meaningVi: string;
    note: string;
  }>;
}

export interface ToneSandhiRule {
  id: string;
  title: string;
  summaryVi: string;
  examples: Array<{
    hanzi: string;
    writtenPinyin: string;
    spokenPinyin: string;
    meaningVi: string;
  }>;
}

export const INITIAL_GROUPS: Array<{
  id: InitialGroupId;
  label: string;
  shortLabel: string;
  descVi: string;
}> = [
  { id: 'all', label: 'Tất cả (21 thanh mẫu)', shortLabel: 'Tất cả', descVi: 'Toàn bộ bảng Pinyin chuẩn' },
  { id: 'zero', label: 'Không thanh mẫu (∅)', shortLabel: '∅ (y, w)', descVi: 'Âm tiết tự đứng độc lập' },
  { id: 'labial', label: 'Âm môi (b p m f)', shortLabel: 'b p m f', descVi: 'Khép/chạm môi — chú ý p bật hơi mạnh' },
  { id: 'alveolar', label: 'Đầu lưỡi giữa (d t n l)', shortLabel: 'd t n l', descVi: 'Đầu lưỡi chạm lợi trên — t bật hơi mạnh' },
  { id: 'velar', label: 'Cuống lưỡi (g k h)', shortLabel: 'g k h', descVi: 'Gốc lưỡi nâng lên — k bật hơi, h khà nhẹ' },
  { id: 'palatal', label: 'Mặt lưỡi (j q x)', shortLabel: 'j q x', descVi: 'Mặt lưỡi áp vòm miệng, chỉ đi với i và ü' },
  { id: 'retroflex', label: 'Uốn lưỡi (zh ch sh r)', shortLabel: 'zh ch sh r', descVi: 'Cong đầu lưỡi lên vòm cứng' },
  { id: 'sibilant', label: 'Thẳng lưỡi (z c s)', shortLabel: 'z c s', descVi: 'Đầu lưỡi đặt sát mặt sau răng trên' },
];

export const PINYIN_INITIALS: PinyinInitial[] = [
  {
    id: '',
    label: '∅',
    ipa: '∅',
    group: 'zero',
    sampleSyllable: 'a',
    viHint: 'Không có phụ âm đầu (hoặc viết mở đầu bằng y / w)',
    mouthTip: 'Đọc thẳng vào vận mẫu; i→y, u→w, ü→yu khi đứng đầu âm tiết.',
  },
  // Labials
  {
    id: 'b',
    label: 'b',
    ipa: '[p]',
    group: 'labial',
    sampleSyllable: 'bo',
    viHint: 'Giống "p" không bật hơi (nhẹ hơn "b" tiếng Việt)',
    mouthTip: 'Mím hai môi rồi mở nhẹ, KHÔNG bật luồng gió mạnh (đặt tay trước miệng không thấy gió).',
    aspirated: false,
  },
  {
    id: 'p',
    label: 'p',
    ipa: '[pʰ]',
    group: 'labial',
    sampleSyllable: 'po',
    viHint: 'Bật hơi mạnh như "ph" nhưng hai môi chạm nhau',
    mouthTip: 'Mím chặt hai môi rồi bật luồng hơi thật mạnh ra ngoài (tờ giấy trước miệng phải bay).',
    aspirated: true,
  },
  {
    id: 'm',
    label: 'm',
    ipa: '[m]',
    group: 'labial',
    sampleSyllable: 'mo',
    viHint: 'Giống hệt chữ "m" tiếng Việt',
    mouthTip: 'Khép nhẹ hai môi, đẩy âm rung qua mũi.',
  },
  {
    id: 'f',
    label: 'f',
    ipa: '[f]',
    group: 'labial',
    sampleSyllable: 'fo',
    viHint: 'Giống chữ "ph" tiếng Việt',
    mouthTip: 'Răng trên chạm nhẹ môi dưới, thổi hơi ra êm.',
  },
  // Alveolars
  {
    id: 'd',
    label: 'd',
    ipa: '[t]',
    group: 'alveolar',
    sampleSyllable: 'de',
    viHint: 'Giống chữ "t" tiếng Việt (không bật hơi)',
    mouthTip: 'Đầu lưỡi chạm chân răng trên rồi buông nhẹ, KHÔNG đọc như "đ" tiếng Việt.',
    aspirated: false,
  },
  {
    id: 't',
    label: 't',
    ipa: '[tʰ]',
    group: 'alveolar',
    sampleSyllable: 'te',
    viHint: 'Giống chữ "th" tiếng Việt nhưng bật hơi sắc và mạnh',
    mouthTip: 'Đầu lưỡi chạm lợi trên rồi bật mạnh luồng hơi ra ngoài.',
    aspirated: true,
  },
  {
    id: 'n',
    label: 'n',
    ipa: '[n]',
    group: 'alveolar',
    sampleSyllable: 'ne',
    viHint: 'Giống chữ "n" tiếng Việt',
    mouthTip: 'Đầu lưỡi áp lợi trên, âm thoát qua mũi.',
  },
  {
    id: 'l',
    label: 'l',
    ipa: '[l]',
    group: 'alveolar',
    sampleSyllable: 'le',
    viHint: 'Giống chữ "l" tiếng Việt',
    mouthTip: 'Đầu lưỡi chạm lợi trên, hơi thoát ra hai bên lưỡi.',
  },
  // Velars
  {
    id: 'g',
    label: 'g',
    ipa: '[k]',
    group: 'velar',
    sampleSyllable: 'ge',
    viHint: 'Giống chữ "c / k" tiếng Việt (không bật hơi)',
    mouthTip: 'Cuống lưỡi chạm vòm mềm rồi mở nhẹ, KHÔNG rung cổ họng như "g" tiếng Việt.',
    aspirated: false,
  },
  {
    id: 'k',
    label: 'k',
    ipa: '[kʰ]',
    group: 'velar',
    sampleSyllable: 'ke',
    viHint: 'Giống "kh" nhẹ nhưng bật hơi mạnh từ cuống lưỡi',
    mouthTip: 'Giống vị trí âm g nhưng bật mạnh luồng hơi từ cổ họng ra.',
    aspirated: true,
  },
  {
    id: 'h',
    label: 'h',
    ipa: '[x]',
    group: 'velar',
    sampleSyllable: 'he',
    viHint: 'Giữa "h" và "kh" tiếng Việt (hơi ma sát nhẹ ở cổ họng)',
    mouthTip: 'Nâng nhẹ cuống lưỡi cho luồng hơi cọ nhẹ khi đi qua, đậm hơn "h" tiếng Việt một chút.',
  },
  // Palatals
  {
    id: 'j',
    label: 'j',
    ipa: '[tɕ]',
    group: 'palatal',
    sampleSyllable: 'ji',
    viHint: 'Giống "ch" nhẹ miệng cười, không bật hơi',
    mouthTip: 'Kéo nhẹ khóe miệng sang hai bên, mặt lưỡi áp vòm cứng. Chỉ đi với i và ü (viết là ju).',
    aspirated: false,
  },
  {
    id: 'q',
    label: 'q',
    ipa: '[tɕʰ]',
    group: 'palatal',
    sampleSyllable: 'qi',
    viHint: 'Giống "ch" miệng cười nhưng BẬT HƠI mạnh',
    mouthTip: 'Cùng vị trí lưỡi với j nhưng bật luồng gió mạnh (đặt tay trước miệng thấy gió rõ).',
    aspirated: true,
  },
  {
    id: 'x',
    label: 'x',
    ipa: '[ɕ]',
    group: 'palatal',
    sampleSyllable: 'xi',
    viHint: 'Giống "x / s" nhẹ với khóe miệng kéo cười',
    mouthTip: 'Đầu lưỡi hạ sau răng dưới, mặt lưỡi nâng sát vòm trên, thổi hơi êm.',
  },
  // Retroflexes
  {
    id: 'zh',
    label: 'zh',
    ipa: '[tʂ]',
    group: 'retroflex',
    sampleSyllable: 'zhi',
    viHint: 'Giống "tr" (miền Nam) uốn lưỡi, KHÔNG bật hơi',
    mouthTip: 'Cong đầu lưỡi chạm vòm cứng trên rồi mở nhẹ. Đi với -i đọc gần như "trư".',
    aspirated: false,
  },
  {
    id: 'ch',
    label: 'ch',
    ipa: '[tʂʰ]',
    group: 'retroflex',
    sampleSyllable: 'chi',
    viHint: 'Uốn lưỡi giống zh nhưng BẬT HƠI thật mạnh',
    mouthTip: 'Cong đầu lưỡi lên vòm cứng rồi bật hơi mạnh. Đi với -i đọc gần như "trhư".',
    aspirated: true,
  },
  {
    id: 'sh',
    label: 'sh',
    ipa: '[ʂ]',
    group: 'retroflex',
    sampleSyllable: 'shi',
    viHint: 'Giống "s" nặng uốn lưỡi (như "sh" trong "she" tiếng Anh)',
    mouthTip: 'Cong đầu lưỡi gần chạm vòm cứng, thổi hơi đều không rung cổ họng.',
  },
  {
    id: 'r',
    label: 'r',
    ipa: '[ʐ]',
    group: 'retroflex',
    sampleSyllable: 'ri',
    viHint: 'Uốn lưỡi giống sh nhưng có RUNG dây thanh (không rung lưỡi như "r" Việt)',
    mouthTip: 'Giữ nguyên khẩu hình của sh rồi phát ra tiếng rung ở cổ họng (giống "r" nhẹ kiểu Anh-Mỹ).',
  },
  // Sibilants
  {
    id: 'z',
    label: 'z',
    ipa: '[ts]',
    group: 'sibilant',
    sampleSyllable: 'zi',
    viHint: 'Giống "ch / d" nhẹ nhưng lưỡi THẲNG sát răng, không bật hơi',
    mouthTip: 'Đầu lưỡi thẳng chạm mặt sau răng cửa trên, âm "ts" nhẹ không gió. Đi với -i đọc gần "chư/tư".',
    aspirated: false,
  },
  {
    id: 'c',
    label: 'c',
    ipa: '[tsʰ]',
    group: 'sibilant',
    sampleSyllable: 'ci',
    viHint: 'Giống "x / ts" bật hơi thật mạnh (như "ts" trong "cats")',
    mouthTip: 'Cùng vị trí lưỡi thẳng như z nhưng bật luồng hơi sắc và mạnh qua kẽ răng.',
    aspirated: true,
  },
  {
    id: 's',
    label: 's',
    ipa: '[s]',
    group: 'sibilant',
    sampleSyllable: 'si',
    viHint: 'Giống chữ "x" tiếng Việt (lưỡi thẳng, không uốn)',
    mouthTip: 'Đầu lưỡi thẳng gần răng cửa trên, xì hơi nhẹ và trong.',
  },
];

export const PINYIN_FINALS: PinyinFinal[] = [
  // Group a / o / e (13)
  { id: 'a', label: 'a', ipa: '[a]', group: 'a', standaloneSyllable: 'a', viHint: 'Giống "a" tiếng Việt (mở rộng miệng)' },
  { id: 'o', label: 'o', ipa: '[o]', group: 'a', standaloneSyllable: 'o', viHint: 'Giống "ô / uô" tròn môi (sau b/p/m/f đọc gần như "uô")' },
  { id: 'e', label: 'e', ipa: '[ɤ]', group: 'a', standaloneSyllable: 'e', viHint: 'Giống "ơ" tiếng Việt (hơi kéo nhẹ về phía sau)' },
  { id: 'er', label: 'er', ipa: '[ɑɚ]', group: 'a', standaloneSyllable: 'er', viHint: 'Đọc "ơ" rồi cong đầu lưỡi lên (như "er" Anh-Mỹ)' },
  { id: 'ai', label: 'ai', ipa: '[aɪ]', group: 'a', standaloneSyllable: 'ai', viHint: 'Giống "ai" tiếng Việt' },
  { id: 'ei', label: 'ei', ipa: '[eɪ]', group: 'a', standaloneSyllable: 'ei', viHint: 'Giống "ây" tiếng Việt' },
  { id: 'ao', label: 'ao', ipa: '[ɑʊ]', group: 'a', standaloneSyllable: 'ao', viHint: 'Giống "ao" tiếng Việt' },
  { id: 'ou', label: 'ou', ipa: '[oʊ]', group: 'a', standaloneSyllable: 'ou', viHint: 'Giống "âu" tiếng Việt (tròn môi ở cuối)' },
  { id: 'an', label: 'an', ipa: '[an]', group: 'a', standaloneSyllable: 'an', viHint: 'Giống "an" tiếng Việt' },
  { id: 'en', label: 'en', ipa: '[ən]', group: 'a', standaloneSyllable: 'en', viHint: 'Giống "ân" tiếng Việt' },
  { id: 'ang', label: 'ang', ipa: '[ɑŋ]', group: 'a', standaloneSyllable: 'ang', viHint: 'Giống "ang" tiếng Việt (vang ở mũi)' },
  { id: 'eng', label: 'eng', ipa: '[əŋ]', group: 'a', standaloneSyllable: 'eng', viHint: 'Giống "âng" tiếng Việt' },
  { id: 'ong', label: 'ong', ipa: '[ʊŋ]', group: 'a', standaloneSyllable: 'weng', viHint: 'Giống "ung / ông" tròn môi' },

  // Group i (10)
  {
    id: 'i',
    label: 'i',
    ipa: '[i / ʅ / ɿ]',
    group: 'i',
    standaloneSyllable: 'yi',
    viHint: 'Đọc là "i" (nhưng sau zh/ch/sh/r/z/c/s đọc gần như "ư"!)',
    spellingRule: 'Đứng độc lập viết là yi.',
  },
  { id: 'ia', label: 'ia', ipa: '[ia]', group: 'i', standaloneSyllable: 'ya', viHint: 'Giống "i-a" đọc liền nhanh', spellingRule: 'Đứng độc lập viết là ya.' },
  { id: 'ie', label: 'ie', ipa: '[iɛ]', group: 'i', standaloneSyllable: 'ye', viHint: 'Giống "i-ê" tiếng Việt', spellingRule: 'Đứng độc lập viết là ye.' },
  { id: 'iao', label: 'iao', ipa: '[iɑʊ]', group: 'i', standaloneSyllable: 'yao', viHint: 'Giống "i-eo / i-ao"', spellingRule: 'Đứng độc lập viết là yao.' },
  { id: 'iu', label: 'iu', ipa: '[ioʊ]', group: 'i', standaloneSyllable: 'you', viHint: 'Đọc như "iêu / iâu" (viết tắt của iou)', spellingRule: 'Đứng độc lập viết là you; dấu thanh đặt trên chữ u.' },
  { id: 'ian', label: 'ian', ipa: '[iɛn]', group: 'i', standaloneSyllable: 'yan', viHint: 'Đọc là "i-en" (KHÔNG đọc là "i-an"!)', spellingRule: 'Đứng độc lập viết là yan.' },
  { id: 'in', label: 'in', ipa: '[in]', group: 'i', standaloneSyllable: 'yin', viHint: 'Giống "in" tiếng Việt', spellingRule: 'Đứng độc lập viết là yin.' },
  { id: 'iang', label: 'iang', ipa: '[iɑŋ]', group: 'i', standaloneSyllable: 'yang', viHint: 'Giống "i-ang"', spellingRule: 'Đứng độc lập viết là yang.' },
  { id: 'ing', label: 'ing', ipa: '[iŋ]', group: 'i', standaloneSyllable: 'ying', viHint: 'Giống "inh" nhẹ', spellingRule: 'Đứng độc lập viết là ying.' },
  { id: 'iong', label: 'iong', ipa: '[iʊŋ]', group: 'i', standaloneSyllable: 'yong', viHint: 'Giống "i-ung"', spellingRule: 'Đứng độc lập viết là yong.' },

  // Group u (9)
  { id: 'u', label: 'u', ipa: '[u]', group: 'u', standaloneSyllable: 'wu', viHint: 'Giống "u" tiếng Việt (chu môi tròn)', spellingRule: 'Đứng độc lập viết là wu.' },
  { id: 'ua', label: 'ua', ipa: '[ua]', group: 'u', standaloneSyllable: 'wa', viHint: 'Giống "oa / u-a"', spellingRule: 'Đứng độc lập viết là wa.' },
  { id: 'uo', label: 'uo', ipa: '[uo]', group: 'u', standaloneSyllable: 'wo', viHint: 'Giống "uô" tiếng Việt', spellingRule: 'Đứng độc lập viết là wo.' },
  { id: 'uai', label: 'uai', ipa: '[uaɪ]', group: 'u', standaloneSyllable: 'wai', viHint: 'Giống "oai" tiếng Việt', spellingRule: 'Đứng độc lập viết là wai.' },
  { id: 'ui', label: 'ui', ipa: '[ueɪ]', group: 'u', standaloneSyllable: 'wei', viHint: 'Đọc là "uây" (viết tắt của uei)', spellingRule: 'Đứng độc lập viết là wei; dấu thanh đặt trên chữ i.' },
  { id: 'uan', label: 'uan', ipa: '[uan]', group: 'u', standaloneSyllable: 'wan', viHint: 'Giống "oan / u-an"', spellingRule: 'Đứng độc lập viết là wan.' },
  { id: 'un', label: 'un', ipa: '[uən]', group: 'u', standaloneSyllable: 'wen', viHint: 'Đọc là "uân" (viết tắt của uen)', spellingRule: 'Đứng độc lập viết là wen.' },
  { id: 'uang', label: 'uang', ipa: '[uɑŋ]', group: 'u', standaloneSyllable: 'wang', viHint: 'Giống "oang / u-ang"', spellingRule: 'Đứng độc lập viết là wang.' },
  { id: 'ueng', label: 'ueng', ipa: '[uəŋ]', group: 'u', standaloneSyllable: 'weng', viHint: 'Đọc là "uâng"', spellingRule: 'Chỉ dùng độc lập dưới dạng weng.' },

  // Group ü (4)
  {
    id: 'ü',
    label: 'ü',
    ipa: '[y]',
    group: 'ü',
    standaloneSyllable: 'yu',
    viHint: 'Môi chu tròn như đọc "u" nhưng miệng bên trong phát âm "i" (gần như "uy" tròn môi)',
    spellingRule: 'Đi với j/q/x và y thì bỏ 2 chấm (ju, qu, xu, yu); chỉ giữ 2 chấm với n/l (nü, lü).',
  },
  {
    id: 'üe',
    label: 'üe',
    ipa: '[yɛ]',
    group: 'ü',
    standaloneSyllable: 'yue',
    viHint: 'Đọc "uy-ê" tròn môi',
    spellingRule: 'Đi với j/q/x/y viết là jue, que, xue, yue.',
  },
  {
    id: 'üan',
    label: 'üan',
    ipa: '[yɛn]',
    group: 'ü',
    standaloneSyllable: 'yuan',
    viHint: 'Đọc "uy-en" tròn môi',
    spellingRule: 'Đi với j/q/x/y viết là juan, quan, xuan, yuan.',
  },
  {
    id: 'ün',
    label: 'ün',
    ipa: '[yn]',
    group: 'ü',
    standaloneSyllable: 'yun',
    viHint: 'Đọc "uyn" tròn môi',
    spellingRule: 'Đi với j/q/x/y viết là jun, qun, xun, yun.',
  },
];

export const TONE_GUIDE: ToneInfo[] = [
  {
    tone: 1,
    nameZh: '第一声 (阴平)',
    nameVi: 'Thanh 1 · Ngang cao',
    mark: 'ā',
    pitch: '5 → 5',
    viCompare: 'Giống thanh ngang tiếng Việt nhưng CAO và giữ phẳng đều hơn',
    tip: 'Giữ cao độ ổn định ở mức cao nhất từ đầu đến cuối, không để giọng tụt xuống.',
    samplePinyin: 'mā',
    sampleSyllable: 'ma',
    sampleHanzi: '妈',
    sampleMeaning: 'Mẹ',
    colorClass: 'from-rose-500 to-red-500',
    badgeClass: 'bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300',
  },
  {
    tone: 2,
    nameZh: '第二声 (阳平)',
    nameVi: 'Thanh 2 · Đi lên',
    mark: 'á',
    pitch: '3 → 5',
    viCompare: 'Rất giống dấu sắc tiếng Việt (như giọng hỏi "Hả?")',
    tip: 'Bắt đầu ở mức trung bình rồi vuốt thẳng lên cao nhanh và dứt khoát.',
    samplePinyin: 'má',
    sampleSyllable: 'ma',
    sampleHanzi: '麻',
    sampleMeaning: 'Tê / cây gai',
    colorClass: 'from-amber-500 to-orange-500',
    badgeClass: 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300',
  },
  {
    tone: 3,
    nameZh: '第三声 (上声)',
    nameVi: 'Thanh 3 · Xuống – Lên',
    mark: 'ǎ',
    pitch: '2 → 1 → 4',
    viCompare: 'Gần giống dấu hỏi tiếng Việt nhưng hạ thấp sâu ở cổ họng trước khi nhấc nhẹ lên',
    tip: 'Trong giao tiếp thật khi đứng trước âm khác, thường chỉ đọc nửa thanh 3 (hạ thấp 2→1) cho tự nhiên.',
    samplePinyin: 'mǎ',
    sampleSyllable: 'ma',
    sampleHanzi: '马',
    sampleMeaning: 'Con ngựa',
    colorClass: 'from-emerald-500 to-teal-500',
    badgeClass: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300',
  },
  {
    tone: 4,
    nameZh: '第四声 (去声)',
    nameVi: 'Thanh 4 · Giáng mạnh',
    mark: 'à',
    pitch: '5 → 1',
    viCompare: 'Gần giống dấu huyền + nặng nhưng rơi thật NHANH và DỨT KHOÁT từ cao xuống thấp',
    tip: 'Như lúc bạn khẳng định dứt khoát "Không!" hay "Đúng!" — ngắn, mạnh và rơi thẳng đứng.',
    samplePinyin: 'mà',
    sampleSyllable: 'ma',
    sampleHanzi: '骂',
    sampleMeaning: 'Mắng',
    colorClass: 'from-indigo-500 to-violet-500',
    badgeClass: 'bg-indigo-100 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300',
  },
  {
    tone: 0,
    nameZh: '轻声',
    nameVi: 'Thanh nhẹ (Không dấu)',
    mark: 'a',
    pitch: 'Nhẹ · Ngắn',
    viCompare: 'Đọc thật nhẹ, ngắn và lướt nhanh (không nhấn trọng âm)',
    tip: 'Thường xuất hiện ở âm tiết thứ hai của từ láy (māma 妈妈) hoặc trợ từ ngữ khí (ma 吗, de 的).',
    samplePinyin: 'ma',
    sampleSyllable: 'ma',
    sampleHanzi: '吗',
    sampleMeaning: 'Trợ từ nghi vấn (...không?)',
    colorClass: 'from-slate-500 to-slate-600',
    badgeClass: 'bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300',
  },
];

// Official PRC Hanyu Pinyin syllable matrix: PINYIN_MATRIX[initialId][finalId] = writtenSyllable
export const PINYIN_MATRIX: Record<string, Record<string, string>> = {
  '': {
    a: 'a', o: 'o', e: 'e', er: 'er', ai: 'ai', ei: 'ei', ao: 'ao', ou: 'ou', an: 'an', en: 'en', ang: 'ang', eng: 'eng',
    i: 'yi', ia: 'ya', ie: 'ye', iao: 'yao', iu: 'you', ian: 'yan', in: 'yin', iang: 'yang', ing: 'ying', iong: 'yong',
    u: 'wu', ua: 'wa', uo: 'wo', uai: 'wai', ui: 'wei', uan: 'wan', un: 'wen', uang: 'wang', ueng: 'weng',
    ü: 'yu', üe: 'yue', üan: 'yuan', ün: 'yun',
  },
  b: {
    a: 'ba', o: 'bo', ai: 'bai', ei: 'bei', ao: 'bao', an: 'ban', en: 'ben', ang: 'bang', eng: 'beng',
    i: 'bi', ie: 'bie', iao: 'biao', ian: 'bian', in: 'bin', ing: 'bing',
    u: 'bu',
  },
  p: {
    a: 'pa', o: 'po', ai: 'pai', ei: 'pei', ao: 'pao', ou: 'pou', an: 'pan', en: 'pen', ang: 'pang', eng: 'peng',
    i: 'pi', ie: 'pie', iao: 'piao', ian: 'pian', in: 'pin', ing: 'ping',
    u: 'pu',
  },
  m: {
    a: 'ma', o: 'mo', e: 'me', ai: 'mai', ei: 'mei', ao: 'mao', ou: 'mou', an: 'man', en: 'men', ang: 'mang', eng: 'meng',
    i: 'mi', ie: 'mie', iao: 'miao', iu: 'miu', ian: 'mian', in: 'min', ing: 'ming',
    u: 'mu',
  },
  f: {
    a: 'fa', o: 'fo', ei: 'fei', ou: 'fou', an: 'fan', en: 'fen', ang: 'fang', eng: 'feng',
    u: 'fu',
  },
  d: {
    a: 'da', e: 'de', ai: 'dai', ei: 'dei', ao: 'dao', ou: 'dou', an: 'dan', en: 'den', ang: 'dang', eng: 'deng', ong: 'dong',
    i: 'di', ia: 'dia', ie: 'die', iao: 'diao', iu: 'diu', ian: 'dian', ing: 'ding',
    u: 'du', uo: 'duo', ui: 'dui', uan: 'duan', un: 'dun',
  },
  t: {
    a: 'ta', e: 'te', ai: 'tai', ao: 'tao', ou: 'tou', an: 'tan', ang: 'tang', eng: 'teng', ong: 'tong',
    i: 'ti', ie: 'tie', iao: 'tiao', ian: 'tian', ing: 'ting',
    u: 'tu', uo: 'tuo', ui: 'tui', uan: 'tuan', un: 'tun',
  },
  n: {
    a: 'na', e: 'ne', ai: 'nai', ei: 'nei', ao: 'nao', ou: 'nou', an: 'nan', en: 'nen', ang: 'nang', eng: 'neng', ong: 'nong',
    i: 'ni', ie: 'nie', iao: 'niao', iu: 'niu', ian: 'nian', in: 'nin', iang: 'niang', ing: 'ning',
    u: 'nu', uo: 'nuo', uan: 'nuan',
    ü: 'nü', üe: 'nüe',
  },
  l: {
    a: 'la', o: 'lo', e: 'le', ai: 'lai', ei: 'lei', ao: 'lao', ou: 'lou', an: 'lan', ang: 'lang', eng: 'leng', ong: 'long',
    i: 'li', ia: 'lia', ie: 'lie', iao: 'liao', iu: 'liu', ian: 'lian', in: 'lin', iang: 'liang', ing: 'ling',
    u: 'lu', uo: 'luo', uan: 'luan', un: 'lun',
    ü: 'lü', üe: 'lüe',
  },
  g: {
    a: 'ga', e: 'ge', ai: 'gai', ei: 'gei', ao: 'gao', ou: 'gou', an: 'gan', en: 'gen', ang: 'gang', eng: 'geng', ong: 'gong',
    u: 'gu', ua: 'gua', uo: 'guo', uai: 'guai', ui: 'gui', uan: 'guan', un: 'gun', uang: 'guang',
  },
  k: {
    a: 'ka', e: 'ke', ai: 'kai', ei: 'kei', ao: 'kao', ou: 'kou', an: 'kan', en: 'ken', ang: 'kang', eng: 'keng', ong: 'kong',
    u: 'ku', ua: 'kua', uo: 'kuo', uai: 'kuai', ui: 'kui', uan: 'kuan', un: 'kun', uang: 'kuang',
  },
  h: {
    a: 'ha', e: 'he', ai: 'hai', ei: 'hei', ao: 'hao', ou: 'hou', an: 'han', en: 'hen', ang: 'hang', eng: 'heng', ong: 'hong',
    u: 'hu', ua: 'hua', uo: 'huo', uai: 'huai', ui: 'hui', uan: 'huan', un: 'hun', uang: 'huang',
  },
  j: {
    i: 'ji', ia: 'jia', ie: 'jie', iao: 'jiao', iu: 'jiu', ian: 'jian', in: 'jin', iang: 'jiang', ing: 'jing', iong: 'jiong',
    ü: 'ju', üe: 'jue', üan: 'juan', ün: 'jun',
  },
  q: {
    i: 'qi', ia: 'qia', ie: 'qie', iao: 'qiao', iu: 'qiu', ian: 'qian', in: 'qin', iang: 'qiang', ing: 'qing', iong: 'qiong',
    ü: 'qu', üe: 'que', üan: 'quan', ün: 'qun',
  },
  x: {
    i: 'xi', ia: 'xia', ie: 'xie', iao: 'xiao', iu: 'xiu', ian: 'xian', in: 'xin', iang: 'xiang', ing: 'xing', iong: 'xiong',
    ü: 'xu', üe: 'xue', üan: 'xuan', ün: 'xun',
  },
  zh: {
    a: 'zha', e: 'zhe', ai: 'zhai', ei: 'zhei', ao: 'zhao', ou: 'zhou', an: 'zhan', en: 'zhen', ang: 'zhang', eng: 'zheng', ong: 'zhong',
    i: 'zhi',
    u: 'zhu', ua: 'zhua', uo: 'zhuo', uai: 'zhuai', ui: 'zhui', uan: 'zhuan', un: 'zhun', uang: 'zhuang',
  },
  ch: {
    a: 'cha', e: 'che', ai: 'chai', ao: 'chao', ou: 'chou', an: 'chan', en: 'chen', ang: 'chang', eng: 'cheng', ong: 'chong',
    i: 'chi',
    u: 'chu', ua: 'chua', uo: 'chuo', uai: 'chuai', ui: 'chui', uan: 'chuan', un: 'chun', uang: 'chuang',
  },
  sh: {
    a: 'sha', e: 'she', ai: 'shai', ei: 'shei', ao: 'shao', ou: 'shou', an: 'shan', en: 'shen', ang: 'shang', eng: 'sheng',
    i: 'shi',
    u: 'shu', ua: 'shua', uo: 'shuo', uai: 'shuai', ui: 'shui', uan: 'shuan', un: 'shun', uang: 'shuang',
  },
  r: {
    e: 're', ao: 'rao', ou: 'rou', an: 'ran', en: 'ren', ang: 'rang', eng: 'reng', ong: 'rong',
    i: 'ri',
    u: 'ru', uo: 'ruo', ui: 'rui', uan: 'ruan', un: 'run',
  },
  z: {
    a: 'za', e: 'ze', ai: 'zai', ei: 'zei', ao: 'zao', ou: 'zou', an: 'zan', en: 'zen', ang: 'zang', eng: 'zeng', ong: 'zong',
    i: 'zi',
    u: 'zu', uo: 'zuo', ui: 'zui', uan: 'zuan', un: 'zun',
  },
  c: {
    a: 'ca', e: 'ce', ai: 'cai', ao: 'cao', ou: 'cou', an: 'can', en: 'cen', ang: 'cang', eng: 'ceng', ong: 'cong',
    i: 'ci',
    u: 'cu', uo: 'cuo', ui: 'cui', uan: 'cuan', un: 'cun',
  },
  s: {
    a: 'sa', e: 'se', ai: 'sai', ao: 'sao', ou: 'sou', an: 'san', en: 'sen', ang: 'sang', eng: 'seng', ong: 'song',
    i: 'si',
    u: 'su', uo: 'suo', ui: 'sui', uan: 'suan', un: 'sun',
  },
};

const TONE_VOWEL_MAP: Record<string, [string, string, string, string]> = {
  a: ['ā', 'á', 'ǎ', 'à'],
  o: ['ō', 'ó', 'ǒ', 'ò'],
  e: ['ē', 'é', 'ě', 'è'],
  i: ['ī', 'í', 'ǐ', 'ì'],
  u: ['ū', 'ú', 'ǔ', 'ù'],
  ü: ['ǖ', 'ǘ', 'ǚ', 'ǜ'],
};

/**
 * Apply the official Hanyu Pinyin tone mark to any base syllable:
 * 1. `a` or `e` always receives the tone mark.
 * 2. In `ou`, `o` receives the tone mark.
 * 3. Otherwise, the second/last vowel receives the tone mark (`iu` -> `iū`, `ui` -> `uī`).
 */
export function applyToneMark(syllable: string, tone: PinyinTone): string {
  const s = syllable.trim().toLowerCase();
  const idx = tone - 1;

  const replaceAt = (pos: number) => {
    const ch = s[pos];
    const marked = TONE_VOWEL_MAP[ch]?.[idx];
    if (!marked) return s;
    return s.slice(0, pos) + marked + s.slice(pos + 1);
  };

  const aPos = s.indexOf('a');
  if (aPos !== -1) return replaceAt(aPos);
  const ePos = s.indexOf('e');
  if (ePos !== -1) return replaceAt(ePos);
  const ouPos = s.indexOf('ou');
  if (ouPos !== -1) return replaceAt(ouPos);

  for (let i = s.length - 1; i >= 0; i--) {
    if (TONE_VOWEL_MAP[s[i]]) return replaceAt(i);
  }
  return s;
}

// High-frequency HSK1–HSK2 representative Hanzi + Vietnamese meaning for popular syllables (by tone 1..4)
export const SYLLABLE_EXAMPLES: Record<string, Partial<Record<PinyinTone, SyllableExample>>> = {
  ma: { 1: { hanzi: '妈', meaningVi: 'mẹ' }, 2: { hanzi: '麻', meaningVi: 'tê / vừng' }, 3: { hanzi: '马', meaningVi: 'con ngựa' }, 4: { hanzi: '骂', meaningVi: 'mắng' } },
  ba: { 1: { hanzi: '八', meaningVi: 'số 8' }, 2: { hanzi: '拔', meaningVi: 'nhổ, kéo lên' }, 3: { hanzi: '把', meaningVi: 'cầm, nắm' }, 4: { hanzi: '爸', meaningVi: 'bố, cha' } },
  shi: { 1: { hanzi: '师', meaningVi: 'thầy giáo (老师)' }, 2: { hanzi: '十', meaningVi: 'số 10' }, 3: { hanzi: '使', meaningVi: 'sử dụng, khiến' }, 4: { hanzi: '是', meaningVi: 'là' } },
  yi: { 1: { hanzi: '一', meaningVi: 'số 1' }, 2: { hanzi: '姨', meaningVi: 'dì, cô' }, 3: { hanzi: '椅', meaningVi: 'cái ghế' }, 4: { hanzi: '亿', meaningVi: '100 triệu' } },
  wo: { 1: { hanzi: '窝', meaningVi: 'tổ chim' }, 3: { hanzi: '我', meaningVi: 'tôi' }, 4: { hanzi: '握', meaningVi: 'nắm tay' } },
  ni: { 2: { hanzi: '泥', meaningVi: 'bùn đất' }, 3: { hanzi: '你', meaningVi: 'bạn' }, 4: { hanzi: '逆', meaningVi: 'ngược lại' } },
  ta: { 1: { hanzi: '他/她', meaningVi: 'anh ấy / cô ấy' }, 3: { hanzi: '塔', meaningVi: 'ngọn tháp' }, 4: { hanzi: '踏', meaningVi: 'giẫm, bước lên' } },
  hao: { 1: { hanzi: '蒿', meaningVi: 'cây ngải' }, 2: { hanzi: '豪', meaningVi: 'hào phóng' }, 3: { hanzi: '好', meaningVi: 'tốt, khỏe' }, 4: { hanzi: '号', meaningVi: 'số, ngày' } },
  bu: { 1: { hanzi: '逋', meaningVi: 'trốn tránh' }, 2: { hanzi: '葡', meaningVi: 'nho (葡萄)' }, 3: { hanzi: '补', meaningVi: 'bổ sung, vá' }, 4: { hanzi: '不', meaningVi: 'không' } },
  da: { 1: { hanzi: '搭', meaningVi: 'đi (xe), phối hợp' }, 2: { hanzi: '答', meaningVi: 'trả lời' }, 3: { hanzi: '打', meaningVi: 'đánh, gọi điện' }, 4: { hanzi: '大', meaningVi: 'to, lớn' } },
  xiao: { 1: { hanzi: '消', meaningVi: 'tiêu tan, tin tức' }, 3: { hanzi: '小', meaningVi: 'nhỏ, bé' }, 4: { hanzi: '笑', meaningVi: 'cười' } },
  ren: { 2: { hanzi: '人', meaningVi: 'người' }, 3: { hanzi: '忍', meaningVi: 'nhẫn nhịn' }, 4: { hanzi: '认', meaningVi: 'nhận ra, quen biết' } },
  zhong: { 1: { hanzi: '中', meaningVi: 'giữa, Trung Quốc' }, 3: { hanzi: '种', meaningVi: 'loại, hạt giống' }, 4: { hanzi: '重', meaningVi: 'nặng, quan trọng' } },
  guo: { 1: { hanzi: '锅', meaningVi: 'cái nồi' }, 2: { hanzi: '国', meaningVi: 'đất nước' }, 3: { hanzi: '果', meaningVi: 'trái cây' }, 4: { hanzi: '过', meaningVi: 'qua, từng' } },
  xue: { 1: { hanzi: '靴', meaningVi: 'đôi ủng' }, 2: { hanzi: '学', meaningVi: 'học tập' }, 3: { hanzi: '雪', meaningVi: 'tuyết' }, 4: { hanzi: '血', meaningVi: 'máu' } },
  xie: { 1: { hanzi: '些', meaningVi: 'một vài' }, 2: { hanzi: '鞋', meaningVi: 'đôi giày' }, 3: { hanzi: '写', meaningVi: 'viết' }, 4: { hanzi: '谢', meaningVi: 'cảm ơn' } },
  qing: { 1: { hanzi: '青', meaningVi: 'màu xanh lục' }, 2: { hanzi: '晴', meaningVi: 'trời nắng' }, 3: { hanzi: '请', meaningVi: 'mời, xin vui lòng' }, 4: { hanzi: '庆', meaningVi: 'chúc mừng' } },
  ai: { 1: { hanzi: '哎', meaningVi: 'ôi, ái chà' }, 2: { hanzi: '癌', meaningVi: 'ung thư' }, 3: { hanzi: '矮', meaningVi: 'thấp, lùn' }, 4: { hanzi: '爱', meaningVi: 'yêu' } },
  chi: { 1: { hanzi: '吃', meaningVi: 'ăn' }, 2: { hanzi: '迟', meaningVi: 'muộn, trễ' }, 3: { hanzi: '尺', meaningVi: 'cây thước' }, 4: { hanzi: '翅', meaningVi: 'đôi cánh' } },
  he: { 1: { hanzi: '喝', meaningVi: 'uống' }, 2: { hanzi: '和', meaningVi: 'và, hòa thuận' }, 4: { hanzi: '贺', meaningVi: 'chúc mừng' } },
  shui: { 2: { hanzi: '谁', meaningVi: 'ai' }, 3: { hanzi: '水', meaningVi: 'nước' }, 4: { hanzi: '睡', meaningVi: 'ngủ' } },
  shuo: { 1: { hanzi: '说', meaningVi: 'nói' }, 4: { hanzi: '硕', meaningVi: 'thạc sĩ (硕士)' } },
  ting: { 1: { hanzi: '听', meaningVi: 'nghe' }, 2: { hanzi: '停', meaningVi: 'dừng lại' }, 3: { hanzi: '挺', meaningVi: 'khá là, rất' } },
  kan: { 1: { hanzi: '刊', meaningVi: 'tạp chí' }, 3: { hanzi: '砍', meaningVi: 'chặt, đốn' }, 4: { hanzi: '看', meaningVi: 'nhìn, xem, đọc' } },
  lai: { 2: { hanzi: '来', meaningVi: 'đến, tới' }, 4: { hanzi: '赖', meaningVi: 'dựa dẫm' } },
  qu: { 1: { hanzi: '区', meaningVi: 'khu vực' }, 2: { hanzi: '渠', meaningVi: 'kênh mương' }, 3: { hanzi: '取', meaningVi: 'lấy, rút' }, 4: { hanzi: '去', meaningVi: 'đi' } },
  mai: { 2: { hanzi: '埋', meaningVi: 'chôn vùi' }, 3: { hanzi: '买', meaningVi: 'mua' }, 4: { hanzi: '卖', meaningVi: 'bán' } },
  tian: { 1: { hanzi: '天', meaningVi: 'trời, ngày' }, 2: { hanzi: '甜', meaningVi: 'ngọt' }, 3: { hanzi: '舔', meaningVi: 'liếm' } },
  tang: { 1: { hanzi: '汤', meaningVi: 'canh, súp' }, 2: { hanzi: '糖', meaningVi: 'đường, kẹo' }, 3: { hanzi: '躺', meaningVi: 'nằm xuống' }, 4: { hanzi: '烫', meaningVi: 'nóng bỏng' } },
  zhi: { 1: { hanzi: '知', meaningVi: 'biết (知道)' }, 2: { hanzi: '直', meaningVi: 'thẳng' }, 3: { hanzi: '纸', meaningVi: 'giấy' }, 4: { hanzi: '志', meaningVi: 'ý chí' } },
  zi: { 1: { hanzi: '资', meaningVi: 'tài liệu, vốn' }, 3: { hanzi: '子', meaningVi: 'con cái' }, 4: { hanzi: '字', meaningVi: 'chữ viết (汉字)' } },
  ci: { 1: { hanzi: '疵', meaningVi: 'khuyết điểm' }, 2: { hanzi: '词', meaningVi: 'từ vựng (生词)' }, 3: { hanzi: '此', meaningVi: 'này, đây' }, 4: { hanzi: '次', meaningVi: 'lần' } },
  si: { 1: { hanzi: '思', meaningVi: 'suy nghĩ' }, 3: { hanzi: '死', meaningVi: 'chết' }, 4: { hanzi: '四', meaningVi: 'số 4' } },
  ri: { 4: { hanzi: '日', meaningVi: 'mặt trời, ngày' } },
  nü: { 3: { hanzi: '女', meaningVi: 'nữ, con gái' } },
  lü: { 2: { hanzi: '驴', meaningVi: 'con lừa' }, 3: { hanzi: '旅', meaningVi: 'du lịch (旅游)' }, 4: { hanzi: '绿', meaningVi: 'màu xanh lá' } },
  ju: { 1: { hanzi: '居', meaningVi: 'cư trú' }, 2: { hanzi: '局', meaningVi: 'cục, ván cờ' }, 3: { hanzi: '举', meaningVi: 'giơ lên' }, 4: { hanzi: '句', meaningVi: 'câu (句子)' } },
  xu: { 1: { hanzi: '需', meaningVi: 'cần thiết (需要)' }, 2: { hanzi: '徐', meaningVi: 'từ từ' }, 3: { hanzi: '许', meaningVi: 'cho phép, hứa' }, 4: { hanzi: '续', meaningVi: 'tiếp tục' } },
  yu: { 1: { hanzi: '迂', meaningVi: 'vòng vo' }, 2: { hanzi: '鱼', meaningVi: 'con cá' }, 3: { hanzi: '雨', meaningVi: 'mưa' }, 4: { hanzi: '玉', meaningVi: 'ngọc bích' } },
  duo: { 1: { hanzi: '多', meaningVi: 'nhiều' }, 2: { hanzi: '夺', meaningVi: 'đoạt lấy' }, 3: { hanzi: '躲', meaningVi: 'trốn, né' }, 4: { hanzi: '舵', meaningVi: 'bánh lái' } },
  shao: { 1: { hanzi: '烧', meaningVi: 'đốt, nấu, sốt' }, 2: { hanzi: '勺', meaningVi: 'cái thìa' }, 3: { hanzi: '少', meaningVi: 'ít' }, 4: { hanzi: '绍', meaningVi: 'giới thiệu (介绍)' } },
  peng: { 1: { hanzi: '烹', meaningVi: 'nấu nướng' }, 2: { hanzi: '朋', meaningVi: 'bạn bè (朋友)' }, 3: { hanzi: '捧', meaningVi: 'bưng, nâng niu' }, 4: { hanzi: '碰', meaningVi: 'chạm, tình cờ gặp' } },
  you: { 1: { hanzi: '优', meaningVi: 'ưu tú' }, 2: { hanzi: '油', meaningVi: 'dầu ăn, xăng' }, 3: { hanzi: '有', meaningVi: 'có' }, 4: { hanzi: '右', meaningVi: 'bên phải' } },
  wen: { 1: { hanzi: '温', meaningVi: 'ấm áp' }, 2: { hanzi: '文', meaningVi: 'văn hóa, tiếng Trung (中文)' }, 3: { hanzi: '吻', meaningVi: 'hôn' }, 4: { hanzi: '问', meaningVi: 'hỏi' } },
  er: { 2: { hanzi: '儿', meaningVi: 'con trai (儿子)' }, 3: { hanzi: '耳', meaningVi: 'cái tai' }, 4: { hanzi: '二', meaningVi: 'số 2' } },
};

// Tricky minimal pairs specifically tailored for Vietnamese learners of Mandarin
export const CONFUSABLE_PAIRS: ConfusablePair[] = [
  {
    id: 'b-p',
    title: 'b (không bật hơi) vs p (bật hơi mạnh)',
    category: 'Bật hơi',
    tipVi: 'Người Việt hay đọc nhầm "b" thành "bờ" nặng. Thực tế "b" gần giống "p" nhẹ không gió, còn "p" bật gió cực mạnh!',
    items: [
      { syllable: 'ba', tone: 1, hanzi: '八', meaningVi: 'số 8', note: 'Không gió' },
      { syllable: 'pa', tone: 1, hanzi: '趴', meaningVi: 'nằm sấp', note: 'Bật gió mạnh' },
      { syllable: 'bo', tone: 1, hanzi: '波', meaningVi: 'con sóng', note: 'Không gió' },
      { syllable: 'po', tone: 1, hanzi: '坡', meaningVi: 'con dốc', note: 'Bật gió mạnh' },
    ],
  },
  {
    id: 'd-t',
    title: 'd (t nhẹ) vs t (th bật hơi mạnh)',
    category: 'Bật hơi',
    tipVi: '"d" trong Pinyin đọc gần như "t" tiếng Việt (không đọc là "đ"), còn "t" bật luồng hơi mạnh như "th".',
    items: [
      { syllable: 'da', tone: 4, hanzi: '大', meaningVi: 'to, lớn', note: 'Không bật hơi' },
      { syllable: 'ta', tone: 4, hanzi: '踏', meaningVi: 'giẫm lên', note: 'Bật hơi mạnh' },
      { syllable: 'du', tone: 2, hanzi: '读', meaningVi: 'đọc sách', note: 'Không bật hơi' },
      { syllable: 'tu', tone: 2, hanzi: '图', meaningVi: 'bản đồ, hình', note: 'Bật hơi mạnh' },
    ],
  },
  {
    id: 'g-k-h',
    title: 'g (c nhẹ) vs k (kh bật hơi) vs h (khà nhẹ)',
    category: 'Cuống lưỡi',
    tipVi: '"g" đọc giống "c" tiếng Việt, "k" bật hơi mạnh hơn, còn "h" có chút ma sát nhẹ ở cổ họng.',
    items: [
      { syllable: 'ge', tone: 1, hanzi: '哥', meaningVi: 'anh trai', note: 'Không gió' },
      { syllable: 'ke', tone: 1, hanzi: '科', meaningVi: 'khoa học', note: 'Bật gió mạnh' },
      { syllable: 'he', tone: 1, hanzi: '喝', meaningVi: 'uống', note: 'Hơi ma sát họng' },
    ],
  },
  {
    id: 'j-q-x',
    title: 'j · q · x (Mặt lưỡi — miệng cười)',
    category: 'Khó nhất',
    tipVi: 'Cả 3 âm này đều kéo khóe miệng cười nhẹ. j không bật hơi, q bật hơi mạnh, x xì hơi êm.',
    items: [
      { syllable: 'ji', tone: 1, hanzi: '鸡', meaningVi: 'con gà', note: 'Không bật hơi' },
      { syllable: 'qi', tone: 1, hanzi: '七', meaningVi: 'số 7', note: 'Bật hơi mạnh' },
      { syllable: 'xi', tone: 1, hanzi: '西', meaningVi: 'hướng Tây', note: 'Xì nhẹ êm' },
    ],
  },
  {
    id: 'zh-ch-sh-r',
    title: 'zh · ch · sh · r (Uốn lưỡi) vs z · c · s (Thẳng lưỡi)',
    category: 'Khó nhất',
    tipVi: 'Nhóm có "h" (zh/ch/sh) phải CONG đầu lưỡi lên vòm cứng; nhóm z/c/s đặt lưỡi THẲNG sát răng. Chú ý đuôi "-i" đọc gần như "ư"!',
    items: [
      { syllable: 'zhi', tone: 1, hanzi: '知', meaningVi: 'biết', note: 'Uốn lưỡi, không gió' },
      { syllable: 'zi', tone: 1, hanzi: '资', meaningVi: 'tư liệu', note: 'Thẳng lưỡi, không gió' },
      { syllable: 'chi', tone: 1, hanzi: '吃', meaningVi: 'ăn', note: 'Uốn lưỡi, bật gió' },
      { syllable: 'ci', tone: 2, hanzi: '词', meaningVi: 'từ vựng', note: 'Thẳng lưỡi, bật gió' },
      { syllable: 'shi', tone: 4, hanzi: '是', meaningVi: 'là', note: 'Uốn lưỡi (s nặng)' },
      { syllable: 'si', tone: 4, hanzi: '四', meaningVi: 'số 4', note: 'Thẳng lưỡi (x nhẹ)' },
    ],
  },
  {
    id: 'u-v',
    title: 'u (chu môi đọc u) vs ü (chu môi đọc i)',
    category: 'Nguyên âm',
    tipVi: 'Giữ nguyên khẩu hình môi tròn nhỏ của chữ "u" rồi phát âm "i" — bạn sẽ đọc chuẩn chữ ü (nü, lü, ju, qu, xu, yu)!',
    items: [
      { syllable: 'lu', tone: 4, hanzi: '路', meaningVi: 'con đường', note: 'Âm u thường' },
      { syllable: 'lü', tone: 4, hanzi: '绿', meaningVi: 'màu xanh lá', note: 'Âm ü tròn môi' },
      { syllable: 'nu', tone: 3, hanzi: '努', meaningVi: 'nỗ lực (努力)', note: 'Âm u thường' },
      { syllable: 'nü', tone: 3, hanzi: '女', meaningVi: 'con gái, nữ', note: 'Âm ü tròn môi' },
    ],
  },
];

export const TONE_SANDHI_RULES: ToneSandhiRule[] = [
  {
    id: 'third-tone',
    title: 'Biến điệu Thanh 3 (3 + 3 → 2 + 3)',
    summaryVi: 'Khi hai âm tiết Thanh 3 đứng liền nhau, âm tiết đầu tiên tự động đọc thành Thanh 2 (nhưng khi viết Pinyin vẫn giữ nguyên dấu thanh 3).',
    examples: [
      { hanzi: '你好', writtenPinyin: 'nǐ hǎo', spokenPinyin: 'ní hǎo', meaningVi: 'Xin chào' },
      { hanzi: '很好', writtenPinyin: 'hěn hǎo', spokenPinyin: 'hén hǎo', meaningVi: 'Rất tốt' },
      { hanzi: '可以', writtenPinyin: 'kě yǐ', spokenPinyin: 'ké yǐ', meaningVi: 'Có thể' },
    ],
  },
  {
    id: 'bu-sandhi',
    title: 'Biến điệu của 不 (bù)',
    summaryVi: '不 vốn là Thanh 4 (bù), nhưng khi đứng trước một âm tiết Thanh 4 khác sẽ đổi thành Thanh 2 (bú).',
    examples: [
      { hanzi: '不是', writtenPinyin: 'bù shì', spokenPinyin: 'bú shì', meaningVi: 'Không phải' },
      { hanzi: '不要', writtenPinyin: 'bù yào', spokenPinyin: 'bú yào', meaningVi: 'Không cần / Đừng' },
      { hanzi: '不对', writtenPinyin: 'bù duì', spokenPinyin: 'bú duì', meaningVi: 'Không đúng' },
    ],
  },
  {
    id: 'yi-sandhi',
    title: 'Biến điệu của 一 (yī)',
    summaryVi: 'Đứng một mình/đếm số là Thanh 1 (yī); đứng trước Thanh 4 đổi thành Thanh 2 (yí); đứng trước Thanh 1/2/3 đổi thành Thanh 4 (yì).',
    examples: [
      { hanzi: '一个', writtenPinyin: 'yī gè', spokenPinyin: 'yí gè', meaningVi: 'Một cái' },
      { hanzi: '一起', writtenPinyin: 'yī qǐ', spokenPinyin: 'yì qǐ', meaningVi: 'Cùng nhau' },
      { hanzi: '一天', writtenPinyin: 'yī tiān', spokenPinyin: 'yì tiān', meaningVi: 'Một ngày' },
    ],
  },
];

// Flat list of all valid syllables (for Search & Listening Quiz!)
export interface FlatPinyinEntry {
  syllable: string;
  initialId: string;
  finalId: string;
  initialGroup: Exclude<InitialGroupId, 'all'>;
}

export const ALL_VALID_SYLLABLES: FlatPinyinEntry[] = (() => {
  const out: FlatPinyinEntry[] = [];
  const seen = new Set<string>();
  const initGroupMap = new Map(PINYIN_INITIALS.map((i) => [i.id, i.group]));

  for (const init of PINYIN_INITIALS) {
    const row = PINYIN_MATRIX[init.id] || {};
    for (const fin of PINYIN_FINALS) {
      const syl = row[fin.id];
      if (!syl || seen.has(syl)) continue;
      seen.add(syl);
      out.push({
        syllable: syl,
        initialId: init.id,
        finalId: fin.id,
        initialGroup: initGroupMap.get(init.id) || 'zero',
      });
    }
  }
  return out;
})();

export const QUIZ_CORE_SYLLABLES = [
  'ma', 'ba', 'pa', 'da', 'ta', 'ga', 'ka', 'ha',
  'ji', 'qi', 'xi', 'ju', 'qu', 'xu', 'xue', 'qing',
  'zhi', 'chi', 'shi', 'ri', 'zi', 'ci', 'si',
  'ni', 'hao', 'wo', 'zhong', 'guo', 'ren', 'shui',
  'shuo', 'ting', 'kan', 'lai', 'qu', 'mai', 'tian',
  'nü', 'lü', 'lu', 'nu', 'yu', 'yue', 'yuan', 'er',
];
