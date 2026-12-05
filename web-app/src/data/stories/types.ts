export type StoryDeckId = 'Comprehensible Input' | 'Verb' | 'Adjective';

export type StoryTopicId =
  // Comprehensible Input (14)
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
  | 'Emotions / Personality & Relationships'
  | 'Home & Daily Living'
  | 'Clothing & Appearance'
  | 'Food & Drinks'
  | 'Transport & Public Places'
  | 'Health, Body & Medical'
  | 'Office, Study & Personal Finance'
  // Verb (10)
  | 'Daily Actions & Routine'
  | 'Communication & Speaking'
  | 'Thinking / Learning & Decision'
  | 'Work / Business & Management'
  | 'Movement & Physical Actions'
  | 'Emotions / Social & Relationships'
  | 'Change / Growth & Process'
  | 'Problem Solving & Creation'
  | 'Finance / Shopping & Consumption'
  | 'Science / Tech & Nature'
  // Adjective (10)
  | 'Sensory / Texture & Taste'
  | 'Size / Shape & Quantity'
  | 'Time / Speed & Frequency'
  | 'Quality / Value & Condition'
  | 'Personality (Positive)'
  | 'Personality (Negative & Neutral)'
  | 'Emotions & Feelings'
  | 'Appearance & Physical'
  | 'Difficulty / Logic & Work'
  | 'Environment / Weather & Places';

export interface StoryTopicMeta {
  id: StoryTopicId;
  deck: StoryDeckId;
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
  deck: StoryDeckId;
  bridges: StoryBridge[];
}

export const STORY_TOPICS: StoryTopicMeta[] = [
  // ---- COMPREHENSIBLE INPUT (14) ----
  {
    id: 'Seasoning',
    deck: 'Comprehensible Input',
    emoji: '🧂',
    labelVi: 'Gia vị & Nước sốt',
    shortLabel: 'Seasoning',
    description: 'Nấu nướng, nêm nếm, pha nước chấm & chợ gia vị',
  },
  {
    id: 'Kitchen Appliances',
    deck: 'Comprehensible Input',
    emoji: '🍳',
    labelVi: 'Thiết bị & Dụng cụ bếp',
    shortLabel: 'Kitchen Appliances',
    description: 'Gian bếp gia đình, nồi chảo, máy móc & nấu ăn',
  },
  {
    id: 'Tech Gadgets',
    deck: 'Comprehensible Input',
    emoji: '💻',
    labelVi: 'Thiết bị Công nghệ',
    shortLabel: 'Tech Gadgets',
    description: 'Laptop, điện thoại, góc làm việc & phụ kiện công nghệ',
  },
  {
    id: 'Road features / street elements',
    deck: 'Comprehensible Input',
    emoji: '🛣️',
    labelVi: 'Đường phố & Giao thông',
    shortLabel: 'Road & Street',
    description: 'Đi đường, lái xe, ngã tư, đèn tín hiệu & phố xá',
  },
  {
    id: 'Bedroom Furniture',
    deck: 'Comprehensible Input',
    emoji: '🛏️',
    labelVi: 'Nội thất Phòng ngủ',
    shortLabel: 'Bedroom Furniture',
    description: 'Giường nệm, tủ đồ, trang trí & dọn phòng ngủ',
  },
  {
    id: 'Tables and Chairs',
    deck: 'Comprehensible Input',
    emoji: '🪑',
    labelVi: 'Bàn & Ghế',
    shortLabel: 'Tables & Chairs',
    description: 'Chọn ghế công thái học, bàn ăn, sofa & không gian ngồi',
  },
  {
    id: 'Light',
    deck: 'Comprehensible Input',
    emoji: '💡',
    labelVi: 'Ánh sáng & Đèn',
    shortLabel: 'Light',
    description: 'Đèn trang trí, đèn đường, đèn pin & ánh sáng không gian',
  },
  {
    id: 'Bags',
    deck: 'Comprehensible Input',
    emoji: '👜',
    labelVi: 'Túi xách & Ba lô',
    shortLabel: 'Bags',
    description: 'Đóng gói đồ, chọn túi đi làm, du lịch & phụ kiện mang theo',
  },
  {
    id: 'Bath Fixtures',
    deck: 'Comprehensible Input',
    emoji: '🚿',
    labelVi: 'Phòng tắm & Vệ sinh',
    shortLabel: 'Bath Fixtures',
    description: 'Sửa vòi nước, nâng cấp phòng tắm, khách sạn & chăm sóc cá nhân',
  },
  {
    id: 'Stores / Shops',
    deck: 'Comprehensible Input',
    emoji: '🏪',
    labelVi: 'Cửa hàng & Chợ',
    shortLabel: 'Stores / Shops',
    description: 'Đi siêu thị, tiệm bánh, hiệu sách & mua sắm quanh khu phố',
  },
  {
    id: 'Department',
    deck: 'Comprehensible Input',
    emoji: '🏢',
    labelVi: 'Phòng ban Doanh nghiệp',
    shortLabel: 'Department',
    description: 'Nhân sự, tài chính, marketing, R&D & phối hợp công ty',
  },
  {
    id: 'Electric / Mechanic',
    deck: 'Comprehensible Input',
    emoji: '🔧',
    labelVi: 'Điện & Cơ khí',
    shortLabel: 'Electric / Mechanic',
    description: 'Sửa chữa đồ đạc, hộp dụng cụ, xưởng cơ khí & bảo hộ',
  },
  {
    id: 'Nature / Weather & Environment',
    deck: 'Comprehensible Input',
    emoji: '🌦️',
    labelVi: 'Thời tiết & Thiên nhiên',
    shortLabel: 'Nature & Weather',
    description: 'Mưa nắng, sương mù, cảnh quan & năng lượng xanh',
  },
  {
    id: 'Emotions / Personality & Relationships',
    deck: 'Comprehensible Input',
    emoji: '❤️',
    labelVi: 'Cảm xúc & Mối quan hệ',
    shortLabel: 'Emotions & Life',
    description: 'Tâm sự, tính cách, bạn bè, gia đình & người cố vấn',
  },
  {
    id: 'Home & Daily Living',
    deck: 'Comprehensible Input',
    emoji: '🏡',
    labelVi: 'Không gian sống & Sinh hoạt',
    shortLabel: 'Home & Living',
    description: 'Phòng khách, sân vườn, dọn dẹp, giặt giũ & sửa chữa nhà',
  },
  {
    id: 'Clothing & Appearance',
    deck: 'Comprehensible Input',
    emoji: '👗',
    labelVi: 'Trang phục & Ngoại hình',
    shortLabel: 'Clothing',
    description: 'Quần áo, giày dép, phụ kiện, chất liệu vải & họa tiết',
  },
  {
    id: 'Food & Drinks',
    deck: 'Comprehensible Input',
    emoji: '🥗',
    labelVi: 'Ẩm thực & Thực phẩm',
    shortLabel: 'Food & Drinks',
    description: 'Rau củ quả, thịt hải sản, đồ uống, tráng miệng & động từ nấu nướng',
  },
  {
    id: 'Transport & Public Places',
    deck: 'Comprehensible Input',
    emoji: '✈️',
    labelVi: 'Di chuyển & Địa điểm công cộng',
    shortLabel: 'Transport & Places',
    description: 'Phương tiện, bộ phận xe, sân bay, du lịch & địa điểm công cộng',
  },
  {
    id: 'Health, Body & Medical',
    deck: 'Comprehensible Input',
    emoji: '🩺',
    labelVi: 'Sức khỏe, Cơ thể & Y tế',
    shortLabel: 'Health & Medical',
    description: 'Bộ phận cơ thể, triệu chứng bệnh, chấn thương & dụng cụ y tế',
  },
  {
    id: 'Office, Study & Personal Finance',
    deck: 'Comprehensible Input',
    emoji: '💳',
    labelVi: 'Văn phòng, Học tập & Tài chính',
    shortLabel: 'Office & Finance',
    description: 'Văn phòng phẩm, ngân hàng, tiền tệ, trường học & học tập',
  },

  // ---- VERB (10) ----
  {
    id: 'Daily Actions & Routine',
    deck: 'Verb',
    emoji: '⏰',
    labelVi: 'Hành động Thường ngày',
    shortLabel: 'Daily Routine',
    description: 'Đi làm, dọn dẹp, pha cà phê, sắp xếp & thói quen mỗi ngày',
  },
  {
    id: 'Communication & Speaking',
    deck: 'Verb',
    emoji: '🗣️',
    labelVi: 'Giao tiếp & Nói chuyện',
    shortLabel: 'Communication',
    description: 'Giải thích, thuyết phục, đàm phán, tranh luận & tóm tắt',
  },
  {
    id: 'Thinking / Learning & Decision',
    deck: 'Verb',
    emoji: '🧠',
    labelVi: 'Tư duy & Ra quyết định',
    shortLabel: 'Thinking & Learning',
    description: 'Phân tích, đánh giá, so sánh, học hỏi & lựa chọn sáng suốt',
  },
  {
    id: 'Work / Business & Management',
    deck: 'Verb',
    emoji: '📈',
    labelVi: 'Công việc & Quản lý',
    shortLabel: 'Work & Business',
    description: 'Hợp tác, phân công, triển khai dự án & mở rộng kinh doanh',
  },
  {
    id: 'Movement & Physical Actions',
    deck: 'Verb',
    emoji: '🏃',
    labelVi: 'Di chuyển & Vận động',
    shortLabel: 'Movement',
    description: 'Chạy nước rút, đi dạo, leo trèo, thể thao & hoạt động thể chất',
  },
  {
    id: 'Emotions / Social & Relationships',
    deck: 'Verb',
    emoji: '🤝',
    labelVi: 'Cảm xúc & Giao tiếp Xã hội',
    shortLabel: 'Social & Emotions',
    description: 'Ngưỡng mộ, trân trọng, gắn kết, thấu hiểu & chuyện tình bạn',
  },
  {
    id: 'Change / Growth & Process',
    deck: 'Verb',
    emoji: '🌱',
    labelVi: 'Thay đổi & Phát triển',
    shortLabel: 'Change & Growth',
    description: 'Chuyển mình, tiến hóa, phát triển mạnh, cải thiện & ổn định',
  },
  {
    id: 'Problem Solving & Creation',
    deck: 'Verb',
    emoji: '🛠️',
    labelVi: 'Giải quyết Vấn đề & Sáng tạo',
    shortLabel: 'Problem Solving',
    description: 'Phát minh, thiết kế, gỡ lỗi, chẩn đoán & chế tạo sản phẩm',
  },
  {
    id: 'Finance / Shopping & Consumption',
    deck: 'Verb',
    emoji: '💳',
    labelVi: 'Tài chính & Mua sắm',
    shortLabel: 'Finance & Shopping',
    description: 'Tích lũy, mặc cả, chi tiêu, đầu tư & quản lý ngân sách',
  },
  {
    id: 'Science / Tech & Nature',
    deck: 'Verb',
    emoji: '🔬',
    labelVi: 'Khoa học, Công nghệ & Tự nhiên',
    shortLabel: 'Science & Tech',
    description: 'Thí nghiệm, bay hơi, hấp thụ, đóng băng & hiện tượng khoa học',
  },

  // ---- ADJECTIVE (10) ----
  {
    id: 'Sensory / Texture & Taste',
    deck: 'Adjective',
    emoji: '👅',
    labelVi: 'Giác quan, Bề mặt & Vị giác',
    shortLabel: 'Sensory & Taste',
    description: 'Mùi vị, âm thanh, ánh sáng, độ mềm mịn & trải nghiệm giác quan',
  },
  {
    id: 'Size / Shape & Quantity',
    deck: 'Adjective',
    emoji: '📐',
    labelVi: 'Kích thước, Hình dáng & Số lượng',
    shortLabel: 'Size & Shape',
    description: 'Khổng lồ, nhỏ bé, rộng sâu, kiến trúc & đo đạc đồ vật',
  },
  {
    id: 'Time / Speed & Frequency',
    deck: 'Adjective',
    emoji: '⚡',
    labelVi: 'Thời gian, Tốc độ & Tần suất',
    shortLabel: 'Time & Speed',
    description: 'Nhanh chóng, đột ngột, cổ xưa, ngắn ngủi & lịch trình thường niên',
  },
  {
    id: 'Quality / Value & Condition',
    deck: 'Adjective',
    emoji: '⭐',
    labelVi: 'Chất lượng, Giá trị & Tình trạng',
    shortLabel: 'Quality & Value',
    description: 'Đánh giá sản phẩm, đồ cũ mới, độ bền & trải nghiệm dịch vụ',
  },
  {
    id: 'Personality (Positive)',
    deck: 'Adjective',
    emoji: '🌟',
    labelVi: 'Tính cách Tích cực',
    shortLabel: 'Positive Traits',
    description: 'Hào phóng, trung thực, kiên nhẫn, chăm chỉ & tự tin',
  },
  {
    id: 'Personality (Negative & Neutral)',
    deck: 'Adjective',
    emoji: '🎭',
    labelVi: 'Tính cách Tiêu cực & Trung lập',
    shortLabel: 'Complex Traits',
    description: 'Bướng bỉnh, kiêu ngạo, nóng vội, thất thường & hiểu người',
  },
  {
    id: 'Emotions & Feelings',
    deck: 'Adjective',
    emoji: '💭',
    labelVi: 'Cảm xúc & Tâm trạng',
    shortLabel: 'Emotions',
    description: 'Hồi hộp, phấn khích, nhẹ nhõm, biết ơn & phút giây cảm xúc',
  },
  {
    id: 'Appearance & Physical',
    deck: 'Adjective',
    emoji: '✨',
    labelVi: 'Ngoại hình & Diện mạo',
    shortLabel: 'Appearance',
    description: 'Thanh lịch, cuốn hút, gọn gàng, phong cách & ấn tượng đầu tiên',
  },
  {
    id: 'Difficulty / Logic & Work',
    deck: 'Adjective',
    emoji: '🧩',
    labelVi: 'Độ khó, Logic & Công việc',
    shortLabel: 'Logic & Work',
    description: 'Phức tạp, rõ ràng, khả thi, bắt buộc & phân tích bài toán',
  },
  {
    id: 'Environment / Weather & Places',
    deck: 'Adjective',
    emoji: '🏞️',
    labelVi: 'Môi trường, Thời tiết & Địa điểm',
    shortLabel: 'Weather & Places',
    description: 'Ẩm ướt, khô ráo, se lạnh, gió mát & không khí vùng miền',
  },
];
