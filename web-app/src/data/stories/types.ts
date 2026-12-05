export type StoryGenreId =
  | 'daily'
  | 'travel'
  | 'work'
  | 'life'
  | 'mystery'
  | 'scifi'
  | 'food'
  | 'health'
  | 'culture'
  | 'nature';

export interface StoryGenreMeta {
  id: StoryGenreId;
  emoji: string;
  label: string;
  description: string;
}

export interface StoryBridge {
  en: string;
  vi: string;
}

export interface RawStoryEntry {
  genre: StoryGenreId;
  emoji: string;
  titleEn: string;
  titleVi: string;
  speakers: string[];
  introEn: string;
  introVi: string;
  outroEn: string;
  outroVi: string;
}

export interface StoryTemplate extends RawStoryEntry {
  id: string;
  number: number;
  bridges: StoryBridge[];
}

export const STORY_GENRES: StoryGenreMeta[] = [
  { id: 'daily', emoji: '☕', label: 'Đời sống', description: 'Chuyện thường ngày, quán xá & tình huống hài hước' },
  { id: 'travel', emoji: '✈️', label: 'Du lịch', description: 'Phiêu lưu, khám phá & những chuyến đi bất ngờ' },
  { id: 'work', emoji: '💼', label: 'Công sở & Học tập', description: 'Deadline, phỏng vấn, lớp học & đồng nghiệp' },
  { id: 'life', emoji: '❤️', label: 'Tình bạn & Cảm xúc', description: 'Gặp gỡ, gia đình, kỷ niệm & câu chuyện ấm áp' },
  { id: 'mystery', emoji: '🔍', label: 'Trinh thám & Bí ẩn', description: 'Manh mối kỳ lạ, bí mật & câu đố hồi hộp' },
  { id: 'scifi', emoji: '🚀', label: 'Khoa học & Tương lai', description: 'AI, robot, du hành thời gian & thế giới mới' },
  { id: 'food', emoji: '🍜', label: 'Ẩm thực', description: 'Nấu nướng, quán ngon & trải nghiệm vị giác' },
  { id: 'health', emoji: '🏃', label: 'Thể thao & Sức khỏe', description: 'Chạy bộ, gym, yoga & thói quen sống khỏe' },
  { id: 'culture', emoji: '🎬', label: 'Phim ảnh & Âm nhạc', description: 'Concert, sách hay, nghệ thuật & sáng tạo' },
  { id: 'nature', emoji: '🌿', label: 'Thiên nhiên & Chữa lành', description: 'Mưa rào, rừng thông, thú cưng & bình yên' },
];
