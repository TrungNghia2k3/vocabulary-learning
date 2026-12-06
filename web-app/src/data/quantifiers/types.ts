export type QuantifierCategoryId =
  | 'food-bakery'
  | 'produce-spices'
  | 'drinks-liquids'
  | 'containers-packs'
  | 'objects-paper'
  | 'clothing-sets'
  | 'flowers-nature'
  | 'weather-light'
  | 'animals'
  | 'people'
  | 'abstract-ielts'
  | 'grammar-core';

export interface QuantifierCategoryMeta {
  id: QuantifierCategoryId;
  label: string;
  shortLabel: string;
  emoji: string;
  description: string;
}

export interface QuantifierEntry {
  id: string;
  category: QuantifierCategoryId;
  /** The measure word / quantifier stem, e.g. "a loaf of", "a bunch of", "a few" */
  quantifier: string;
  /** Full canonical phrase, e.g. "a loaf of bread" */
  phrase: string;
  /** Vietnamese meaning of the phrase, e.g. "một ổ bánh mì" */
  vietnamese: string;
  /** Vietnamese meaning of the quantifier itself, e.g. "một ổ (bánh mì nguyên chiếc)" */
  measureVi: string;
  /** Other common nouns that pair naturally with this same quantifier */
  collocates: string[];
  /** Natural English example sentence */
  exampleEn: string;
  /** Natural Vietnamese translation of the example */
  exampleVi: string;
  /** Grammar tip, plural form, or common Vietnamese learner trap */
  tip?: string;
}

export const QUANTIFIER_CATEGORIES: QuantifierCategoryMeta[] = [
  {
    id: 'food-bakery',
    label: 'Thực phẩm & Bánh trái',
    shortLabel: 'Thực phẩm',
    emoji: '🍞',
    description: 'Ổ bánh mì, lát bánh, miếng phô mai, dẻ sườn, viên kem, thanh sô-cô-la...',
  },
  {
    id: 'produce-spices',
    label: 'Rau củ, Trái cây & Gia vị',
    shortLabel: 'Rau củ & Gia vị',
    emoji: '🥬',
    description: 'Tép tỏi, củ hành, bắp cải, nải chuối, chùm nho, nhúm muối, nhánh rau thơm...',
  },
  {
    id: 'drinks-liquids',
    label: 'Đồ uống & Chất lỏng',
    shortLabel: 'Đồ uống',
    emoji: '☕',
    description: 'Ly, tách, cốc, lon, bình, ngụm, giọt, vũng, tia nước, chầu đồ uống...',
  },
  {
    id: 'containers-packs',
    label: 'Hộp, Gói, Túi & Đồ chứa',
    shortLabel: 'Hộp & Bao bì',
    emoji: '📦',
    description: 'Hộp, gói, bao tải, hũ, tuýp, vỉ thuốc, cuộn băng dính, thùng, giỏ, tá...',
  },
  {
    id: 'objects-paper',
    label: 'Đồ vật, Giấy tờ & Gia dụng',
    shortLabel: 'Đồ vật & Giấy',
    emoji: '🏠',
    description: 'Tờ giấy, ram giấy, tấm kính, mảnh vỡ, bánh xà phòng, chùm chìa khóa, sợi tóc...',
  },
  {
    id: 'clothing-sets',
    label: 'Quần áo, Cặp đôi & Bộ đồ',
    shortLabel: 'Cặp & Bộ đồ',
    emoji: '👕',
    description: 'Đôi giày, chiếc quần, cặp kính, cái kéo, bộ bài, chuỗi ngọc, đội xe, dãy núi...',
  },
  {
    id: 'flowers-nature',
    label: 'Hoa lá, Cây cối & Tự nhiên',
    shortLabel: 'Hoa & Tự nhiên',
    emoji: '💐',
    description: 'Bó hoa, vòng hoa, ngọn cỏ, khóm cây, hạt cát, hạt bụi, luống hoa, mảnh đất...',
  },
  {
    id: 'weather-light',
    label: 'Thời tiết, Ánh sáng & Hiện tượng',
    shortLabel: 'Thời tiết',
    emoji: '⛈️',
    description: 'Tia sét, tiếng sấm, cơn gió giật, trận mưa rào, bông tuyết, tia nắng, làn khói...',
  },
  {
    id: 'animals',
    label: 'Tập hợp Động vật',
    shortLabel: 'Đàn động vật',
    emoji: '🦁',
    description: 'Đàn chim, đàn bò, bầy sói, đàn sư tử, đàn cá, đàn ong, lứa cún con, đàn quạ...',
  },
  {
    id: 'people',
    label: 'Tập hợp Con người',
    shortLabel: 'Nhóm người',
    emoji: '👥',
    description: 'Đám đông, băng nhóm, thủy thủ đoàn, dàn diễn viên, hội đồng, ban nhạc, hàng người...',
  },
  {
    id: 'abstract-ielts',
    label: 'Trừu tượng, Cảm xúc & IELTS',
    shortLabel: 'Trừu tượng & IELTS',
    emoji: '💡',
    description: 'Lời khuyên, tia hy vọng, cú may mắn, cơn giận, tràng pháo tay, đợt ốm, kho tàng...',
  },
  {
    id: 'grammar-core',
    label: 'Lượng từ Ngữ pháp Cốt lõi',
    shortLabel: 'Ngữ pháp gốc',
    emoji: '⚖️',
    description: 'Few / A few, Little / A little, Much / Many, A number of vs The number of, Plenty of...',
  },
];
