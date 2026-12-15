export type ChineseHskStageId = 'hsk1' | 'hsk2' | 'hsk3' | 'hsk4';

export interface ChineseVocabItem {
  id: string;
  stage: ChineseHskStageId;
  topic: string;
  hanzi: string;
  pinyin: string;
  hanViet?: string;
  pos: string;
  meaningVi: string;
  exampleHanzi: string;
  examplePinyin: string;
  exampleVi: string;
}

export interface ChineseGrammarExample {
  hanzi: string;
  pinyin: string;
  vi: string;
}

export interface ChineseGrammarPoint {
  id: string;
  stage: ChineseHskStageId;
  title: string;
  pattern: string;
  explanationVi: string;
  tipVi?: string;
  examples: ChineseGrammarExample[];
}

export interface ChineseDialogueLine {
  speaker: string;
  hanzi: string;
  pinyin: string;
  vi: string;
}

export interface ChineseDialogue {
  id: string;
  stage: ChineseHskStageId;
  title: string;
  scenario: string;
  lines: ChineseDialogueLine[];
}

export interface ChineseStageMeta {
  id: ChineseHskStageId;
  badge: string;
  title: string;
  subtitle: string;
  weeksLabel: string;
  targetWords: string;
  recommendedHidePinyin: boolean;
  focusPoints: string[];
}

export const CHINESE_STAGE_META: ChineseStageMeta[] = [
  {
    id: 'hsk1',
    badge: 'Chặng 2 · HSK 1',
    title: 'HSK 1 — Giao tiếp nền tảng',
    subtitle: 'Từ vựng đời sống cơ bản, trật tự câu SVO và mẫu câu 是 / 有 / 在 / 吗 / 了',
    weeksLabel: 'Tuần 5 – 14 (2.5 tháng)',
    targetWords: '~150 từ cốt lõi',
    recommendedHidePinyin: false,
    focusPoints: [
      'Nắm vững trật tự câu Chủ ngữ – Thời gian – Địa điểm – Động từ – Tân ngữ',
      'Thành thạo mẫu câu nền: 是 (là), 有 (có), 在 (ở), 吗 (câu hỏi), 了 (hoàn thành)',
      'Tự tin chào hỏi, giới thiệu bản thân, hỏi giờ, mua đồ, gọi món cơ bản',
    ],
  },
  {
    id: 'hsk2',
    badge: 'Chặng 3 · HSK 2',
    title: 'HSK 2 — Đọc chữ Hán & Giao tiếp mở rộng',
    subtitle: 'Tập đọc chữ Hán không phụ thuộc Pinyin, câu so sánh 比, trạng thái 正在/着/过',
    weeksLabel: 'Tuần 15 – 26 (3 tháng)',
    targetWords: '+150 từ (tổng ~300 từ)',
    recommendedHidePinyin: true,
    focusPoints: [
      'Bật chế độ Ẩn Pinyin khi ôn để luyện phản xạ đọc thẳng mặt chữ Hán',
      'Thành thạo so sánh (比), đang diễn ra (正在), trải nghiệm (过) & liên từ cơ bản',
      'Xử lý trôi chảy các tình huống đi lại, khám bệnh, đặt phòng, công việc thường ngày',
    ],
  },
  {
    id: 'hsk3',
    badge: 'Chặng 4 · HSK 3',
    title: 'HSK 3 — Ngữ pháp trung cấp & Hội thoại dài',
    subtitle: 'Chinh phục câu chữ 把, bị động 被, các loại bổ ngữ và câu phức điều kiện/nhượng bộ',
    weeksLabel: 'Tuần 27 – 44 (4.5 tháng)',
    targetWords: '+180 từ (tổng ~480+ từ)',
    recommendedHidePinyin: true,
    focusPoints: [
      'Làm chủ cấu trúc khó: câu chữ 把 (xử lý đối tượng) và câu bị động 被',
      'Sử dụng đúng bổ ngữ kết quả (完/懂/到), xu hướng (来/去) và khả năng (得/不)',
      'Nghe hiểu và duy trì hội thoại dài trong sinh hoạt, công sở và du lịch độc lập',
    ],
  },
  {
    id: 'hsk4',
    badge: 'Chặng 5 · Cầu nối HSK 4',
    title: 'Cầu nối HSK 4 — Bày tỏ quan điểm & Công việc',
    subtitle: 'Đọc đoạn văn dài không Pinyin, lập luận sắc bén bằng các cặp liên từ nâng cao',
    weeksLabel: 'Tuần 45 – 52 (2 tháng cuối năm)',
    targetWords: '+60 từ trọng tâm cầu nối',
    recommendedHidePinyin: true,
    focusPoints: [
      'Bày tỏ quan điểm, so sánh ưu nhược điểm và giải thích nguyên nhân mạch lạc',
      'Thành thạo cặp liên từ HSK 4: 不仅…而且…, 既然…就…, 尽管…还是…, 无论…都…',
      'Hoàn thành mục tiêu 1 năm: vững HSK 3+, tự tin giao tiếp và sẵn sàng thi HSK 4',
    ],
  },
];
