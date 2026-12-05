export type StoryTopicId =
  | 'Seasoning'
  | 'Kitchen Appliances'
  | 'Tech Gadgets'
  | 'Road features / street elements'
  | 'Bedroom Furniture'
  | 'Tables and Chairs'
  | 'Light'
  | 'Bags'
  | 'Bath Fixtures'
  | 'Stores / Shops'
  | 'Department'
  | 'Electric / Mechanic'
  | 'Nature / Weather & Environment'
  | 'Emotions / Personality & Relationships';

export interface StoryTopicMeta {
  id: StoryTopicId;
  emoji: string;
  labelVi: string;
  shortLabel: string;
  description: string;
}

export interface StoryBridge {
  en: string;
  vi: string;
}

export interface RawStoryEntry {
  topic: StoryTopicId;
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

export const STORY_TOPICS: StoryTopicMeta[] = [
  {
    id: 'Seasoning',
    emoji: '🧂',
    labelVi: 'Gia vị & Nước sốt',
    shortLabel: 'Seasoning',
    description: 'Nấu nướng, nêm nếm, pha nước chấm & chợ gia vị',
  },
  {
    id: 'Kitchen Appliances',
    emoji: '🍳',
    labelVi: 'Thiết bị & Dụng cụ bếp',
    shortLabel: 'Kitchen Appliances',
    description: 'Gian bếp gia đình, nồi chảo, máy móc & nấu ăn',
  },
  {
    id: 'Tech Gadgets',
    emoji: '💻',
    labelVi: 'Thiết bị Công nghệ',
    shortLabel: 'Tech Gadgets',
    description: 'Laptop, điện thoại, góc làm việc & phụ kiện công nghệ',
  },
  {
    id: 'Road features / street elements',
    emoji: '🛣️',
    labelVi: 'Đường phố & Giao thông',
    shortLabel: 'Road & Street',
    description: 'Đi đường, lái xe, ngã tư, đèn tín hiệu & phố xá',
  },
  {
    id: 'Bedroom Furniture',
    emoji: '🛏️',
    labelVi: 'Nội thất Phòng ngủ',
    shortLabel: 'Bedroom Furniture',
    description: 'Giường nệm, tủ đồ, trang trí & dọn phòng ngủ',
  },
  {
    id: 'Tables and Chairs',
    emoji: '🪑',
    labelVi: 'Bàn & Ghế',
    shortLabel: 'Tables & Chairs',
    description: 'Chọn ghế công thái học, bàn ăn, sofa & không gian ngồi',
  },
  {
    id: 'Light',
    emoji: '💡',
    labelVi: 'Ánh sáng & Đèn',
    shortLabel: 'Light',
    description: 'Đèn trang trí, đèn đường, đèn pin & ánh sáng không gian',
  },
  {
    id: 'Bags',
    emoji: '👜',
    labelVi: 'Túi xách & Ba lô',
    shortLabel: 'Bags',
    description: 'Đóng gói đồ, chọn túi đi làm, du lịch & phụ kiện mang theo',
  },
  {
    id: 'Bath Fixtures',
    emoji: '🚿',
    labelVi: 'Phòng tắm & Vệ sinh',
    shortLabel: 'Bath Fixtures',
    description: 'Sửa vòi nước, nâng cấp phòng tắm, khách sạn & chăm sóc cá nhân',
  },
  {
    id: 'Stores / Shops',
    emoji: '🏪',
    labelVi: 'Cửa hàng & Chợ',
    shortLabel: 'Stores / Shops',
    description: 'Đi siêu thị, tiệm bánh, hiệu sách & mua sắm quanh khu phố',
  },
  {
    id: 'Department',
    emoji: '🏢',
    labelVi: 'Phòng ban Doanh nghiệp',
    shortLabel: 'Department',
    description: 'Nhân sự, tài chính, marketing, R&D & phối hợp công ty',
  },
  {
    id: 'Electric / Mechanic',
    emoji: '🔧',
    labelVi: 'Điện & Cơ khí',
    shortLabel: 'Electric / Mechanic',
    description: 'Sửa chữa đồ đạc, hộp dụng cụ, xưởng cơ khí & bảo hộ',
  },
  {
    id: 'Nature / Weather & Environment',
    emoji: '🌦️',
    labelVi: 'Thời tiết & Thiên nhiên',
    shortLabel: 'Nature & Weather',
    description: 'Mưa nắng, sương mù, cảnh quan & năng lượng xanh',
  },
  {
    id: 'Emotions / Personality & Relationships',
    emoji: '❤️',
    labelVi: 'Cảm xúc & Mối quan hệ',
    shortLabel: 'Emotions & Life',
    description: 'Tâm sự, tính cách, bạn bè, gia đình & người cố vấn',
  },
];
