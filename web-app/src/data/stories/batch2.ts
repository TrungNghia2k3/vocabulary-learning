import type { RawStoryEntry, StoryBridge } from "./types";

export const BATCH2_STORIES: RawStoryEntry[] = [
  // =========================================================================
  // WORK & STUDY (30 stories)
  // =========================================================================
  {
    genre: "work",
    emoji: "📅",
    titleEn: "The Friday 4 PM \"Quick Sync\" That Wasn't Quick",
    titleVi: "Cuộc họp nhanh 4 giờ chiều thứ Sáu hóa ra không hề nhanh",
    speakers: ["Hannah", "Minh"],
    introEn:
      "Hannah had already zipped up her backpack for the weekend when a calendar alert chimed across the quiet floor. Beside her desk, Minh sighed and opened his laptop for what their manager promised would be a five-minute check-in.",
    introVi:
      "Hannah đã kéo khóa ba lô chuẩn bị nghỉ cuối tuần thì chuông nhắc lịch họp bỗng vang lên giữa văn phòng yên ắng. Ngồi bàn bên cạnh, Minh thở dài mở lại máy tính cho buổi trao đổi mà sếp hứa chỉ mất đúng năm phút.",
    outroEn:
      "By the time they finally logged off at six, they celebrated their survival with iced tea downstairs.",
    outroVi:
      "Khi cả hai cuối cùng cũng tắt máy lúc sáu giờ, họ ăn mừng màn sinh tồn bằng hai ly trà đá ngay dưới sảnh.",
  },
  {
    genre: "work",
    emoji: "💻",
    titleEn: "The Missing Slide Deck Five Minutes Before Pitch",
    titleVi: "Bài thuyết trình biến mất đúng năm phút trước giờ G",
    speakers: ["Tuan", "Claire"],
    introEn:
      "The client boardroom was already filling up when Tuan plugged in his laptop and saw an empty cloud folder. Without panicking, Claire opened her backup tablet and began reconstructing the opening charts at lightning speed.",
    introVi:
      "Phòng họp khách hàng đã chật kín người khi Tuấn cắm dây máy tính và phát hiện thư mục đám mây trống trơn. Không hề hoảng loạn, Claire mở ngay máy tính bảng dự phòng và khôi phục các biểu đồ mở đầu với tốc độ ánh sáng.",
    outroEn:
      "Nobody in the room ever guessed that half the visuals had been rescued seconds before the projector warmed up.",
    outroVi:
      "Không một ai trong phòng ngờ rằng một nửa hình ảnh minh họa vừa được giải cứu chỉ vài giây trước khi máy chiếu bật lên.",
  },
  {
    genre: "work",
    emoji: "🪪",
    titleEn: "First-Day Badge Mishap at the New Office",
    titleVi: "Sự cố thẻ nhân viên ngày đầu đi làm ở công ty mới",
    speakers: ["Linh", "Marcus"],
    introEn:
      "Dressed in her sharpest blazer, Linh proudly tapped her brand-new access card against the glass turnstile—only for it to flash bright red. Marcus, carrying a tray of coffees behind her, chuckled and offered to walk her up to reception.",
    introVi:
      "Diện chiếc áo khoác vest chỉn chu nhất, Linh tự hào quẹt tấm thẻ nhân viên mới tinh vào cửa kính, nhưng đèn lại nháy đỏ rực. Marcus tay bê khay cà phê đứng ngay phía sau bật cười và đề nghị dẫn cô lên quầy lễ tân.",
    outroEn:
      "What started as an awkward lobby delay ended up giving Linh her first real friend on the team.",
    outroVi:
      "Điều khởi đầu như một sự cố ngượng ngùng dưới sảnh hóa ra lại mang đến cho Linh người bạn thân đầu tiên trong nhóm.",
  },
  {
    genre: "work",
    emoji: "📚",
    titleEn: "Midnight Library Marathon Before Finals",
    titleVi: "Đêm cày bài xuyên màn đêm ở thư viện trước kỳ thi cuối kỳ",
    speakers: ["Khoa", "Sophie"],
    introEn:
      "On the fourth floor of the university library, a fortress of highlighters, textbooks, and lukewarm thermoses surrounded Khoa and Sophie. Outside the tall windows, campus streetlights flickered while they quizzed each other one last time.",
    introVi:
      "Trên tầng bốn thư viện đại học, một pháo đài gồm bút nhớ dòng, giáo trình và bình giữ nhiệt ấm bao quanh Khoa và Sophie. Ngoài khung cửa kính cao, ánh đèn đường khuôn viên nhấp nháy trong lúc cả hai dò bài cho nhau lần cuối.",
    outroEn:
      "Walking out into the crisp dawn air, both students felt ready to face every single question on the exam.",
    outroVi:
      "Bước ra đón làn gió sớm mai se lạnh, cả hai sinh viên đều thấy tự tin đối mặt với từng câu hỏi trong đề thi.",
  },
  {
    genre: "work",
    emoji: "☕",
    titleEn: "The Mystery of the Broken Espresso Machine",
    titleVi: "Bí ẩn chiếc máy pha espresso bỗng dưng đình công",
    speakers: ["Devon", "Thao"],
    introEn:
      "Monday morning morale plummeted the instant the office coffee machine let out a dramatic hiss and went dark. Devon and Thao crouched beside the counter like detectives, determined to revive the team's only source of caffeine.",
    introVi:
      "Tinh thần sáng thứ Hai tụt dốc không phanh ngay khoảnh khắc máy pha cà phê văn phòng xì một tiếng rõ to rồi tắt ngúm. Devon và Thảo ngồi thụp xuống bên quầy như hai thám tử, quyết tâm hồi sinh nguồn caffeine duy nhất của cả đội.",
    outroEn:
      "When the first fresh shot of espresso poured cleanly into a mug, the entire pantry broke into applause.",
    outroVi:
      "Khi tách espresso nóng hổi đầu tiên chảy mượt mà xuống cốc, cả khu bếp văn phòng đồng loạt vỗ tay rần rần.",
  },
  {
    genre: "work",
    emoji: "🎥",
    titleEn: "Job Interview on a Glitchy Webcam",
    titleVi: "Buổi phỏng vấn xin việc với chiếc webcam chập chờn",
    speakers: ["Nam", "Rachel"],
    introEn:
      "Nam had rehearsed every answer in front of his mirror, yet ten seconds into the video interview his screen froze on an unflattering blink. On the other end, Rachel laughed warmly and suggested switching to audio while the connection settled.",
    introVi:
      "Nam đã tập dượt từng câu trả lời trước gương, vậy mà vừa vào phỏng vấn trực tuyến được mười giây thì màn hình đứng cứng ngay khoảnh khắc anh đang chớp mắt. Đầu dây bên kia, Rachel cười ấm áp và gợi ý chuyển sang âm thanh trong lúc chờ mạng ổn định.",
    outroEn:
      "Keeping his sense of humor through the technical hiccup impressed Rachel even more than his polished resume.",
    outroVi:
      "Sự bình tĩnh và hài hước giữa sự cố kỹ thuật đã ghi điểm trong mắt Rachel còn mạnh hơn cả bản hồ sơ chỉn chu của anh.",
  },
  {
    genre: "work",
    emoji: "📝",
    titleEn: "Group Project Rescue at Two in the Morning",
    titleVi: "Màn giải cứu bài tập nhóm lúc hai giờ sáng",
    speakers: ["Vy", "Ethan"],
    introEn:
      "With the seminar submission portal closing at sunrise, Vy noticed two missing bibliography sections and a chart with scrambled labels. Ethan jumped straight onto the shared document, trading rapid-fire edits across the glowing screen.",
    introVi:
      "Khi cổng nộp bài tiểu luận sắp đóng lúc bình minh, Vy phát hiện còn thiếu hai mục tài liệu tham khảo và một biểu đồ bị đảo lộn nhãn. Ethan lập tức nhảy vào tệp dùng chung, cùng cô chỉnh sửa liên hoàn trên màn hình sáng rực.",
    outroEn:
      "They hit submit with twelve minutes to spare and immediately vowed to start the next assignment a week earlier.",
    outroVi:
      "Cả hai bấm nộp bài sớm hơn hạn chót đúng mười hai phút và thề rằng bài sau nhất định sẽ làm trước cả tuần.",
  },
  {
    genre: "work",
    emoji: "💬",
    titleEn: "The Midnight Slack Message in the Wrong Channel",
    titleVi: "Tin nhắn Slack lúc nửa đêm gửi nhầm kênh chung",
    speakers: ["Owen", "Mai"],
    introEn:
      "Half asleep after finishing a late bug fix, Owen typed a playful rant about stubborn code and accidentally sent it to the company-wide announcements channel. Mai spotted the notification within seconds and pinged him before half the office woke up.",
    introVi:
      "Nửa tỉnh nửa mơ sau khi sửa xong lỗi phần mềm lúc khuya, Owen gõ vài dòng than thở hài hước về đoạn mã cứng đầu rồi gửi thẳng vào kênh thông báo toàn công ty. Mai nhìn thấy thông báo chỉ sau vài giây và nhắn gọi anh ngay trước khi cả văn phòng thức dậy.",
    outroEn:
      "By morning, the edited message had become a lighthearted running joke instead of an HR crisis.",
    outroVi:
      "Đến sáng, dòng tin nhắn được sửa kịp lúc đã trở thành câu chuyện vui nhẹ nhàng thay vì một cuộc khủng hoảng nhân sự.",
  },
  {
    genre: "work",
    emoji: "⏰",
    titleEn: "Submitting the Proposal at the 89th Minute",
    titleVi: "Nộp bản đề xuất ngay phút thứ 89 đầy kịch tính",
    speakers: ["Lucas", "Nhi"],
    introEn:
      "The digital countdown clock on the tender website ticked below three minutes while Lucas double-checked the final budget figures. Nhi hovered over the upload button, cheering softly as the progress bar crept toward one hundred percent.",
    introVi:
      "Đồng hồ đếm ngược trên trang đấu thầu đã tụt xuống dưới ba phút trong khi Lucas rà lại lần cuối các con số ngân sách. Nhi đặt sẵn chuột lên nút tải lên, khẽ cổ vũ khi thanh tiến trình nhích từng bước đến một trăm phần trăm.",
    outroEn:
      "A green confirmation banner appeared right on time, turning nervous silence into twin high-fives.",
    outroVi:
      "Thông báo xác nhận màu xanh bật lên vừa kịp lúc, biến bầu không khí nín thở thành màn đập tay ăn mừng của cả hai.",
  },
  {
    genre: "work",
    emoji: "📶",
    titleEn: "Wi-Fi Dropping Mid-Call with the Director",
    titleVi: "Mạng Wi-Fi đứt gánh đúng giữa cuộc gọi với giám đốc",
    speakers: ["Daniel", "Huong"],
    introEn:
      "Right as Daniel reached the key recommendation of his quarterly review, his router lights blinked amber and the video call vanished. Huong smoothly picked up the thread from her desk while Daniel scrambled to tether his phone hotspot.",
    introVi:
      "Đúng lúc Daniel trình bày đến đề xuất quan trọng nhất của báo cáo quý, đèn bộ phát mạng chuyển sang màu cam rồi cuộc gọi biến mất. Hương nhanh trí nối tiếp mạch trình bày từ bàn làm việc trong khi Daniel cuống cuồng bật điểm phát sóng điện thoại.",
    outroEn:
      "Their seamless teamwork convinced the director that the duo could handle any client curveball.",
    outroVi:
      "Màn phối hợp ăn ý không một vết xước khiến giám đốc tin chắc bộ đôi này có thể xử lý mọi tình huống bất ngờ từ khách hàng.",
  },
  {
    genre: "work",
    emoji: "🤝",
    titleEn: "Coffee Chat with an Unexpected Mentor",
    titleVi: "Buổi trò chuyện cà phê với người cố vấn bất ngờ",
    speakers: ["Grace", "Quang"],
    introEn:
      "Quang expected a stiff ten-minute informational interview with the senior architect he admired from afar. Instead, Grace pushed her notebook aside, ordered pastries for both of them, and shared honest stories about her early missteps.",
    introVi:
      "Quang cứ ngỡ đó sẽ là mười phút trò chuyện cứng nhắc với nữ kiến trúc sư cấp cao mà anh ngưỡng mộ bấy lâu. Ngược lại, Grace gạt cuốn sổ sang một bên, gọi bánh ngọt cho cả hai và kể chân thành về những vấp ngã thời mới vào nghề.",
    outroEn:
      "Quang left the café with three practical next steps and the courage to apply for his dream role.",
    outroVi:
      "Quang rời quán cà phê với ba bước hành động cụ thể và đủ dũng khí để ứng tuyển vào vị trí mơ ước.",
  },
  {
    genre: "work",
    emoji: "🎨",
    titleEn: "Pivoting Careers from Spreadsheets to Design",
    titleVi: "Cú rẽ sự nghiệp từ bảng tính tài chính sang thiết kế",
    speakers: ["Elena", "Huy"],
    introEn:
      "After five predictable years auditing financial reports, Elena finally laid her first hand-built portfolio across the studio table. Huy flipped through every mockup carefully, offering sharp feedback and genuine encouragement.",
    introVi:
      "Sau năm năm đều đặn kiểm toán báo cáo tài chính, Elena cuối cùng cũng đặt bộ hồ sơ thiết kế đầu tiên tự tay làm lên bàn studio. Huy lật xem tỉ mỉ từng bản mẫu, đưa ra góp ý sắc sảo kèm lời động viên chân thành.",
    outroEn:
      "Starting over at thirty felt scary, yet Elena knew she had never looked forward to Monday mornings like this.",
    outroVi:
      "Bắt đầu lại ở tuổi ba mươi có phần hồi hộp, nhưng Elena biết mình chưa bao giờ mong chờ sáng thứ Hai đến thế.",
  },
  {
    genre: "work",
    emoji: "❄️",
    titleEn: "The Great Office Thermostat Debate",
    titleVi: "Cuộc chiến điều hòa không hồi kết nơi công sở",
    speakers: ["Sam", "Phuong"],
    introEn:
      "Half the open-plan floor was wrapped in wool blankets while the other half fanned themselves with project folders. Sam and Phuong met halfway beside the wall thermostat to broker a historic temperature treaty.",
    introVi:
      "Một nửa tầng văn phòng mở đang quấn chăn len kín mít trong khi nửa còn lại phe phẩy tập hồ sơ cho đỡ nóng. Sam và Phương gặp nhau ngay bên bảng điều khiển điều hòa để thương thảo một hiệp ước nhiệt độ lịch sử.",
    outroEn:
      "They settled on twenty-four degrees and a shared basket of spare cardigans near the coat rack.",
    outroVi:
      "Cả hai chốt mức hai mươi tư độ kèm thêm một giỏ áo khoác len dự phòng đặt ngay cạnh giá treo đồ.",
  },
  {
    genre: "work",
    emoji: "📧",
    titleEn: "The Dreaded \"Reply All\" Email Chain",
    titleVi: "Chuỗi email bấm nhầm nút trả lời tất cả đầy ám ảnh",
    speakers: ["Leo", "Trang"],
    introEn:
      "A harmless lunch poll spiraled into forty-seven company-wide emails within ten minutes as people begged everyone else to stop replying all. Watching their inboxes explode, Leo and Trang exchanged deadpan glances over their monitors.",
    introVi:
      "Một khảo sát chọn bữa trưa vô hại bỗng hóa thành bốn mươi bảy email gửi toàn công ty chỉ trong mười phút khi mọi người thi nhau nhắc đừng bấm trả lời tất cả. Nhìn hộp thư nổ tung, Leo và Trang trao nhau ánh mắt bất lực qua màn hình.",
    outroEn:
      "In the end, IT muted the thread and the whole floor mysteriously craved banh mi for lunch.",
    outroVi:
      "Cuối cùng bộ phận kỹ thuật phải khóa luồng thư lại, còn cả tầng thì tự dưng ai nấy đều thèm bánh mì buổi trưa.",
  },
  {
    genre: "work",
    emoji: "🎙️",
    titleEn: "Practicing for the Speaking Mock Exam",
    titleVi: "Luyện tập cho buổi thi thử nói tiếng Anh",
    speakers: ["An", "Chloe"],
    introEn:
      "Sitting across a small wooden desk with a stopwatch ticking between them, An took a deep breath before answering Chloe's tricky cue card. Every time An paused for a word, Chloe jotted down a smoother phrase to review afterward.",
    introVi:
      "Ngồi đối diện qua chiếc bàn gỗ nhỏ với đồng hồ bấm giờ kêu tích tắc ở giữa, An hít một hơi sâu trước khi trả lời chủ đề hóc búa của Chloe. Mỗi khi An khựng lại tìm từ, Chloe lại ghi nhanh một cụm diễn đạt tự nhiên hơn để góp ý sau.",
    outroEn:
      "By the third practice round, An spoke with a steady rhythm that made both of them grin.",
    outroVi:
      "Đến lượt luyện tập thứ ba, An nói trôi chảy với nhịp điệu vững vàng khiến cả hai cùng nở nụ cười hài lòng.",
  },
  {
    genre: "work",
    emoji: "🖍️",
    titleEn: "The Permanent Marker on the Conference Whiteboard",
    titleVi: "Sự cố viết nhầm bút lông dầu lên bảng trắng phòng họp",
    speakers: ["Kevin", "My"],
    introEn:
      "Kevin proudly sketched the entire product roadmap across the glossy whiteboard before realizing the cap said \"permanent\" in tiny letters. My gasped, then remembered an old school trick involving a dry-erase marker and patience.",
    introVi:
      "Kevin tự hào vẽ trọn lộ trình sản phẩm lên chiếc bảng trắng bóng loáng rồi mới tá hỏa nhìn thấy dòng chữ bút lông dầu in nhỏ xíu trên nắp. My há hốc mồm, rồi chợt nhớ ra mẹo hồi đi học dùng bút xóa bảng tô đè lên cùng sự kiên nhẫn.",
    outroEn:
      "Five minutes of frantic scrubbing later, the board shone spotless just before the executives walked in.",
    outroVi:
      "Sau năm phút chà rửa hối hả, chiếc bảng lại sáng bóng không tì vết ngay trước khi ban giám đốc bước vào.",
  },
  {
    genre: "work",
    emoji: "💼",
    titleEn: "Negotiating a Promotion with Steady Nerves",
    titleVi: "Cuộc trao đổi xin thăng chức với trái tim đập thình thịch",
    speakers: ["Nora", "Duy"],
    introEn:
      "Nora spent the whole morning organizing a single page of measurable wins from the past twelve months. Before knocking on her director's door, she ran through her opening pitch once more with Duy in the stairwell.",
    introVi:
      "Nora dành trọn buổi sáng tóm gọn một trang giấy đầy đủ những thành tích đo đếm được suốt mười hai tháng qua. Trước khi gõ cửa phòng giám đốc, cô tập dượt lại đoạn mở đầu thêm một lần nữa cùng Duy ngoài cầu thang.",
    outroEn:
      "She walked out twenty minutes later not only with a higher title, but with newfound confidence in her own value.",
    outroVi:
      "Hai mươi phút sau cô bước ra không chỉ với chức danh mới mà còn với sự tự tin trọn vẹn vào giá trị của bản thân.",
  },
  {
    genre: "work",
    emoji: "🚀",
    titleEn: "The Intern's First Live Product Demo",
    titleVi: "Buổi trình diễn sản phẩm trực tiếp đầu đời của thực tập sinh",
    speakers: ["Khang", "Zoe"],
    introEn:
      "Khang's hands hovered nervously over the keyboard as thirty engineers tuned in to watch his very first feature go live. Sitting beside him, Zoe whispered steady reminders and kept the backup test environment ready just in case.",
    introVi:
      "Tay Khang khẽ run trên bàn phím khi ba mươi kỹ sư cùng theo dõi tính năng đầu tiên anh tự viết chạy trực tiếp. Ngồi ngay bên cạnh, Zoe khẽ nhắc nhịp bình tĩnh và bật sẵn môi trường thử nghiệm dự phòng để phòng hờ.",
    outroEn:
      "When the demo finished without a single error, chat reactions flooded the screen like digital confetti.",
    outroVi:
      "Khi màn trình diễn kết thúc êm ru không một lỗi nhỏ, biểu tượng chúc mừng tràn ngập khung chat như pháo giấy kỹ thuật số.",
  },
  {
    genre: "work",
    emoji: "🧪",
    titleEn: "Surviving a Three-Hour Chemistry Lab",
    titleVi: "Vượt qua ba tiếng đồng hồ căng não trong phòng thí nghiệm",
    speakers: ["Tessa", "Bao"],
    introEn:
      "Wearing oversized safety goggles, Tessa and Bao carefully measured each drop of solution as their timer buzzed overhead. One miscalculation meant repeating the entire titration from scratch before the lab doors locked.",
    introVi:
      "Đeo cặp kính bảo hộ to bản, Tessa và Bảo cẩn thận đong từng giọt dung dịch trong lúc đồng hồ hẹn giờ kêu réo bên trên. Chỉ cần lệch một chút là cả hai phải làm lại toàn bộ phép chuẩn độ trước khi phòng thí nghiệm đóng cửa.",
    outroEn:
      "The liquid turned the exact pale pink shade they needed, earning a rare nod of approval from the teaching assistant.",
    outroVi:
      "Dung dịch chuyển sang đúng sắc hồng nhạt chuẩn xác như sách giáo khoa, mang về cái gật đầu khen hiếm hoi từ trợ giảng.",
  },
  {
    genre: "work",
    emoji: "🗒️",
    titleEn: "The Sticky-Note Brainstorming Storm",
    titleVi: "Cơn bão ý tưởng phủ kín tường bằng giấy ghi chú",
    speakers: ["Liam", "Hanh"],
    introEn:
      "With a major campaign stuck in a creative rut, Liam and Hanh booked the smallest glass room and emptied six packs of neon sticky notes. Wild slogans and rough sketches soon covered every inch of wall from ceiling to floor.",
    introVi:
      "Khi chiến dịch lớn bị kẹt cứng ý tưởng, Liam và Hạnh đặt phòng kính nhỏ nhất rồi đổ sạch sáu xấp giấy ghi chú đủ màu. Những câu khẩu hiệu táo bạo và nét phác thảo nhanh chóng phủ kín từng khoảng tường từ trần xuống sàn.",
    outroEn:
      "Buried in the bottom corner of the rainbow wall sat the simple tagline that won the entire pitch.",
    outroVi:
      "Nằm khiêm tốn ở góc dưới bức tường bảy sắc lại chính là câu khẩu hiệu ngắn gọn giúp cả đội thắng trọn dự án.",
  },
  {
    genre: "work",
    emoji: "🎧",
    titleEn: "Remote Work from a Bustling Corner Café",
    titleVi: "Làm việc từ xa giữa quán cà phê góc phố nhộn nhịp",
    speakers: ["Mia"],
    introEn:
      "When power maintenance shut down her apartment building, Mia packed her noise-canceling headphones and claimed the last sunlit table at a neighborhood café. Between milk steamers and friendly chatter, she somehow entered her deepest focus zone all week.",
    introVi:
      "Khi tòa chung cư cắt điện bảo trì, Mia mang theo tai nghe chống ồn và chọn chiếc bàn đầy nắng cuối cùng ở quán cà phê gần nhà. Giữa tiếng máy đánh sữa và lời trò chuyện râm ran, cô lại rơi vào trạng thái tập trung sâu nhất cả tuần.",
    outroEn:
      "She closed her laptop at dusk with an empty to-do list and a new favorite backup office.",
    outroVi:
      "Cô gập máy tính lúc hoàng hôn với danh sách công việc hoàn thành sạch sẽ cùng một văn phòng dự phòng ưng ý mới.",
  },
  {
    genre: "work",
    emoji: "🎓",
    titleEn: "Thesis Defense Before the Panel",
    titleVi: "Buổi bảo vệ luận văn trước hội đồng phản biện",
    speakers: ["Tri", "Dr. Park"],
    introEn:
      "Tri adjusted his laser pointer as the three professors leaned forward over printed copies of his year-long research. Dr. Park opened the Q&A with a probing question that tested every assumption behind Tri's final chapter.",
    introVi:
      "Trí chỉnh lại bút chiếu laser khi ba vị giáo sư cúi xuống xem bản in công trình nghiên cứu suốt một năm của anh. Tiến sĩ Park mở màn phần hỏi đáp bằng một câu chất vấn sắc bén thử thách toàn bộ giả thuyết chương cuối.",
    outroEn:
      "When the panel called him back inside to announce honors, the weight of twelve sleepless months melted away.",
    outroVi:
      "Khi hội đồng mời anh quay lại phòng để công bố kết quả xuất sắc, áp lực suốt mười hai tháng thiếu ngủ bỗng tan biến hết.",
  },
  {
    genre: "work",
    emoji: "📊",
    titleEn: "The Spreadsheet Formula That Broke Everything",
    titleVi: "Công thức bảng tính làm sập toàn bộ báo cáo tài chính",
    speakers: ["Victor", "Yen"],
    introEn:
      "One stray comma inside cell F42 turned an entire quarterly forecast into a wall of angry error tags. Victor stared in disbelief while Yen zoomed in line by line like a surgeon tracking down the culprit.",
    introVi:
      "Chỉ một dấu phẩy lạc lối trong ô F42 đã biến cả bản dự báo quý thành một mảng đầy ký hiệu báo lỗi đỏ chói. Victor nhìn trân trối không tin nổi trong khi Yến phóng to từng dòng như bác sĩ phẫu thuật truy tìm thủ phạm.",
    outroEn:
      "Restoring that single character fixed four hundred rows instantly and earned Yen free iced coffee for a week.",
    outroVi:
      "Sửa lại đúng một ký tự đó đã cứu ngay bốn trăm dòng dữ liệu và giúp Yến được bao cà phê đá miễn phí cả tuần.",
  },
  {
    genre: "work",
    emoji: "🧩",
    titleEn: "Team-Building Escape Room Showdown",
    titleVi: "Màn đấu trí tại phòng thoát hiểm trong buổi gắn kết đội nhóm",
    speakers: ["Noah", "Chi"],
    introEn:
      "Locked inside a dimly lit Victorian study for their quarterly offsite, the normally quiet product team suddenly turned fiercely competitive. Noah decoded the bookshelf cipher while Chi spotted a hidden brass key taped beneath the lamp.",
    introVi:
      "Bị khóa trong căn phòng kiểu cổ mờ tối cho hoạt động ngoại khóa quý, nhóm sản phẩm vốn trầm lặng bỗng hừng hực khí thế tranh tài. Noah giải mật mã trên kệ sách còn Chi phát hiện chiếc chìa khóa đồng dán khéo dưới đế đèn.",
    outroEn:
      "Bursting through the exit door with ninety seconds left taught them more about collaboration than any workshop slide.",
    outroVi:
      "Mở tung cánh cửa thoát ra ngoài khi còn dư chín mươi giây dạy họ nhiều bài học phối hợp hơn mọi trang bài giảng hội thảo.",
  },
  {
    genre: "work",
    emoji: "🎤",
    titleEn: "Rehearsing a Keynote Speech in the Hallway",
    titleVi: "Tập dượt bài diễn thuyết chính ngoài hành lang hội trường",
    speakers: ["Sienna", "Dat"],
    introEn:
      "Pacing back and forth beside the velvet curtains, Sienna recited her opening joke to an audience of one. Dat timed her pauses on his watch and coached her to slow down whenever her excitement sped up.",
    introVi:
      "Đi đi lại lại bên tấm rèm nhung, Sienna tập kể câu chuyện mở màn cho đúng một khán giả duy nhất. Đạt bấm giờ từng nhịp ngắt nghỉ trên đồng hồ và nhắc cô nói chậm lại mỗi khi hào hứng quá đà.",
    outroEn:
      "Ten minutes later, the auditorium laughed on cue, and Dat gave her a proud thumbs-up from the back row.",
    outroVi:
      "Mười phút sau, cả khán phòng bật cười đúng nhịp, còn Đạt từ hàng ghế cuối giơ ngón cái tự hào tặng cô.",
  },
  {
    genre: "work",
    emoji: "✉️",
    titleEn: "The Farewell Card Almost Forgotten",
    titleVi: "Tấm thiệp chia tay đồng nghiệp suýt nữa bị bỏ quên",
    speakers: ["Caleb", "Nga"],
    introEn:
      "Thirty minutes before their teammate's goodbye lunch, Caleb realized the giant farewell card was still sitting blank inside his desk drawer. He and Nga launched a stealth relay across three floors to collect heartfelt messages before noon.",
    introVi:
      "Ba mươi phút trước bữa trưa chia tay đồng nghiệp, Caleb sực nhớ tấm thiệp cỡ lớn vẫn nằm trắng tinh trong ngăn kéo bàn mình. Anh cùng Nga lập tức mở chiến dịch chạy tiếp sức bí mật qua ba tầng lầu để kịp gom đầy lời chúc trước giờ trưa.",
    outroEn:
      "Filled edge to edge with inside jokes and warm sketches, the card brought genuine tears to their colleague's eyes.",
    outroVi:
      "Kín đặc những câu đùa riêng và nét vẽ ấm áp từ mép này sang mép kia, tấm thiệp khiến người đồng nghiệp rưng rưng xúc động.",
  },
  {
    genre: "work",
    emoji: "🍕",
    titleEn: "Late-Night Hackathon Pizza Breakthrough",
    titleVi: "Bước ngoặt lúc khuya bên hộp pizza ở cuộc thi lập trình",
    speakers: ["Ryan", "Quynh"],
    introEn:
      "Surrounded by empty energy-drink cans and tangled chargers, Ryan and Quynh were ready to scrap their stubborn prototype at midnight. Then a cold slice of mushroom pizza sparked a surprisingly simple architecture idea.",
    introVi:
      "Xung quanh là vỏ lon nước tăng lực và dây sạc rối tung, Ryan cùng Quỳnh đã suýt bỏ cuộc với bản mẫu cứng đầu lúc nửa đêm. Đúng lúc ấy, một miếng pizza nấm nguội lại khơi ra ý tưởng thiết kế đơn giản đến bất ngờ.",
    outroEn:
      "They rebuilt the core demo before sunrise and walked off the stage clutching the Best Innovation trophy.",
    outroVi:
      "Cả hai dựng lại phần lõi trước lúc mặt trời mọc và bước xuống sân khấu cùng chiếc cúp Sáng tạo Xuất sắc nhất.",
  },
  {
    genre: "work",
    emoji: "🗂️",
    titleEn: "Onboarding a Brand-New Teammate",
    titleVi: "Hướng dẫn thành viên mới toanh hòa nhập công việc",
    speakers: ["Audrey", "Son"],
    introEn:
      "Remembering how overwhelming her own first week had been, Audrey created a plain-English cheat sheet of every office acronym for Son. Over a leisurely tour of the building, she introduced him to the shortcuts no handbook ever mentions.",
    introVi:
      "Nhớ lại tuần đầu tiên từng choáng ngợp ra sao, Audrey soạn hẳn một bảng giải thích dễ hiểu mọi từ viết tắt trong công ty cho Sơn. Trong chuyến dạo quanh tòa nhà thong thả, cô chỉ cho anh đủ mẹo hay mà chẳng cuốn sổ tay nào ghi chép.",
    outroEn:
      "By Friday afternoon, Son was already cracking jokes in stand-up as if he had worked there for years.",
    outroVi:
      "Đến chiều thứ Sáu, Sơn đã tung hứng vui vẻ trong buổi họp sáng như thể làm việc ở đây từ nhiều năm rồi.",
  },
  {
    genre: "work",
    emoji: "☔",
    titleEn: "Rainy Commute Before a Morning Exam",
    titleVi: "Đường đi thi buổi sáng giữa cơn mưa rào bất chợt",
    speakers: ["Tuan Anh"],
    introEn:
      "A sudden tropical downpour flooded the avenue twenty minutes before Tuan Anh's economics midterm began. Tucking his soaked umbrella under his arm, he jogged through the covered campus walkways while reciting key formulas under his breath.",
    introVi:
      "Một cơn mưa rào nhiệt đới bất ngờ làm ngập con đường lớn đúng hai mươi phút trước giờ thi giữa kỳ kinh tế của Tuấn Anh. Kẹp chiếc ô ướt sũng dưới tay, cậu vừa chạy nhanh qua hành lang có mái che trong trường vừa nhẩm lại các công thức trọng tâm.",
    outroEn:
      "Reaching his seat with dry pens and a racing pulse, he turned the adrenaline into his sharpest test paper yet.",
    outroVi:
      "Ngồi vào chỗ kịp lúc với chiếc bút khô ráo và nhịp tim rộn ràng, cậu biến sự hồi hộp thành bài thi sắc bén nhất từ trước đến nay.",
  },
  {
    genre: "work",
    emoji: "🏆",
    titleEn: "Turning a Rejected Pitch into a Bigger Win",
    titleVi: "Biến bản đề xuất từng bị từ chối thành chiến thắng vang dội hơn",
    speakers: ["Isabella", "Long"],
    introEn:
      "When their bold first proposal came back covered in red comments, Isabella and Long resisted the urge to shove it into an archive folder. Instead, they listened closely to every critique and reshaped the concept into something twice as practical.",
    introVi:
      "Khi bản đề xuất táo bạo đầu tiên bị trả về chi chít nhận xét gạch đỏ, Isabella và Long không nỡ vứt nó vào kho lưu trữ. Thay vào đó, họ lắng nghe kỹ từng góp ý và nhào nặn ý tưởng thành một giải pháp thực tế gấp đôi.",
    outroEn:
      "One month later, the very same committee green-lit their revised plan with double the original budget.",
    outroVi:
      "Một tháng sau, chính hội đồng đó đã duyệt bản kế hoạch chỉnh sửa của họ với ngân sách gấp đôi ban đầu.",
  },

  // =========================================================================
  // LIFE, FRIENDSHIP & EMOTIONS (30 stories)
  // =========================================================================
  {
    genre: "life",
    emoji: "🤗",
    titleEn: "Reuniting with an Old Friend After Five Years",
    titleVi: "Gặp lại người bạn cũ sau năm năm xa cách",
    speakers: ["Lan", "Emma"],
    introEn:
      "Five years in different time zones had shrunk their friendship to hurried birthday texts and holiday photos. Yet the moment Lan spotted Emma waving outside the bakery, the years vanished in a single breath.",
    introVi:
      "Năm năm ở hai múi giờ khác nhau từng thu gọn tình bạn của họ thành vài tin nhắn chúc sinh nhật vội vàng và ảnh ngày lễ. Thế nhưng khoảnh khắc Lan thấy Emma vẫy tay trước tiệm bánh, mọi khoảng cách năm tháng bỗng tan biến trong chớp mắt.",
    outroEn:
      "Three hours slipped by like ten minutes, proving that true friendships pick up right where they left off.",
    outroVi:
      "Ba tiếng đồng hồ trôi qua nhanh như mười phút, chứng minh rằng tình bạn chân thành luôn có thể nối tiếp ngay từ chỗ từng dừng lại.",
  },
  {
    genre: "life",
    emoji: "🍜",
    titleEn: "The Awkward First Date at a Ramen Bar",
    titleVi: "Buổi hẹn hò đầu tiên đầy ngượng ngùng ở quán mì ramen",
    speakers: ["Jake", "Ha"],
    introEn:
      "Determined to make a smooth first impression, Jake immediately splashed rich broth onto his crisp white shirt on the very first slurp. Instead of cringing, Ha burst into laughter and handed him half the napkin dispenser.",
    introVi:
      "Quyết tâm tạo ấn tượng thật lịch lãm, Jake lại làm bắn nước dùng béo ngậy lên chiếc áo sơ mi trắng tinh ngay đũa mì đầu tiên. Thay vì ngại ngùng, Hà bật cười giòn tan rồi đẩy sang cho anh nửa hộp giấy ăn.",
    outroEn:
      "Breaking the ice with soup stains turned a stiff dinner into the easiest conversation either of them had had all year.",
    outroVi:
      "Màn phá băng bằng vết nước súp đã biến bữa tối cứng nhắc thành cuộc trò chuyện tự nhiên nhất trong cả năm của hai người.",
  },
  {
    genre: "life",
    emoji: "🍿",
    titleEn: "Forty Minutes Debating Which Movie to Watch",
    titleVi: "Bốn mươi phút tranh luận chỉ để chọn một bộ phim tối cuối tuần",
    speakers: ["Ben", "Thuy"],
    introEn:
      "With a giant bowl of buttered popcorn already cooling on the coffee table, Ben and Thuy scrolled endlessly through streaming trailers. Ben lobbied for a gritty sci-fi thriller while Thuy insisted Friday nights belonged to cozy comedies.",
    introVi:
      "Bát bỏng ngô bơ khổng lồ đã bắt đầu nguội trên bàn trà mà Ben và Thúy vẫn lướt hết đoạn giới thiệu phim này đến phim khác. Ben tha thiết chọn phim khoa học viễn tưởng gay cấn, còn Thúy khăng khăng tối thứ Sáu phải dành cho phim hài nhẹ nhàng.",
    outroEn:
      "They finally compromised on a quirky mystery comedy—and both fell asleep happily before the credits rolled.",
    outroVi:
      "Cuối cùng cả hai thỏa hiệp chọn một bộ phim trinh thám pha hài hước rồi ngủ ngon lành trước cả khi dòng chữ cuối phim hiện lên.",
  },
  {
    genre: "life",
    emoji: "🎂",
    titleEn: "Pulling Off a Secret Rooftop Birthday Party",
    titleVi: "Tổ chức thành công bữa tiệc sinh nhật bí mật trên sân thượng",
    speakers: ["Kien", "Maya"],
    introEn:
      "Keeping fifteen chatty friends quiet behind potted plants required military-level coordination from Kien and Maya. Every footstep in the stairwell made the whole group hold their breath while string lights twinkled overhead.",
    introVi:
      "Giữ cho mười lăm người bạn hay nói im phăng phắc sau mấy chậu cây đòi hỏi khả năng điều phối chuẩn xác từ Kiên và Maya. Mỗi tiếng bước chân ngoài cầu thang đều khiến cả nhóm nín thở dưới ánh đèn dây lấp lánh bên trên.",
    outroEn:
      "When the birthday girl stepped outside and gasped in delight, every whispered text and hidden cake box felt worth it.",
    outroVi:
      "Khi nhân vật chính bước ra và òa lên vui sướng, bao tin nhắn thì thầm và công sức giấu bánh kem đều trở nên xứng đáng.",
  },
  {
    genre: "life",
    emoji: "🍨",
    titleEn: "Midnight Ice Cream for a Heartbroken Friend",
    titleVi: "Chuyến mua kem lúc nửa đêm an ủi cô bạn thất tình",
    speakers: ["Lina", "Chau"],
    introEn:
      "When Chau called with a shaky voice after a painful breakup, Lina did not ask a single question before grabbing her keys. Twenty minutes later, they sat cross-legged on the living room rug with two spoons and a pint of mint chocolate ice cream.",
    introVi:
      "Khi Châu gọi điện bằng giọng run run sau cuộc chia tay đau lòng, Lina chẳng hỏi lấy một câu mà vớ ngay chìa khóa đi liền. Hai mươi phút sau, cả hai ngồi khoanh chân trên thảm phòng khách cùng hai chiếc thìa và hộp kem sô-cô-la bạc hà.",
    outroEn:
      "Lina could not fix a broken heart overnight, yet her quiet presence reminded Chau she was never alone.",
    outroVi:
      "Lina không thể hàn gắn trái tim tan vỡ chỉ sau một đêm, nhưng sự ở bên lặng lẽ của cô nhắc Châu nhớ rằng mình không hề đơn độc.",
  },
  {
    genre: "life",
    emoji: "🚐",
    titleEn: "Five Friends, One Cramped Roadtrip Van",
    titleVi: "Năm người bạn chen chúc trên một chuyến xe dã ngoại",
    speakers: ["Max", "Ngoc"],
    introEn:
      "With backpacks piled to the roof and a playlist everybody argued over, Max steered the rental van down the coastal highway. From the passenger seat, Ngoc handed out mango slices and navigated around every scenic detour.",
    introVi:
      "Ba lô chất cao chạm trần cùng danh sách nhạc ai cũng tranh nhau chọn, Max lái chiếc xe thuê dọc con đường ven biển. Từ ghế phụ, Ngọc chuyền từng miếng xoài ngọt và dẫn đường rẽ qua mọi khúc cua đẹp nhất.",
    outroEn:
      "By the time they reached the beach cabins at sunset, their voices were hoarse from singing off-key together.",
    outroVi:
      "Khi xe tới khu nhà gỗ bên biển lúc hoàng hôn, giọng ai nấy đều khản đặc vì hát lệch tông cùng nhau suốt chặng đường.",
  },
  {
    genre: "life",
    emoji: "🍲",
    titleEn: "Sunday Family Dinner and Endless Seconds",
    titleVi: "Bữa cơm gia đình ngày Chủ nhật và những bát cơm thêm không dứt",
    speakers: ["Mom", "Hoang"],
    introEn:
      "The aroma of simmering ginger soup greeted Hoang before he even unlocked the front gate on Sunday evening. Around the wooden dining table, Mom kept piling crispy spring rolls onto his plate while asking about every detail of his week.",
    introVi:
      "Mùi canh gừng hầm thơm nức đã đón Hoàng từ lúc anh còn chưa kịp mở cổng nhà vào tối Chủ nhật. Quanh chiếc bàn ăn bằng gỗ, mẹ liên tục gắp thêm nem rán giòn rụm vào bát anh rồi hỏi han từng chuyện nhỏ trong tuần.",
    outroEn:
      "He drove back to his apartment with three stacked food containers and a heart completely refueled.",
    outroVi:
      "Anh lái xe về căn hộ riêng với ba hộp thức ăn xếp chồng và một trái tim được nạp đầy năng lượng ấm áp.",
  },
  {
    genre: "life",
    emoji: "🎆",
    titleEn: "Writing New Year Promises in a Time Capsule",
    titleVi: "Viết lời hứa năm mới cất vào chiếc hộp thời gian",
    speakers: ["Clara", "Duc"],
    introEn:
      "Ten minutes before midnight on New Year's Eve, Clara slid two blank cards and an empty biscuit tin across the balcony table. She and Duc each wrote three bold wishes for the coming year without letting the other peek.",
    introVi:
      "Mười phút trước giao thừa, Clara đặt hai tấm thiệp trắng cùng chiếc hộp bánh bằng thiếc lên bàn ban công. Cô và Đức mỗi người viết ba điều ước táo bạo cho năm tới mà tuyệt đối không cho người kia nhìn trộm.",
    outroEn:
      "As distant fireworks painted the sky gold, they sealed the tin and promised to open it together next December.",
    outroVi:
      "Khi pháo hoa phía xa nhuộm vàng bầu trời, cả hai dán kín nắp hộp và hẹn tháng Mười Hai năm sau cùng nhau mở lại.",
  },
  {
    genre: "life",
    emoji: "💌",
    titleEn: "Finding a Ten-Year-Old Letter in a Winter Coat",
    titleVi: "Tìm thấy bức thư mười năm tuổi trong túi áo khoác cũ",
    speakers: ["Hien"],
    introEn:
      "While sorting clothes to donate before the cold season, Hien felt a folded square of lined paper tucked deep inside her old wool coat. Unfolding the faded ink, she recognized a cheerful note her high-school best friend had slipped there before graduation.",
    introVi:
      "Trong lúc soạn quần áo mang đi quyên góp trước mùa lạnh, Hiền chạm phải mảnh giấy kẻ ngang gấp vuông nằm sâu trong túi áo dạ cũ. Mở từng nét mực đã hơi phai, cô nhận ra lời nhắn vui tươi cô bạn thân cấp ba từng lén nhét vào trước lễ bế giảng.",
    outroEn:
      "Smiling through happy tears, Hien snapped a photo of the letter and dialed a number she had not called in ages.",
    outroVi:
      "Mỉm cười qua làn nước mắt hạnh phúc, Hiền chụp ngay bức ảnh lá thư rồi bấm gọi số điện thoại đã lâu chưa liên lạc.",
  },
  {
    genre: "life",
    emoji: "🐶",
    titleEn: "The Golden Retriever Who Claimed the Sofa",
    titleVi: "Chú chó lông vàng ngang nhiên chiếm trọn chiếc ghế sofa",
    speakers: ["Oliver", "Diem"],
    introEn:
      "Oliver and Diem had agreed on one strict house rule the day they adopted Barnaby: absolutely no paws on the new linen couch. Two weeks later, they came home to find fifty pounds of golden fur snoring happily on the center cushion.",
    introVi:
      "Oliver và Diễm từng thống nhất một nội quy nghiêm ngặt ngày mới nhận nuôi Barnaby là tuyệt đối không cho lên ghế sofa mới. Hai tuần sau, họ mở cửa về nhà và thấy chú chó lông vàng nặng trịch đang ngáy khò khò êm ái ngay chiếc gối giữa.",
    outroEn:
      "One sleepy tail wag melted their resolve completely, so they bought a cozy throw blanket and surrendered the corner seat.",
    outroVi:
      "Chỉ một cái vẫy đuôi ngái ngủ đã làm tan chảy toàn bộ quyết tâm, nên cả hai đành mua thêm tấm chăn mềm và nhường luôn góc ghế.",
  },
  {
    genre: "life",
    emoji: "📦",
    titleEn: "First Night in an Empty New Apartment",
    titleVi: "Đêm đầu tiên trong căn hộ mới còn trống trơn",
    speakers: ["Toby", "Van"],
    introEn:
      "Towering cardboard boxes stood where a sofa and bookshelf were supposed to be, and their voices echoed softly off the bare walls. Sitting on folded moving blankets, Toby and Van ate hot noodles straight from paper cartons by flashlight.",
    introVi:
      "Những thùng các-tông chất cao ngất ngưởng ở chỗ lẽ ra đặt sofa và kệ sách, còn giọng nói của họ vang nhẹ giữa bốn bức tường trống. Ngồi trên tấm chăn bọc đồ trải tạm, Toby và Vân ăn mì nóng đựng trong hộp giấy dưới ánh đèn pin.",
    outroEn:
      "They did not own curtains yet, but holding their own set of front-door keys felt like pure magic.",
    outroVi:
      "Dù nhà chưa kịp lắp rèm cửa, cảm giác cầm trên tay chùm chìa khóa tổ ấm riêng vẫn kỳ diệu vô cùng.",
  },
  {
    genre: "life",
    emoji: "🌧️",
    titleEn: "Rainy-Day Balcony Talks About Growing Up",
    titleVi: "Chuyện trưởng thành ngoài ban công ngày mưa rả rích",
    speakers: ["Ngan", "Ava"],
    introEn:
      "Summer rain drummed steadily against the tin awning as Ngan and Ava pulled two plastic stools onto the narrow balcony. Watching umbrellas drift along the glistening street below, they traded honest confessions about the pressures of adulthood.",
    introVi:
      "Cơn mưa mùa hạ gõ nhịp đều đặn trên mái tôn khi Ngân và Ava kéo hai chiếc ghế nhựa ra khoảng ban công hẹp. Ngắm những chiếc ô trôi chậm dưới con phố ướt bóng, cả hai tâm sự thật lòng về bao áp lực của tuổi trưởng thành.",
    outroEn:
      "By the time the clouds broke into silver light, neither of them felt quite so behind in life anymore.",
    outroVi:
      "Khi mây tan để lộ vệt sáng bạc trên bầu trời, chẳng ai trong hai người còn thấy mình đang tụt lại phía sau nữa.",
  },
  {
    genre: "life",
    emoji: "📱",
    titleEn: "Teaching Grandma How to Video Call",
    titleVi: "Hướng dẫn bà ngoại cách gọi video trên điện thoại mới",
    speakers: ["Binh", "Grandma"],
    introEn:
      "For the first ten minutes of their Sunday tutorial, Binh only saw an extreme close-up of his grandmother's ceiling fan and forehead. Laughing gently, he guided her thumb toward the flip-camera icon step by step.",
    introVi:
      "Suốt mười phút đầu của buổi hướng dẫn ngày Chủ nhật, Bình chỉ nhìn thấy cận cảnh chiếc quạt trần và vầng trán của bà ngoại. Cười dịu dàng, cậu kiên nhẫn chỉ ngón tay bà chạm vào biểu tượng xoay camera từng bước một.",
    outroEn:
      "The moment Grandma beamed clearly on screen, she immediately wanted to show off every blooming orchid on her porch.",
    outroVi:
      "Ngay khoảnh khắc gương mặt bà hiện lên rõ nét trên màn hình, bà hào hứng khoe ngay từng chậu lan đang nở rộ ngoài hiên.",
  },
  {
    genre: "life",
    emoji: "🐱",
    titleEn: "The Cat Who Refuses to Share the Keyboard",
    titleVi: "Chú mèo nhất quyết không chịu nhường bàn phím",
    speakers: ["Ruby", "Phat"],
    introEn:
      "Every evening when Ruby sat down to answer messages, her calico cat Mochi waited three seconds before loafing directly across the spacebar. Phat tried luring Mochi away with a feather wand, only to earn an unimpressed royal glare.",
    introVi:
      "Mỗi tối cứ khi Ruby vừa ngồi xuống trả lời tin nhắn, cô mèo tam thể Mochi lại chờ đúng ba giây rồi nằm gọn lỏn lên phím cách. Phát thử dùng cần câu lông vũ dụ Mochi đi chỗ khác nhưng chỉ nhận về cái liếc mắt đầy quyền uy.",
    outroEn:
      "They eventually placed a decoy cardboard box next to the monitor, which Mochi accepted as her official throne.",
    outroVi:
      "Cuối cùng cả hai đặt một chiếc hộp giấy mồi ngay cạnh màn hình và Mochi vui vẻ chấp nhận đó là ngai vàng chính thức.",
  },
  {
    genre: "life",
    emoji: "🧁",
    titleEn: "Baking a Lopsided Anniversary Cake",
    titleVi: "Nướng chiếc bánh kỷ niệm hơi nghiêng nhưng tràn ngập tiếng cười",
    speakers: ["Theo", "Kieu"],
    introEn:
      "Flour dusted their noses and the kitchen counter looked like a mild snowstorm by the time Theo pulled two unevenly risen sponges from the oven. Kieu stepped in with fresh strawberries and whipped cream to disguise the leaning tower.",
    introVi:
      "Bột mì dính lấm tấm trên mũi còn mặt bếp trông như vừa trải qua trận bão tuyết nhỏ khi Theo lấy hai cốt bánh nở không đều ra khỏi lò. Kiều nhanh tay mang dâu tây tươi và kem đánh bông ra ngụy trang cho tòa tháp nghiêng.",
    outroEn:
      "It would never win a bakery contest, yet both agreed it tasted sweeter than anything behind a shop window.",
    outroVi:
      "Chiếc bánh chắc chắn chẳng thể đoạt giải ở tiệm ngọt nào, nhưng cả hai đều công nhận nó ngon hơn mọi chiếc bánh ngoài hàng.",
  },
  {
    genre: "life",
    emoji: "🌸",
    titleEn: "Walking Home Under Spring Blossoms",
    titleVi: "Dạo bước về nhà dưới tán hoa xuân rụng trắng đường",
    speakers: ["Yuki", "Linh"],
    introEn:
      "Instead of squeezing onto the crowded evening bus, Yuki and Linh chose the long riverside footpath lined with flowering trees. Soft pink petals drifted onto their shoulders as they recapped small joys from an ordinary Tuesday.",
    introVi:
      "Thay vì chen chúc lên chuyến xe buýt chiều đông nghẹt, Yuki và Linh chọn lối đi bộ ven sông rợp bóng cây đang mùa trổ hoa. Những cánh hoa hồng phấn khẽ rơi lên vai khi cả hai kể nhau nghe vài niềm vui nhỏ của một ngày thứ Ba bình dị.",
    outroEn:
      "Taking the slow route home reminded them how much beauty hides inside an unhurried afternoon.",
    outroVi:
      "Chọn đường dài đi chậm về nhà nhắc cả hai nhớ rằng biết bao vẻ đẹp vẫn ẩn mình trong một buổi chiều thảnh thơi.",
  },
  {
    genre: "life",
    emoji: "🧸",
    titleEn: "Cleaning Out the Childhood Bedroom Together",
    titleVi: "Cùng nhau dọn dẹp căn phòng ngủ thời thơ ấu",
    speakers: ["Suong", "Hieu"],
    introEn:
      "What was supposed to be a brisk afternoon of decluttering stalled every five minutes as Suong and Hieu uncovered old comic books, plastic medals, and crooked crayon drawings. Each dusty box sparked another wave of sibling teasing.",
    introVi:
      "Buổi chiều dọn đồ tưởng chừng gọn lẹ cứ năm phút lại chững lại khi Sương và Hiếu đào ra truyện tranh cũ, huy chương nhựa và mấy bức tranh sáp màu nguệch ngoạc. Mỗi chiếc hộp phủ bụi lại châm ngòi cho một tràng trêu chọc rôm rả của hai anh em.",
    outroEn:
      "Half the floor was still scattered by dinner, yet their favorite keepsakes had finally earned a neat new home.",
    outroVi:
      "Đến bữa tối sàn nhà vẫn còn ngổn ngang một nửa, nhưng những món kỷ vật quý nhất cuối cùng cũng có một ngăn cất gọn gàng.",
  },
  {
    genre: "life",
    emoji: "🎲",
    titleEn: "Late-Night Board Game Rivalry",
    titleVi: "Cuộc đại chiến cờ bàn lúc nửa đêm đầy kịch tính",
    speakers: ["Dylan", "Uyen"],
    introEn:
      "Friendly weekend vibes evaporated the second Uyen traded away the final wheat card Dylan needed to build his wooden settlement. Across the living room carpet, dramatic alliances formed and shattered with every roll of the dice.",
    introVi:
      "Không khí cuối tuần hiền hòa bốc hơi ngay giây phút Uyên trao đổi mất lá bài cuối cùng mà Dylan cần để xây khu định cư. Giữa tấm thảm phòng khách, những liên minh kịch tính cứ thế lập rồi tan sau mỗi lượt tung xúc xắc.",
    outroEn:
      "Dylan lost by a single point and immediately demanded a rematch over pancakes the next morning.",
    outroVi:
      "Dylan thua sát nút đúng một điểm và lập tức đòi tái đấu bên đĩa bánh kếp vào sáng hôm sau.",
  },
  {
    genre: "life",
    emoji: "🛫",
    titleEn: "Saying Goodbye at the Departure Gate",
    titleVi: "Lời chia tay bịn rịn trước cổng khởi hành sân bay",
    speakers: ["Mina", "Khai"],
    introEn:
      "Boarding announcements echoed across the bright terminal while Mina adjusted the strap of her carry-on bag for the third time. Khai slipped a small notebook filled with handwritten encouragement into her side pocket before security called her row.",
    introVi:
      "Tiếng loa gọi lên máy bay vang vọng khắp nhà ga sáng đèn trong khi Mina chỉnh quai túi xách tay đến lần thứ ba. Khải lén nhét cuốn sổ nhỏ viết đầy lời động viên bằng tay vào ngăn hông ba lô cô trước khi nhân viên gọi hàng ghế.",
    outroEn:
      "They waved until the glass corridor curved out of sight, knowing distance could never dim what they shared.",
    outroVi:
      "Họ vẫy tay mãi cho tới khi hành lang kính khuất hẳn, cùng tin rằng khoảng cách chẳng bao giờ làm nhạt phai tình cảm ấy.",
  },
  {
    genre: "life",
    emoji: "🕯️",
    titleEn: "Hosting a Cozy Dinner in a Tiny Studio",
    titleVi: "Mở tiệc ấm cúng trong căn hộ studio nhỏ xíu",
    speakers: ["Zara", "Trung"],
    introEn:
      "Fitting six hungry friends into a twenty-square-meter studio meant turning two storage ottomans and a sturdy suitcase into extra chairs. Zara lit cinnamon candles while Trung carefully balanced a steaming pot of curry from the miniature stove.",
    introVi:
      "Xếp chỗ cho sáu người bạn đang đói bụng trong căn studio hai mươi mét vuông đồng nghĩa phải biến hai chiếc ghế đôn đựng đồ và một chiếc vali cứng thành chỗ ngồi. Zara thắp nến hương quế còn Trung cẩn thận bê nồi cà ri nóng hổi từ góc bếp nhỏ xíu.",
    outroEn:
      "Elbow to elbow around the low table, everyone agreed the cramped apartment felt warmer than any grand restaurant.",
    outroVi:
      "Ngồi sát vai nhau quanh chiếc bàn thấp, ai nấy đều thấy căn phòng nhỏ ấm áp hơn bất kỳ nhà hàng sang trọng nào.",
  },
  {
    genre: "life",
    emoji: "🎵",
    titleEn: "Sharing Earbuds on a Long Bus Ride",
    titleVi: "Chia nhau đôi tai nghe trên chuyến xe buýt đường dài",
    speakers: ["Jude", "Nhu"],
    introEn:
      "Highway streetlights streaked past the tinted window as Jude offered Nhu his right earbud halfway through a three-hour ride home. Taking turns picking indie songs, they quietly discovered how closely their tastes aligned.",
    introVi:
      "Ánh đèn đường cao tốc lướt dài ngoài ô cửa kính tối màu khi Jude đưa cho Như một bên tai nghe giữa chuyến xe ba tiếng về nhà. Thay phiên nhau chọn những bản nhạc indie dịu êm, cả hai khẽ nhận ra gu thưởng thức của mình đồng điệu đến bất ngờ.",
    outroEn:
      "When the bus pulled into the central station, neither of them was quite ready for the playlist to end.",
    outroVi:
      "Khi xe cập bến trung tâm, chẳng ai trong hai người muốn danh sách nhạc ấy dừng lại một chút nào.",
  },
  {
    genre: "life",
    emoji: "🥭",
    titleEn: "The Neighbor Who Always Shares Fresh Mangoes",
    titleVi: "Người hàng xóm luôn chia sẻ những quả xoài chín thơm",
    speakers: ["Aunt Hoa", "Nick"],
    introEn:
      "Whenever Nick returned home tired from a late shift, a cheerful knock often meant Aunt Hoa was standing outside with a paper bag of ripe mangoes from her sister's orchard. In return, Nick always fixed her squeaky porch gate and carried heavy groceries upstairs.",
    introVi:
      "Mỗi lần Nick tan ca muộn mệt nhoài về đến cửa, tiếng gõ nhẹ vui vẻ thường báo hiệu cô Hoa đứng ngoài với túi xoài chín thơm từ vườn nhà em gái. Đáp lại, Nick luôn sửa giúp cô cánh cổng kêu cót két và xách những túi đồ nặng lên cầu thang.",
    outroEn:
      "Small acts of kindness across the hallway turned a quiet apartment block into a real neighborhood.",
    outroVi:
      "Những cử chỉ tử tế nhỏ bé ngang qua hành lang đã biến khu chung cư lặng lẽ thành một xóm giềng thực thụ.",
  },
  {
    genre: "life",
    emoji: "🌅",
    titleEn: "Watching the Sunrise After an All-Night Chat",
    titleVi: "Đón bình minh sau cuộc trò chuyện thâu đêm suốt sáng",
    speakers: ["Iris", "Viet"],
    introEn:
      "They had only meant to drink one pot of oolong tea after dinner, yet somehow the clock rolled past four in the morning. Stepping onto the quiet rooftop in oversized hoodies, Iris and Viet watched the skyline shift from deep indigo to peach.",
    introVi:
      "Cả hai chỉ định uống một ấm trà ô long sau bữa tối, vậy mà chẳng hiểu sao đồng hồ đã trôi qua bốn giờ sáng. Khoác áo nỉ rộng bước lên sân thượng yên bình, Iris và Việt ngắm đường chân trời chuyển dần từ xanh thẫm sang hồng cam.",
    outroEn:
      "They knew they would be hopelessly sleepy by noon, yet neither would have traded that golden morning for anything.",
    outroVi:
      "Cả hai biết chắc đến trưa sẽ buồn ngủ rũ rượi, nhưng chẳng ai muốn đánh đổi buổi sáng rực rỡ ấy lấy bất cứ thứ gì.",
  },
  {
    genre: "life",
    emoji: "🧥",
    titleEn: "Lending a Lucky Jacket Before a Big Day",
    titleVi: "Cho mượn chiếc áo khoác may mắn trước ngày trọng đại",
    speakers: ["Cole", "Xuan"],
    introEn:
      "Seeing how nervous Xuan looked before her audition, Cole pulled his favorite denim jacket off the hook and draped it over her shoulders. He swore it had carried him through three interviews and a nerve-wracking driving test.",
    introVi:
      "Thấy Xuân lo lắng trước buổi thử giọng quan trọng, Cole gỡ ngay chiếc áo khoác bò yêu thích trên móc xuống khoác lên vai cô. Anh quả quyết nó từng mang lại may mắn giúp mình vượt qua ba vòng phỏng vấn lẫn kỳ thi bằng lái căng thẳng.",
    outroEn:
      "Whether it was the jacket or Cole's unshakable faith in her, Xuan walked into the hall feeling ten feet tall.",
    outroVi:
      "Chẳng rõ nhờ chiếc áo hay nhờ niềm tin vững chắc của Cole, Xuân bước vào phòng thi với tâm thế tự tin ngút trời.",
  },
  {
    genre: "life",
    emoji: "🖌️",
    titleEn: "Choosing Living Room Paint Without Starting a Fight",
    titleVi: "Chọn màu sơn phòng khách mà vẫn giữ hòa khí",
    speakers: ["Freya", "Tan"],
    introEn:
      "Twenty nearly identical shades of warm white were taped across the plaster wall like a puzzle only experts could solve. Freya leaned toward \"morning oat\" while Tan insisted \"soft linen\" looked completely different under the lamp.",
    introVi:
      "Hai mươi mảnh giấy mẫu màu trắng ấm gần như y hệt nhau được dán kín tường như bài toán chỉ chuyên gia mới giải nổi. Freya nghiêng về sắc trắng yến mạch còn Tân khăng khăng màu vải lanh dịu nhìn khác hẳn dưới ánh đèn.",
    outroEn:
      "After laughing at how seriously they were debating eggshell tints, they picked one together and grabbed two rollers.",
    outroVi:
      "Sau khi bật cười vì sự nghiêm túc quá mức dành cho mấy sắc trắng, cả hai chốt chung một màu rồi cầm con lăn lên sơn ngay.",
  },
  {
    genre: "life",
    emoji: "📮",
    titleEn: "A Handwritten Postcard from Halfway Around the World",
    titleVi: "Tấm bưu thiếp viết tay gửi về từ nửa vòng trái đất",
    speakers: ["Cam", "Gabe"],
    introEn:
      "Buried beneath utility bills in her mailbox, Cam spotted a bright stamp featuring snow-capped mountains and Gabe's unmistakable slanted handwriting. Even in an era of instant video calls, holding ink that had crossed an ocean felt extraordinary.",
    introVi:
      "Nằm lọt thỏm dưới xấp hóa đơn điện nước trong hòm thư, Cầm nhìn thấy con tem rực rỡ in hình núi tuyết cùng nét chữ nghiêng không lẫn vào đâu của Gabe. Dù sống giữa thời đại gọi video tức thì, cầm trên tay nét mực vượt đại dương vẫn thật đặc biệt.",
    outroEn:
      "Cam pinned the postcard right beside her desk lamp, already planning the cheerful reply she would mail back.",
    outroVi:
      "Cầm ghim tấm bưu thiếp ngay cạnh đèn bàn, lòng đã nghĩ sẵn những dòng hồi âm vui vẻ sắp gửi ngược sang bên kia đại dương.",
  },
  {
    genre: "life",
    emoji: "✨",
    titleEn: "Catching Fireflies in the Back Garden",
    titleVi: "Ngắm đom đóm lập lòe trong khu vườn sau nhà",
    speakers: ["Bao Ngoc", "Tuan"],
    introEn:
      "After a humid country supper, Bao Ngoc led her cousin Tuan down the narrow garden path where tall grass met the bamboo fence. Dozens of tiny amber lights drifted lazily through the twilight like fallen stars.",
    introVi:
      "Sau bữa cơm tối nồng ấm ở quê, Bảo Ngọc dẫn người anh họ Tuấn men theo lối vườn hẹp nơi cỏ cao chạm hàng rào tre. Hàng chục đốm sáng vàng ấm bay lững lờ trong ánh hoàng hôn như những ngôi sao nhỏ rơi xuống mặt đất.",
    outroEn:
      "Without reaching for their phones once, they simply stood still and let the quiet magic sink in.",
    outroVi:
      "Chẳng ai lấy điện thoại ra chụp lấy một tấm, cả hai chỉ lặng yên đứng đó để vẻ đẹp bình yên thấm trọn vào lòng.",
  },
  {
    genre: "life",
    emoji: "🥂",
    titleEn: "Surprising Dad on His Retirement Evening",
    titleVi: "Bữa tiệc bất ngờ mừng bố ngày đầu nghỉ hưu",
    speakers: ["Dad", "Phuc"],
    introEn:
      "After thirty-five faithful years waking up at five every morning, Dad expected nothing more than a quiet bowl of soup on his final workday. Instead, Phuc opened the dining room doors to reveal an album of tributes from old coworkers and neighbors.",
    introVi:
      "Sau ba mươi lăm năm đều đặn thức dậy từ năm giờ sáng, bố chẳng mong gì hơn ngoài một bát canh yên bình vào ngày làm việc cuối cùng. Thế nhưng Phúc lại mở rộng cửa phòng ăn, hé lộ cuốn sổ lưu bút đầy lời tri ân từ đồng nghiệp cũ và hàng xóm.",
    outroEn:
      "Raising his glass with a proud smile, Dad joked that his very first retirement project would be sleeping in until nine.",
    outroVi:
      "Nâng ly cười đầy tự hào, bố đùa rằng dự án nghỉ hưu đầu tiên của ông sẽ là ngủ nướng thẳng giấc đến chín giờ sáng.",
  },
  {
    genre: "life",
    emoji: "🚲",
    titleEn: "Learning to Ride a Bike Again at Twenty-Five",
    titleVi: "Tập đi xe đạp lại từ đầu ở tuổi hai mươi lăm",
    speakers: ["Eva", "Hung"],
    introEn:
      "Embarrassed that she had never mastered two wheels as a kid, Eva gripped the handlebars tightly in the empty Sunday park. Jogging smoothly beside the saddle, Hung promised not to let go until she found her balance.",
    introVi:
      "Hơi ngại vì hồi nhỏ chưa từng đi thạo xe hai bánh, Eva nắm chặt tay lái giữa công viên sáng Chủ nhật vắng người. Chạy chậm ngay cạnh yên xe, Hùng hứa sẽ không buông tay cho đến khi cô giữ được thăng bằng.",
    outroEn:
      "When Eva glanced back and realized she had pedaled half the path solo, her triumphant cheer echoed across the trees.",
    outroVi:
      "Khi Eva ngoái lại và nhận ra mình đã tự đạp qua nửa đoạn đường, tiếng reo vui vỡ òa của cô vang vọng khắp rặng cây.",
  },
  {
    genre: "life",
    emoji: "🍵",
    titleEn: "A Quiet Promise Over Two Cups of Chamomile Tea",
    titleVi: "Lời hẹn dịu dàng bên hai tách trà hoa cúc ấm",
    speakers: ["Oanh", "Sora"],
    introEn:
      "After a whirlwind month when neither friend had barely paused to catch her breath, Oanh brewed a fragrant pot of chamomile tea at her kitchen island. Wrapping cold fingers around warm ceramic mugs, she and Sora finally slowed down to check in on each other.",
    introVi:
      "Sau một tháng quay cuồng chẳng kịp thở, Oanh pha một ấm trà hoa cúc thơm dịu bên đảo bếp nhỏ. Áp bàn tay lạnh quanh hai chiếc cốc gốm ấm nóng, cô và Sora cuối cùng cũng sống chậm lại để lắng nghe nhau.",
    outroEn:
      "They made a gentle pact to guard one unscheduled evening every single month, no matter how busy life grew.",
    outroVi:
      "Cả hai cùng lập lời hẹn nhẹ nhàng sẽ giữ riêng một buổi tối không lịch trình mỗi tháng, dù cuộc sống có bận rộn đến đâu.",
  },
];

export const BATCH2_BRIDGES: Record<"work" | "life", StoryBridge[]> = {
  work: [
    {
      en: "Before anyone even opened the meeting notes,",
      vi: "Trước khi có ai kịp mở sổ ghi chú cuộc họp,",
    },
    {
      en: "Glancing at the ticking deadline clock, I quickly reminded myself:",
      vi: "Liếc nhìn đồng hồ hạn chót đang chạy, mình vội tự nhủ:",
    },
    {
      en: "Right in the middle of the Q&A session, someone brought up a sharp point:",
      vi: "Ngay giữa phần hỏi đáp, có người nêu lên một điểm rất sắc bén:",
    },
    {
      en: "To keep the whole project on track, we agreed right away:",
      vi: "Để giữ cả dự án đi đúng tiến độ, tụi mình thống nhất ngay lập tức:",
    },
    {
      en: "Halfway through reviewing the final draft, a detail jumped off the screen:",
      vi: "Đang rà soát bản nháp cuối giữa chừng thì một chi tiết hiện rõ trên màn hình:",
    },
    {
      en: "Between sips of strong office coffee, we traded notes and realized:",
      vi: "Giữa vài ngụm cà phê văn phòng đậm đặc, tụi mình trao đổi và nhận ra:",
    },
    {
      en: "When the team lead asked for an honest status update, I spoke up:",
      vi: "Khi trưởng nhóm hỏi tình hình thực tế một cách thẳng thắn, mình lên tiếng:",
    },
    {
      en: "Surprisingly, the trickiest part of the whole assignment taught us something useful:",
      vi: "Thật bất ngờ, phần khó nhằn nhất của cả bài lại dạy tụi mình điều rất hữu ích:",
    },
    {
      en: "Just as we thought the inbox had finally calmed down for the day,",
      vi: "Ngay lúc tụi mình tưởng hộp thư cuối cùng cũng yên ắng trong ngày,",
    },
    {
      en: "Looking back at the whiteboard notes from this morning,",
      vi: "Nhìn lại những dòng ghi chú trên bảng trắng từ sáng nay,",
    },
    {
      en: "During our quick hallway debrief after the presentation,",
      vi: "Trong lúc trao đổi nhanh ngoài hành lang sau buổi thuyết trình,",
    },
    {
      en: "One mentor once gave me a piece of career advice that still sticks:",
      vi: "Một người cố vấn từng cho mình lời khuyên nghề nghiệp mà đến giờ vẫn nhớ mãi:",
    },
    {
      en: "Instead of panicking over the sudden schedule change,",
      vi: "Thay vì cuống lên trước sự thay đổi lịch trình đột ngột,",
    },
    {
      en: "With ten minutes left before the portal locked,",
      vi: "Khi chỉ còn mười phút nữa là cổng nộp bài đóng lại,",
    },
    {
      en: "Scrolling through the shared study guide one more time,",
      vi: "Lướt lại tài liệu ôn tập chung thêm một lần nữa,",
    },
    {
      en: "Honestly, the biggest relief of the entire workday came when we heard:",
      vi: "Thật lòng mà nói, khoảnh khắc nhẹ nhõm nhất cả ngày làm việc là khi tụi mình nghe:",
    },
    {
      en: "To make sure nobody missed a single requirement,",
      vi: "Để chắc chắn không ai bỏ sót dù chỉ một yêu cầu nhỏ,",
    },
    {
      en: "After testing three different approaches on the laptop,",
      vi: "Sau khi thử nghiệm ba cách tiếp cận khác nhau trên máy tính,",
    },
    {
      en: "While waiting for the conference call to reconnect,",
      vi: "Trong lúc chờ cuộc gọi họp trực tuyến kết nối lại,",
    },
    {
      en: "That one tough feedback comment actually sparked a breakthrough:",
      vi: "Chính lời góp ý thẳng thắn đó lại khơi ra một bước đột phá:",
    },
    {
      en: "Before wrapping up the study session for the night,",
      vi: "Trước khi khép lại buổi học nhóm tối hôm đó,",
    },
    {
      en: "Everyone around the desk nodded in agreement the moment we noticed:",
      vi: "Mọi người quanh bàn đều gật đầu đồng tình ngay khi tụi mình phát hiện:",
    },
    {
      en: "If there is one rule that saves every busy week, it is this:",
      vi: "Nếu có một nguyên tắc cứu nguy cho mọi tuần bận rộn, thì đó chính là:",
    },
    {
      en: "Walking out of the building at the end of a long shift, we smiled and said:",
      vi: "Bước ra khỏi tòa nhà sau một ngày dài căng sức, tụi mình mỉm cười bảo nhau:",
    },
  ],
  life: [
    {
      en: "Looking across the table with a warm smile, I finally admitted:",
      vi: "Nhìn sang phía đối diện với nụ cười ấm áp, mình cuối cùng cũng thú nhận:",
    },
    {
      en: "Right when the laughter started to settle down,",
      vi: "Ngay khi tiếng cười vừa lắng xuống đôi chút,",
    },
    {
      en: "It is funny how one tiny memory can bring everything rushing back:",
      vi: "Thật buồn cười khi chỉ một kỷ niệm nhỏ cũng có thể gọi cả bầu trời ký ức ùa về:",
    },
    {
      en: "Between sharing snacks and catching up on old times,",
      vi: "Giữa lúc chia nhau đồ ăn vặt và kể chuyện ngày xưa,",
    },
    {
      en: "Honestly, I had been waiting weeks to tell you this:",
      vi: "Thật lòng mà nói, mình đã chờ suốt mấy tuần để kể với cậu điều này:",
    },
    {
      en: "As the evening sky softened outside the window,",
      vi: "Khi bầu trời chiều dịu dần bên ngoài khung cửa sổ,",
    },
    {
      en: "You know me too well—of course the very next thing I thought was:",
      vi: "Cậu hiểu mình quá rõ rồi — dĩ nhiên điều tiếp theo mình nghĩ tới là:",
    },
    {
      en: "Hearing that made my whole mood brighten instantly:",
      vi: "Nghe vậy tự dưng tâm trạng của mình sáng bừng lên ngay lập tức:",
    },
    {
      en: "Before we even finished our first cups of tea,",
      vi: "Trước khi cả hai kịp uống cạn tách trà đầu tiên,",
    },
    {
      en: "Even after all this time, one thing has never changed between us:",
      vi: "Dù đã qua từng ấy thời gian, có một điều giữa tụi mình chưa bao giờ thay đổi:",
    },
    {
      en: "We both paused for a quiet second and realized something important:",
      vi: "Cả hai cùng lặng đi một giây rồi chợt nhận ra một điều thật ý nghĩa:",
    },
    {
      en: "If you had told us five years ago that we would be sitting here today,",
      vi: "Nếu năm năm trước có ai bảo hôm nay tụi mình sẽ ngồi đây thế này,",
    },
    {
      en: "Out of the blue, the conversation turned surprisingly heartfelt:",
      vi: "Bất chợt, cuộc trò chuyện lại chuyển sang hướng sâu lắng đến bất ngờ:",
    },
    {
      en: "Still chuckling at how ridiculous the whole moment was,",
      vi: "Vẫn còn bật cười trước khoảnh khắc dở khóc dở cười ấy,",
    },
    {
      en: "Sometimes the best comfort does not need grand speeches—just honesty:",
      vi: "Đôi khi sự an ủi tuyệt nhất chẳng cần lời hoa mỹ, chỉ cần sự chân thành:",
    },
    {
      en: "Walking side by side down the quiet neighborhood street,",
      vi: "Sánh bước bên nhau dọc con phố nhỏ yên bình,",
    },
    {
      en: "Just as we were about to wrap up the night and head home,",
      vi: "Ngay lúc cả nhóm sắp kết thúc buổi tối để ra về,",
    },
    {
      en: "It felt so good to be around people who truly listen:",
      vi: "Thật dễ chịu biết bao khi được ở bên những người thực sự lắng nghe mình:",
    },
    {
      en: "Holding onto that little keepsake reminded both of us:",
      vi: "Cầm trên tay món kỷ vật nhỏ ấy nhắc cả hai tụi mình nhớ rằng:",
    },
    {
      en: "No matter how chaotic the past month had been,",
      vi: "Dù tháng vừa qua có quay cuồng rối ren đến thế nào,",
    },
    {
      en: "Before making a wish and blowing out the candles,",
      vi: "Trước khi nhắm mắt ước nguyện và thổi tắt những ngọn nến,",
    },
    {
      en: "Half joking and half completely serious, I leaned over and said:",
      vi: "Nửa đùa nửa thật lòng, mình nghiêng người sang nói nhỏ:",
    },
    {
      en: "Looking around the cozy room filled with familiar faces,",
      vi: "Nhìn quanh căn phòng ấm cúng đầy những gương mặt thân quen,",
    },
    {
      en: "Let's promise each other one simple thing before tomorrow starts:",
      vi: "Hãy hứa với nhau một điều giản dị này trước khi ngày mai bắt đầu nhé:",
    },
  ],
};
