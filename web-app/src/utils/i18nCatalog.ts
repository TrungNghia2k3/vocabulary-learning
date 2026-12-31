export type UiLang = 'vi' | 'en' | 'zh';

export interface UiLangOption {
  id: UiLang;
  shortLabel: string;
  nativeName: string;
  flag: string;
  htmlLang: string;
  apiTargetCode: string;
}

export const UI_LANG_OPTIONS: UiLangOption[] = [
  {
    id: 'vi',
    shortLabel: 'VI',
    nativeName: 'Tiếng Việt',
    flag: '🇻🇳',
    htmlLang: 'vi',
    apiTargetCode: 'vi',
  },
  {
    id: 'en',
    shortLabel: 'EN',
    nativeName: 'English',
    flag: '🇬🇧',
    htmlLang: 'en',
    apiTargetCode: 'en',
  },
  {
    id: 'zh',
    shortLabel: '中文',
    nativeName: '简体中文',
    flag: '🇨🇳',
    htmlLang: 'zh-CN',
    apiTargetCode: 'zh-CN',
  },
];

/**
 * Hand-crafted native translations for core App chrome (Navbar, 2-tier Navigation,
 * Study Bar, Dashboard, Toasts, Document Titles).
 */
export const CORE_I18N: Record<string, { vi: string; en: string; zh: string }> = {
  // Brand & Navbar
  'nav.activeDeck': {
    vi: 'Bộ từ đang chọn:',
    en: 'Active deck:',
    zh: '当前词库：',
  },
  'nav.allDecks': {
    vi: 'Tất cả bộ từ',
    en: 'All decks',
    zh: '全部词库',
  },
  'nav.overview': {
    vi: 'Tổng quan',
    en: 'Overview',
    zh: '总览',
  },
  'nav.streakDays': {
    vi: '{n} ngày',
    en: '{n}d streak',
    zh: '连续 {n} 天',
  },
  'nav.streakTitle': {
    vi: 'Chuỗi ngày học liên tiếp',
    en: 'Consecutive study days',
    zh: '连续学习天数',
  },
  'nav.language': {
    vi: 'Ngôn ngữ giao diện',
    en: 'Interface language',
    zh: '界面语言',
  },
  'nav.languageHint': {
    vi: 'Chuyển đổi toàn bộ ứng dụng sang Tiếng Việt, English hoặc 中文',
    en: 'Switch the entire app between Vietnamese, English, or Chinese',
    zh: '在越南语、英语与简体中文之间切换整个应用界面',
  },
  'nav.translating': {
    vi: 'Đang dịch...',
    en: 'Translating...',
    zh: '翻译中...',
  },
  'nav.darkModeOff': {
    vi: 'Chuyển sang chế độ sáng',
    en: 'Switch to Light Mode',
    zh: '切换到浅色模式',
  },
  'nav.darkModeOn': {
    vi: 'Chuyển sang chế độ tối',
    en: 'Switch to Dark Mode',
    zh: '切换到深色模式',
  },
  'nav.tetOff': {
    vi: 'Đang bật giao diện Tết Nguyên Đán 🏮 — Bấm để tắt',
    en: 'Lunar New Year (Tết) theme ON — Click to turn off',
    zh: '春节主题已开启 🏮 — 点击关闭',
  },
  'nav.tetOn': {
    vi: 'Bật giao diện Tết Nguyên Đán 🏮',
    en: 'Enable Lunar New Year (Tết) Theme 🏮',
    zh: '开启春节主题 🏮',
  },
  'nav.tetGreeting': {
    vi: '🌸 Chúc Mừng Năm Mới',
    en: '🌸 Happy Lunar New Year',
    zh: '🌸 新春快乐',
  },
  'nav.tetLabel': {
    vi: 'Tết',
    en: 'Tết',
    zh: '春节',
  },
  'nav.deviceVoice': {
    vi: 'Thiết bị',
    en: 'Device',
    zh: '本机语音',
  },
  'nav.deckPrefix': {
    vi: 'Bộ từ:',
    en: 'Deck:',
    zh: '词库：',
  },
  'nav.topicPrefix': {
    vi: 'Chủ đề:',
    en: 'Topic:',
    zh: '主题：',
  },
  'nav.allShort': {
    vi: 'Tất cả',
    en: 'All',
    zh: '全部',
  },

  // Tier 1 Nav Groups
  'group.dashboard': { vi: 'Tổng quan', en: 'Dashboard', zh: '总览' },
  'group.vocab': { vi: 'Từ vựng', en: 'Vocabulary', zh: '英语词汇' },
  'group.media': { vi: 'Giải trí & Media', en: 'Media & Fun', zh: '影音阅读' },
  'group.ielts': { vi: 'IELTS', en: 'IELTS', zh: '雅思 IELTS' },
  'group.grammar': { vi: 'Ngữ pháp', en: 'Grammar', zh: '语法搭配' },
  'group.chinese': { vi: 'Tiếng Trung', en: 'Chinese', zh: '中文学习' },
  'group.ai': { vi: 'Kiến thức AI', en: 'AI & Python', zh: 'AI 与编程' },

  // Tier 2 Nav Sub-tabs
  'tab.dashboard': { vi: 'Tổng quan', en: 'Overview', zh: '总览' },
  'tab.today': { vi: 'Hôm nay', en: 'Today', zh: '今日新词' },
  'tab.browse': { vi: 'Duyệt từ', en: 'Browse', zh: '浏览词库' },
  'tab.flashcard': { vi: 'Flashcard', en: 'Flashcards', zh: '闪卡' },
  'tab.games': { vi: 'Mini-Game', en: 'Mini-Games', zh: '小游戏' },
  'tab.image-quiz': { vi: 'Đoán ảnh', en: 'Image Quiz', zh: '看图猜词' },
  'tab.quiz': { vi: 'Trắc nghiệm', en: 'Quiz', zh: '选择题' },
  'tab.syn-ant-quiz': { vi: 'Đồng / Trái nghĩa', en: 'Syn / Ant', zh: '同/反义词' },
  'tab.spelling': { vi: 'Luyện gõ', en: 'Spelling', zh: '拼写练习' },
  'tab.gallery': { vi: 'Phòng tranh', en: 'Art Gallery', zh: '名画画廊' },
  'tab.lyrics': { vi: 'Lyrics', en: 'Lyrics', zh: '歌词学习' },
  'tab.news': { vi: 'Đọc báo', en: 'News', zh: '双语新闻' },
  'tab.books': { vi: 'Đọc sách', en: 'Books', zh: '英文原著' },
  'tab.video': { vi: 'Video Studio', en: 'Video Studio', zh: '视频精听' },
  'tab.ielts-task1': { vi: 'Task 1', en: 'Task 1', zh: '小作文 Task 1' },
  'tab.ielts-task2': { vi: 'Task 2', en: 'Task 2', zh: '大作文 Task 2' },
  'tab.ielts-speaking': { vi: 'Speaking', en: 'Speaking', zh: '雅思口语' },
  'tab.prepositions': { vi: 'Giới từ', en: 'Prepositions', zh: '介词' },
  'tab.phrasal-verbs': { vi: 'Phrasal Verbs', en: 'Phrasal Verbs', zh: '短语动词' },
  'tab.idioms': { vi: 'Idioms', en: 'Idioms', zh: '习语' },
  'tab.collocations': { vi: 'Collocations', en: 'Collocations', zh: '固定搭配' },
  'tab.quantifiers': { vi: 'Lượng từ', en: 'Quantifiers', zh: '量词' },
  'tab.chinese-roadmap': { vi: 'Lộ trình 1 năm', en: '1-Year Roadmap', zh: '一年路线图' },
  'tab.pinyin': { vi: 'Pinyin Audio', en: 'Pinyin Audio', zh: '拼音发音表' },
  'tab.chinese-radicals': { vi: 'Nét & Bộ thủ', en: 'Strokes & Radicals', zh: '笔画与部首' },
  'tab.chinese-hsk': { vi: 'HSK 1–4', en: 'HSK 1–4', zh: 'HSK 1–4 词汇' },
  'tab.ai-hub': { vi: 'Khái niệm AI', en: 'AI & ML Concepts', zh: 'AI 与机器学习' },
  'tab.ai-engineering': { vi: 'AI Engineering', en: 'AI Engineering', zh: 'AI 工程路线' },
  'tab.python-hub': { vi: 'Python & Gõ Code', en: 'Python & Code Typing', zh: 'Python 代码打字' },
  'tab.pandas-hub': { vi: 'Học Pandas', en: 'Learn Pandas', zh: 'Pandas 教程' },

  // Document title & Toast
  'app.docTitleHome': {
    vi: 'VocabStudio — Học Từ Vựng Tiếng Anh, IELTS, Tiếng Trung & AI',
    en: 'VocabStudio — English Vocabulary, IELTS, Chinese & AI Studio',
    zh: 'VocabStudio — 英语词汇、雅思、中文与 AI 学习平台',
  },
  'toast.unlocked': {
    vi: '🎉 Mở khóa kiệt tác mới ({xp} XP)!',
    en: '🎉 New Masterpiece Unlocked ({xp} XP)!',
    zh: '🎉 解锁新珍藏名作 ({xp} XP)！',
  },
  'toast.viewGallery': {
    vi: 'Ngắm trong Phòng tranh →',
    en: 'View in Gallery →',
    zh: '前往画廊欣赏 →',
  },
  'toast.later': {
    vi: 'Để sau',
    en: 'Later',
    zh: '稍后再看',
  },
};

/**
 * High-frequency exact Vietnamese -> English & Simplified Chinese UI phrase dictionary
 * for instant 0ms translation across all 34 views in the app.
 */
export const EXACT_PHRASE_DICT: Record<string, { en: string; zh: string }> = {
  // Common Actions & Navigation
  'Tổng quan': { en: 'Overview', zh: '总览' },
  'Tất cả': { en: 'All', zh: '全部' },
  'Tất cả bộ từ': { en: 'All decks', zh: '全部词库' },
  'Tất cả chủ đề': { en: 'All topics', zh: '全部主题' },
  'Tất cả mọi chủ đề': { en: 'All topics', zh: '全部主题' },
  'Mọi cấp độ': { en: 'All levels', zh: '全部级别' },
  'Cơ bản': { en: 'Beginner', zh: '基础' },
  'Trung cấp': { en: 'Intermediate', zh: '中级' },
  'Trung bình': { en: 'Medium', zh: '中等' },
  'Nâng cao': { en: 'Advanced', zh: '高级' },
  'Hiện đại': { en: 'Modern', zh: '现代' },
  'Thực hành': { en: 'Practice', zh: '实战' },
  'Thực chiến AI': { en: 'AI Practical', zh: 'AI 实战' },
  'Mở rộng AI': { en: 'AI Extension', zh: 'AI 拓展' },
  'Mới': { en: 'New', zh: '新' },
  'Trước': { en: 'Prev', zh: '上一项' },
  'Tiếp': { en: 'Next', zh: '下一项' },
  'Tiếp theo': { en: 'Next', zh: '下一个' },
  'Quay lại': { en: 'Back', zh: '返回' },
  'Đóng': { en: 'Close', zh: '关闭' },
  'Mở': { en: 'Open', zh: '打开' },
  'Lưu': { en: 'Save', zh: '保存' },
  'Hủy': { en: 'Cancel', zh: '取消' },
  'Xóa': { en: 'Delete', zh: '删除' },
  'Làm lại': { en: 'Restart', zh: '重来' },
  'Thử lại': { en: 'Try again', zh: '重试' },
  'Bỏ qua': { en: 'Skip', zh: '跳过' },
  'Kiểm tra': { en: 'Check', zh: '检查' },
  'Kiểm tra (Enter)': { en: 'Check (Enter)', zh: '检查 (Enter)' },
  'Bắt đầu': { en: 'Start', zh: '开始' },
  'Bắt đầu học': { en: 'Start Learning', zh: '开始学习' },
  'Bắt đầu ngay': { en: 'Start Now', zh: '立即开始' },
  'Tiếp tục': { en: 'Continue', zh: '继续' },
  'Hoàn thành': { en: 'Completed', zh: '已完成' },
  'Đã hoàn thành': { en: 'Completed', zh: '已完成' },
  'Ngẫu nhiên': { en: 'Random', zh: '随机' },
  'Xáo trộn': { en: 'Shuffle', zh: '打乱顺序' },
  'Lọc': { en: 'Filter', zh: '筛选' },
  'Tìm kiếm': { en: 'Search', zh: '搜索' },
  'Phóng to': { en: 'Zoom in', zh: '放大' },
  'Thu nhỏ': { en: 'Zoom out', zh: '缩小' },
  'Sao chép': { en: 'Copy', zh: '复制' },
  'Copy': { en: 'Copy', zh: '复制' },
  'Copy code': { en: 'Copy code', zh: '复制代码' },
  'Đã copy': { en: 'Copied', zh: '已复制' },
  'Đã sao chép': { en: 'Copied', zh: '已复制' },
  'Nghe': { en: 'Listen', zh: '听发音' },
  'Nghe phát âm': { en: 'Listen', zh: '听发音' },
  'Nghe câu này': { en: 'Listen to sentence', zh: '朗读此句' },
  'Dừng đọc': { en: 'Stop audio', zh: '停止朗读' },
  'Để sau': { en: 'Later', zh: '稍后' },
  'Xem chi tiết': { en: 'View details', zh: '查看详情' },
  'Xem thêm': { en: 'Show more', zh: '查看更多' },
  'Thu gọn': { en: 'Collapse', zh: '收起' },
  'Mở rộng': { en: 'Expand', zh: '展开' },
  'Đáp án': { en: 'Answer', zh: '答案' },
  'Gợi ý': { en: 'Hint', zh: '提示' },
  'Giải thích': { en: 'Explanation', zh: '解析' },
  'Giải thích:': { en: 'Explanation:', zh: '解析：' },
  'Ví dụ': { en: 'Example', zh: '例句' },
  'Ví dụ:': { en: 'Example:', zh: '例句：' },
  'Mẹo nhớ': { en: 'Memory tip', zh: '记忆技巧' },
  'Mẹo nhớ:': { en: 'Memory tip:', zh: '记忆技巧：' },
  'Nghĩa': { en: 'Meaning', zh: '释义' },
  'Nghĩa tiếng Việt': { en: 'Vietnamese Meaning', zh: '越南语释义' },
  'NGHĨA TIẾNG VIỆT': { en: 'VIETNAMESE MEANING', zh: '越南语释义' },
  'Từ vựng': { en: 'Vocabulary', zh: '词汇' },
  'Bộ từ:': { en: 'Deck:', zh: '词库：' },
  'Chủ đề:': { en: 'Topic:', zh: '主题：' },
  'Đã thuộc': { en: 'Learned', zh: '已掌握' },
  'Chưa thuộc': { en: 'Not learned', zh: '未掌握' },
  'Đánh dấu đã học': { en: 'Mark as learned', zh: '标记已掌握' },
  'Đánh dấu đã hiểu': { en: 'Mark as understood', zh: '标记已理解' },
  'Đã nắm vững': { en: 'Mastered', zh: '已掌握' },
  'Chỉ hiện chưa hiểu': { en: 'Unmastered only', zh: '仅显示未掌握' },
  'Đang lọc: Chưa gõ': { en: 'Filter: Untyped', zh: '筛选：未练习' },
  'Từ tiếp theo': { en: 'Next word', zh: '下一个词' },
  'Câu tiếp theo': { en: 'Next question', zh: '下一题' },
  'Câu tiếp theo →': { en: 'Next question →', zh: '下一题 →' },
  'Bài tiếp theo': { en: 'Next lesson', zh: '下一题' },
  'Bài tiếp theo (Enter)': { en: 'Next drill (Enter)', zh: '下一题 (Enter)' },
  'Xem tổng kết →': { en: 'View Summary →', zh: '查看总结 →' },
  'Làm lại bộ câu hỏi': { en: 'Restart Quiz', zh: '重新测验' },

  // Dashboard & Modes
  'Flashcard 3D': { en: '3D Flashcards', zh: '3D 闪卡' },
  'What is it? (Đoán ảnh)': { en: 'What is it? (Image Quiz)', zh: '看图猜词' },
  'Quiz Trắc nghiệm': { en: 'Multiple-Choice Quiz', zh: '选择题测验' },
  'Quiz Đồng / Trái nghĩa': { en: 'Synonym / Antonym Quiz', zh: '同义词/反义词测验' },
  'Duyệt & Tra từ vựng': { en: 'Browse & Lookup', zh: '浏览与查词' },
  'Luyện gõ chính tả': { en: 'Spelling Practice', zh: '拼写训练' },
  'Từ mới hôm nay': { en: 'Today’s New Words', zh: '今日新词' },
  'Tiến độ học tập': { en: 'Learning Progress', zh: '学习进度' },
  'Điểm cao nhất': { en: 'High Score', zh: '最高分' },
  'Chuỗi học tập': { en: 'Study Streak', zh: '学习连胜' },
  'Kho từ vựng': { en: 'Vocabulary Bank', zh: '词汇库' },
  'Bộ từ vựng đang học': { en: 'Active Study Decks', zh: '当前学习词库' },
  'Chế độ luyện từ vựng': { en: 'Vocabulary Study Modes', zh: '词汇学习模式' },
  'IELTS, Media & Kỹ năng mở rộng': { en: 'IELTS, Media & Extended Skills', zh: '雅思、影音与拓展技能' },
  'Sổ từ vựng': { en: 'Wordbook', zh: '生词本' },
  'Đọc báo song ngữ': { en: 'Bilingual News Reader', zh: '双语新闻阅读' },
  'Đọc sách song ngữ': { en: 'Bilingual Book Studio', zh: '双语原著阅读' },
  'Nghe nhạc học từ': { en: 'Learn via Song Lyrics', zh: '听歌学英语' },

  // IELTS Task 1 & Task 2 & Essay Typing
  'Phân tích cấu trúc': { en: 'Structure Breakdown', zh: '结构精析' },
  'Bài mẫu hoàn chỉnh': { en: 'Full Model Essay', zh: '完整范文' },
  'Luyện gõ Essay': { en: 'Essay Typing Drill', zh: '范文打字背诵' },
  'Tự viết theo ảnh': { en: 'Write from Visual', zh: '看图自主写作' },
  'Tự viết bài luận': { en: 'Write Your Essay', zh: '自主写作练习' },
  '50/50': { en: '50/50', zh: '50/50' },
  'Ảnh lớn': { en: 'Large Visual', zh: '大图模式' },
  'Toàn ngang': { en: 'Full Width', zh: '全宽模式' },
  'Chế độ nhớ:': { en: 'Memory mode:', zh: '记忆模式：' },
  'Nhìn mẫu gõ theo': { en: 'Visible Guide', zh: '对照输入' },
  'Gợi ý chữ đầu': { en: 'First-Letter Hint', zh: '首字母提示' },
  'Gợi ý khung cú pháp': { en: 'Syntax Skeleton', zh: '语法骨架提示' },
  'Ẩn chữ tự nhớ': { en: 'Blind Recall', zh: '盲打记忆' },
  'Ẩn code tự nhớ': { en: 'Blind Code Recall', zh: '隐藏代码盲打' },
  'Bỏ qua viết hoa & dấu câu': { en: 'Ignore case & punctuation', zh: '忽略大小写与标点' },
  'Tự đọc câu mới': { en: 'Auto-read new sentence', zh: '自动朗读新句' },
  'Tự thụt lề khi nhấn Enter': { en: 'Auto-indent on Enter', zh: '回车自动缩进' },
  'Xem trộm code': { en: 'Peek code', zh: '偷看代码' },
  'Ẩn lại': { en: 'Hide again', zh: '重新隐藏' },
  'Bài mẫu': { en: 'Model Essay', zh: '范文' },
  'Kho đề': { en: 'Prompt Bank', zh: '题库' },
  'Dàn ý': { en: 'Outline', zh: '大纲' },
  'Cụm từ ăn điểm': { en: 'High-Band Phrases', zh: '高分表达' },
  'Từ vựng chủ đề': { en: 'Topic Vocabulary', zh: '主题词汇' },
  'Khung bài mẫu': { en: 'Essay Template', zh: '写作模板' },
  'Tất cả dạng đề': { en: 'All Question Types', zh: '全部题型' },
  'Tất cả dạng bài': { en: 'All Chart Types', zh: '全部图表类型' },

  // Mini-Games & Gallery
  'Mưa Từ Vựng': { en: 'Vocab Rain', zh: '词汇雨' },
  'Wordle & Ghép Mảnh Từ': { en: 'Wordle & Word Builder', zh: 'Wordle 与拼词' },
  'Nối Cặp Từ': { en: 'Word Match Blitz', zh: '单词连连看' },
  'Truyện Ngắn Cài Từ': { en: 'Cloze Short Stories', zh: '情景填词短文' },
  'Lộ trình tự động': { en: 'Smart SRS Schedule', zh: '智能间隔复习' },
  'Phòng tranh kiệt tác': { en: 'Fine Art Gallery', zh: '世界名画画廊' },
  'Danh thủ huyền thoại': { en: 'Football Legends', zh: '传奇球星画廊' },
  'Đã mở khóa': { en: 'Unlocked', zh: '已解锁' },
  'Chưa mở khóa': { en: 'Locked', zh: '未解锁' },

  // Sync & Voice Popovers in Navbar
  'Đồng bộ': { en: 'Sync', zh: '同步' },
  'Đang đồng bộ...': { en: 'Syncing...', zh: '同步中...' },
  'Đã đồng bộ': { en: 'Synced', zh: '已同步' },
  'Đồng bộ ngay': { en: 'Sync Now', zh: '立即同步' },
  'Giọng đọc': { en: 'Voice', zh: '语音' },
  'Chọn giọng đọc tiếng Anh': { en: 'Select English Voice', zh: '选择英语朗读语音' },
  'Nghe thử': { en: 'Preview', zh: '试听' },
  'Dừng': { en: 'Stop', zh: '停止' },

  // Chinese Learning Section
  'Lộ trình học tiếng Trung 1 năm': { en: '1-Year Chinese Learning Roadmap', zh: '一年中文学习路线图' },
  'Bảng Pinyin có phát âm': { en: 'Interactive Pinyin Audio Chart', zh: '互动拼音发音表' },
  'Nét cơ bản & Bộ thủ chữ Hán': { en: 'Basic Strokes & Chinese Radicals', zh: '汉字基本笔画与部首' },
  'Giản thể': { en: 'Simplified', zh: '简体中文' },
  'Thanh mẫu': { en: 'Initials', zh: '声母' },
  'Vận mẫu': { en: 'Finals', zh: '韵母' },
  'Thanh điệu': { en: 'Tones', zh: '声调' },
  'Bộ thủ': { en: 'Radicals', zh: '部首' },

  // AI, Pandas & Python Hubs
  '36 Khái niệm (7 Tầng)': { en: '36 Concepts (7 Layers)', zh: '36 个核心概念（7 层）' },
  'Tiến độ hiểu lý thuyết': { en: 'Theory Mastery', zh: '理论掌握进度' },
  'Tiến độ thực hành 7 Tầng': { en: '7-Layer Hands-On Progress', zh: '7 层实战练习进度' },
  'Xem 4 bài thực hành & Code →': { en: 'Open 4 Labs & Code →', zh: '查看 4 个实战练习与代码 →' },
  'Mở 4 Labs & Code →': { en: 'Open 4 Labs & Code →', zh: '打开 4 个实战与代码 →' },
  'Luyện gõ Code Python/NumPy': { en: 'Practice Python/NumPy Typing', zh: 'Python/NumPy 代码打字练习' },
  'Mở Khóa Học Pandas': { en: 'Open Pandas Course', zh: '打开 Pandas 实战课程' },
  'Khởi động (15–30p)': { en: 'Warm-up (15–30m)', zh: '入门热身 (15–30分钟)' },
  'Thực chiến (1–2h)': { en: 'Hands-on (1–2h)', zh: '实战进阶 (1–2小时)' },
  'Dự án Mini': { en: 'Mini-Project', zh: '实战迷你项目' },
  'Sơ đồ Lộ trình 7 Tầng': { en: '7-Layer AI Roadmap', zh: '7 层 AI 路线图' },
  'Quiz Kiểm tra Hiểu biết': { en: 'Knowledge Check Quiz', zh: '概念理解测验' },
  'Tiến độ hiểu bản chất': { en: 'Concept Mastery', zh: '概念掌握进度' },
  'Mở video 27 phút trong Video Studio': { en: 'Open 27-min video in Video Studio', zh: '在视频精听中打开 27 分钟课程' },
  'Khóa AI For Everyone (35 bài)': { en: 'AI For Everyone Course (35 lessons)', zh: 'AI For Everyone 课程（35 讲）' },
  '10 Khái niệm & Code': { en: '10 Concepts & Code', zh: '10 大概念与代码' },
  'Quy trình học (14 ngày)': { en: '14-Day Study Plan', zh: '14 天学习路线' },
  'Cheat Sheet Tra cứu': { en: 'Quick Cheat Sheet', zh: '速查手册' },
  'Mở video Pandas trong Video Studio': { en: 'Open Pandas video in Video Studio', zh: '在视频精听中打开 Pandas 课程' },
  'YouTube gốc (1 giờ)': { en: 'Original YouTube (1 hr)', zh: 'YouTube 原视频（1 小时）' },
  'Liên kết: 36 Khái niệm AI & ML': { en: 'Link: 36 AI & ML Concepts', zh: '关联：36 个 AI 与机器学习概念' },
  'Khái niệm đã hiểu': { en: 'Concepts mastered', zh: '已掌握概念' },
  'Tiến độ quy trình 14 ngày': { en: '14-day roadmap progress', zh: '14 天路线进度' },
  'Giải thích bản chất': { en: 'Core Explanation', zh: '核心原理解析' },
  'Liên tưởng với Excel / Đời thực': { en: 'Excel / Real-life Analogy', zh: 'Excel / 现实类比' },
  'Lỗi người mới hay mắc': { en: 'Common Beginner Pitfalls', zh: '新手常见坑点' },
  'Cú pháp cần nhớ ở chương này': { en: 'Key Syntax to Remember', zh: '本章必记语法' },
  'Kết quả minh họa (Output)': { en: 'Sample Output', zh: '运行结果示例' },
  'Thuật ngữ tiếng Anh (bấm nghe):': { en: 'English Terms (click to hear):', zh: '英语术语（点击听发音）：' },
  '⌨️ Luyện gõ Code & Nhớ Khái niệm': { en: '⌨️ Code Typing & Concept Recall', zh: '⌨️ 代码打字与概念巩固' },
  '📚 Thư viện Nền tảng (40 bài)': { en: '📚 Foundation Library (40 drills)', zh: '📚 基础语法库（40 题）' },
  'Mở Thẻ Giải phẫu & Ôn tập': { en: 'Open Syntax & Concept Card', zh: '打开语法拆解与概念复盘' },
  'Đóng (Esc)': { en: 'Close (Esc)', zh: '关闭 (Esc)' },
  'Làm lại (R)': { en: 'Restart (R)', zh: '重练 (R)' },
  'Làm lại (Alt+R)': { en: 'Restart (Alt+R)', zh: '重练 (Alt+R)' },
  'Độ phủ kho bài tập': { en: 'Drill Bank Coverage', zh: '题库覆盖进度' },
  'Hôm nay': { en: 'Today', zh: '今日' },
  'Tổng lượt gõ': { en: 'Total reps', zh: '累计练习' },
  'Luyện gõ ngay': { en: 'Practice typing', zh: '立即打字练习' },
  'Vào gõ ngay': { en: 'Start typing', zh: '开始练习' },
  'Gõ ôn thêm': { en: 'Practice again', zh: '再练一遍' },
  'Gõ lại (Ẩn code tự nhớ)': { en: 'Replay (Blind Recall)', zh: '隐藏代码再练一次' },
  'Khóa Pandas 14 ngày': { en: '14-Day Pandas Course', zh: 'Pandas 14 天教程' },
  'Lộ trình AI Engineering 12 Tháng': { en: '12-Month AI Engineering Roadmap', zh: 'AI 工程 12 个月路线图' },
  'Luyện gõ 180 bài Code AI Engineering →': { en: 'Practice 180 AI Engineering Drills →', zh: '练习 180 道 AI 工程代码题 →' },
  '🗺️ Lộ trình 4 Quý (12 Tháng)': { en: '🗺️ 4-Quarter Roadmap (12 Months)', zh: '🗺️ 4 季度路线图（12 个月）' },
  '🏗️ 4 Dự án Portfolio Production': { en: '🏗️ 4 Production Portfolio Projects', zh: '🏗️ 4 个生产级作品集项目' },
  '⚔️ Bản đồ Quyết định Kiến trúc': { en: '⚔️ Architecture Decision Playbook', zh: '⚔️ 架构选型决策手册' },
  'Xem Kiến trúc Dự án →': { en: 'View Project Blueprint →', zh: '查看项目架构 →' },
  '36 Khái niệm AI & ML': { en: '36 AI & ML Concepts', zh: '36 个 AI 与 ML 概念' },
  'Kết quả khi chạy code (Output)': { en: 'Code Output', zh: '代码输出结果' },
  'Giải phẫu từng mảnh cú pháp': { en: 'Syntax Breakdown', zh: '逐项语法拆解' },
  '1. Bản chất kiến thức vừa luyện': { en: '1. Core Concept Recap', zh: '1. 核心知识点复盘' },
  '2. Ứng dụng thực tế trong hành trình AI / Data': { en: '2. Real-World AI / Data Application', zh: '2. AI 与数据实战应用' },
  '3. Mẹo nhớ lâu & Bẫy hay sai': { en: '3. Memory Tip & Common Pitfall', zh: '3. 记忆技巧与避坑指南' },
  'Ôn lại cho nhớ lâu': { en: 'Spaced Review', zh: '间隔复习' },
  'Bài mới tiếp theo': { en: 'Next New Drill', zh: '下一个新练习' },
  '✓ Đã hoàn thành hôm nay': { en: '✓ Completed Today', zh: '✓ 今日已完成' },
  'Chưa luyện lần nào': { en: 'Not practiced yet', zh: '尚未练习' },
  'Tab = 4 spaces · Bấm trực tiếp vào khung dưới để gõ': {
    en: 'Tab = 4 spaces · Click box below to start typing',
    zh: 'Tab = 4 空格 · 点击下方输入框开始打字',
  },
  'Khung gõ code (đã tắt Copy/Paste để luyện trí nhớ cơ bắp)': {
    en: 'Code input (Copy/Paste disabled for real muscle memory)',
    zh: '代码输入框（已禁用复制粘贴以强化肌肉记忆）',
  },
};

/**
 * Dynamic regex pattern rules for parameterized Vietnamese UI strings (0ms instant translation).
 */
export const PATTERN_RULES: Array<{
  regex: RegExp;
  en: (...args: string[]) => string;
  zh: (...args: string[]) => string;
}> = [
  {
    regex: /^(\d+)\s*ngày$/i,
    en: (_, n) => `${n} days`,
    zh: (_, n) => `${n} 天`,
  },
  {
    regex: /^(\d+)\s*từ$/i,
    en: (_, n) => `${n} words`,
    zh: (_, n) => `${n} 词`,
  },
  {
    regex: /^(\d+)\s*thẻ$/i,
    en: (_, n) => `${n} cards`,
    zh: (_, n) => `${n} 张卡片`,
  },
  {
    regex: /^(\d+)\s*ảnh$/i,
    en: (_, n) => `${n} images`,
    zh: (_, n) => `${n} 张图`,
  },
  {
    regex: /^(\d+)\s*lần$/i,
    en: (_, n) => `${n} reps`,
    zh: (_, n) => `${n} 次`,
  },
  {
    regex: /^(\d+)\s*bài$/i,
    en: (_, n) => `${n} lessons`,
    zh: (_, n) => `${n} 篇`,
  },
  {
    regex: /^(\d+)\s*từ có dữ liệu$/i,
    en: (_, n) => `${n} words ready`,
    zh: (_, n) => `${n} 个可用词`,
  },
  {
    regex: /^(\d+)\s*bài mẫu$/i,
    en: (_, n) => `${n} models`,
    zh: (_, n) => `${n} 篇范文`,
  },
  {
    regex: /^(\d+)\s*phần dàn ý$/i,
    en: (_, n) => `${n} outline parts`,
    zh: (_, n) => `${n} 段大纲`,
  },
  {
    regex: /^~?(\d+)\s*từ\s*\(Bài mẫu\s*(.+)\)$/i,
    en: (_, n, band) => `~${n} words (Model ${band})`,
    zh: (_, n, band) => `约 ${n} 词（范文 ${band}）`,
  },
  {
    regex: /^(\d+)\s*\/\s*(\d+)\s*câu$/i,
    en: (_, a, b) => `${a}/${b} sentences`,
    zh: (_, a, b) => `${a}/${b} 句`,
  },
  {
    regex: /^(\d+)\s*\/\s*(\d+)\s*bài$/i,
    en: (_, a, b) => `${a}/${b} drills`,
    zh: (_, a, b) => `${a}/${b} 题`,
  },
  {
    regex: /^(\d+)\s*\/\s*(\d+)\s*hoàn thành$/i,
    en: (_, a, b) => `${a}/${b} done`,
    zh: (_, a, b) => `已完成 ${a}/${b}`,
  },
  {
    regex: /^Câu\s*(\d+)\s*\/\s*(\d+)$/i,
    en: (_, a, b) => `Item ${a} / ${b}`,
    zh: (_, a, b) => `第 ${a} / ${b} 句`,
  },
  {
    regex: /^Bài\s*(\d+)\s*\/\s*(\d+)$/i,
    en: (_, a, b) => `Drill ${a}/${b}`,
    zh: (_, a, b) => `第 ${a}/${b} 题`,
  },
  {
    regex: /^Nhiệm vụ\s*(\d+)\s*\/\s*(\d+)$/i,
    en: (_, a, b) => `Task ${a}/${b}`,
    zh: (_, a, b) => `任务 ${a}/${b}`,
  },
  {
    regex: /^Chính xác\s*(\d+)%$/i,
    en: (_, n) => `Accuracy ${n}%`,
    zh: (_, n) => `准确率 ${n}%`,
  },
  {
    regex: /^Đã gõ\s*(\d+)\s*lần$/i,
    en: (_, n) => `Typed ${n}×`,
    zh: (_, n) => `已练 ${n} 次`,
  },
  {
    regex: /^Đã gõ\s*(\d+)×$/i,
    en: (_, n) => `Typed ${n}×`,
    zh: (_, n) => `已练 ${n} 次`,
  },
  {
    regex: /^Tất cả\s*\((\d+)\)$/i,
    en: (_, n) => `All (${n})`,
    zh: (_, n) => `全部 (${n})`,
  },
  {
    regex: /^Tất cả\s*(\d+)\s*Tầng\s*\((\d+)\)$/i,
    en: (_, l, n) => `All ${l} Layers (${n})`,
    zh: (_, l, n) => `全部 ${l} 层 (${n})`,
  },
  {
    regex: /^Tất cả\s*(\d+)\s*phần\s*\((\d+)\)$/i,
    en: (_, p, n) => `All ${p} Tracks (${n})`,
    zh: (_, p, n) => `全部 ${p} 部分 (${n})`,
  },
  {
    regex: /^Hiện\s*(\d+)\s*bài$/i,
    en: (_, n) => `Showing ${n} drills`,
    zh: (_, n) => `显示 ${n} 题`,
  },
  {
    regex: /^Hôm nay:\s*(\d+)\/(\d+)\s*bài$/i,
    en: (_, a, b) => `Today: ${a}/${b} drills`,
    zh: (_, a, b) => `今日：${a}/${b} 题`,
  },
  {
    regex: /^🗓️\s*Combo\s*5\s*bài\s*hôm\s*nay\s*\((\d+)\/5\)$/i,
    en: (_, a) => `🗓️ Today’s 5-Drill Combo (${a}/5)`,
    zh: (_, a) => `🗓️ 今日 5 题组合 (${a}/5)`,
  },
  {
    regex: /^📚\s*Thư viện Nền tảng\s*\((\d+)\s*bài\)$/i,
    en: (_, n) => `📚 Foundation Library (${n} drills)`,
    zh: (_, n) => `📚 基础语法库（${n} 题）`,
  },
  {
    regex: /^Mọi chủ đề\s*\((\d+)\s*chủ đề\)$/i,
    en: (_, n) => `All Topics (${n} topics)`,
    zh: (_, n) => `全部主题（${n} 个主题）`,
  },
  {
    regex: /^Luyện gõ\s*(\d+)\s*bài Code AI Engineering\s*→$/i,
    en: (_, n) => `Practice ${n} AI Engineering Drills →`,
    zh: (_, n) => `练习 ${n} 道 AI 工程代码题 →`,
  },
  {
    regex: /^Thực hành 7 Tầng\s*\((\d+)\s*Labs\)$/i,
    en: (_, n) => `7-Layer Hands-On (${n} Labs)`,
    zh: (_, n) => `7 层实战练习 (${n} 项)`,
  },
  {
    regex: /^Tất cả 7 Tầng\s*\((\d+)\s*labs\)$/i,
    en: (_, n) => `All 7 Layers (${n} labs)`,
    zh: (_, n) => `全部 7 层 (${n} 项实战)`,
  },
  {
    regex: /^Quiz\s*Thực\s*hành\s*\((\d+)\)$/i,
    en: (_, n) => `Practice Quiz (${n})`,
    zh: (_, n) => `实战测验 (${n})`,
  },
  {
    regex: /^Chương\s*(\d+)$/i,
    en: (_, n) => `Chapter ${n}`,
    zh: (_, n) => `第 ${n} 章`,
  },
  {
    regex: /^Chặng\s*(\d+)$/i,
    en: (_, n) => `Stage ${n}`,
    zh: (_, n) => `第 ${n} 阶段`,
  },
  {
    regex: /^Tầng\s*(\d+)$/i,
    en: (_, n) => `Layer ${n}`,
    zh: (_, n) => `第 ${n} 层`,
  },
  {
    regex: /^Tuần\s*(\d+)$/i,
    en: (_, n) => `Week ${n}`,
    zh: (_, n) => `第 ${n} 周`,
  },
  {
    regex: /^Phần\s*(\d+)\s*·\s*(.+)$/i,
    en: (_, n, rest) => `Part ${n} · ${rest}`,
    zh: (_, n, rest) => `第 ${n} 部分 · ${rest}`,
  },
  {
    regex: /^Nhóm\s*(\d+)\s*·\s*(.+)$/i,
    en: (_, n, rest) => `Group ${n} · ${rest}`,
    zh: (_, n, rest) => `第 ${n} 组 · ${rest}`,
  },
  {
    regex: /^Đã gõ\s*(\d+)\s*lần\s*·\s*Chuẩn\s*(\d+)%$/i,
    en: (_, n, acc) => `Typed ${n}× · Best ${acc}%`,
    zh: (_, n, acc) => `已练 ${n} 次 · 最高 ${acc}%`,
  },
];

export function translateCoreKey(
  key: string,
  lang: UiLang,
  vars?: Record<string, string | number>
): string {
  const entry = CORE_I18N[key];
  let out = entry ? entry[lang] : key;
  if (vars) {
    for (const [k, v] of Object.entries(vars)) {
      out = out.replace(new RegExp(`\\{${k}\\}`, 'g'), String(v));
    }
  }
  return out;
}

/**
 * Instant 0ms lookup against our curated exact dictionary + regex pattern rules.
 * Returns null if the string needs dynamic background translation.
 */
export function lookupStaticTranslation(raw: string, lang: Exclude<UiLang, 'vi'>): string | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;

  const exact = EXACT_PHRASE_DICT[trimmed];
  if (exact) {
    const leading = raw.slice(0, raw.indexOf(trimmed));
    const trailing = raw.slice(raw.indexOf(trimmed) + trimmed.length);
    return `${leading}${exact[lang]}${trailing}`;
  }

  for (const rule of PATTERN_RULES) {
    const m = trimmed.match(rule.regex);
    if (m) {
      const leading = raw.slice(0, raw.indexOf(trimmed));
      const trailing = raw.slice(raw.indexOf(trimmed) + trimmed.length);
      const translated = lang === 'en' ? rule.en(...m) : rule.zh(...m);
      return `${leading}${translated}${trailing}`;
    }
  }

  return null;
}
