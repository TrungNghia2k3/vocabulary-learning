import type { RawStoryEntry, StoryBridge } from "./types";

export const BATCH9_STORIES: RawStoryEntry[] = [
  // ======================== PERSONALITY (NEGATIVE & NEUTRAL) (10 stories) ========================
  {
    topic: "Personality (Negative & Neutral)",
    emoji: "🧱",
    titleEn: "Navigating a Stubborn Teammate's Design Freeze",
    titleVi: "Ứng xử với đồng đội cứng đầu khi chốt thiết kế",
    speakers: ["Minh", "Claire"],
    introEn:
      "Two days before the client demo, Claire insisted on keeping a cluttered menu bar even after every usability tester stumbled over it. Rather than matching her stubborn tone, Minh laid out three short user clips side by side and asked what she would tweak first.",
    introVi:
      "Hai ngày trước buổi trình diễn với khách hàng, Claire khăng khăng giữ nguyên thanh menu rối mắt dù mọi người thử nghiệm đều lúng túng. Thay vì cứng đầu tranh cãi lại, Minh mở song song ba đoạn ghi hình ngắn của người dùng và hỏi cô sẽ chỉnh điểm nào đầu tiên.",
    outroEn:
      "Watching real users pause melted her defensiveness, proving that calm evidence moves mountains where arguing never can.",
    outroVi:
      "Nhìn người dùng thật ngập ngừng đã làm dịu sự phòng thủ của cô, chứng minh rằng bằng chứng điềm tĩnh luôn hiệu quả hơn tranh cãi.",
  },
  {
    topic: "Personality (Negative & Neutral)",
    emoji: "🚇",
    titleEn: "Keeping Cool Beside an Impatient Commuter",
    titleVi: "Giữ bình tĩnh cạnh hành khách nóng vội giờ cao điểm",
    speakers: ["Linh", "Omar"],
    introEn:
      "When the ticket kiosk froze during morning rush hour, a man behind Linh began sighing loudly and tapping his watch every five seconds. Instead of snapping back at his impatient pacing, Linh stepped aside with a steady smile while Omar calmly alerted the station attendant.",
    introVi:
      "Khi máy bán vé tự động bị treo vào giờ cao điểm buổi sáng, người đàn ông đứng sau Linh liên tục thở dài thật to và gõ đồng hồ cứ năm giây một lần. Thay vì nổi nóng trước thái độ sốt ruột ấy, Linh nhẹ nhàng nhường bước với nụ cười điềm đạm trong lúc Omar bình tĩnh gọi nhân viên nhà ga.",
    outroEn:
      "Once the screen rebooted, the stranger mumbled a sheepish apology and reminded them how contagious quiet patience can be.",
    outroVi:
      "Khi màn hình khởi động lại, vị khách lạ lí nhí xin lỗi và khiến cả hai nhận ra sự kiên nhẫn điềm tĩnh có sức lan tỏa lớn đến mức nào.",
  },
  {
    topic: "Personality (Negative & Neutral)",
    emoji: "🌧️",
    titleEn: "Living With a Moody Roommate During Finals",
    titleVi: "Sống chung với bạn cùng phòng thất thường mùa thi",
    speakers: ["Trang", "Hannah"],
    introEn:
      "All week, Hannah swung from cheerful karaoke at breakfast to slamming her bedroom door without a word by dusk. Knowing exam stress amplified every moody shift, Trang left a warm note on the fridge and agreed on quiet study hours neither of them would cross.",
    introVi:
      "Suốt cả tuần, Hannah thay đổi từ hào hứng hát nghêu ngao lúc ăn sáng sang đóng sầm cửa phòng không nói một lời khi chiều xuống. Hiểu rằng áp lực thi cử làm tính khí thất thường thêm rõ rệt, Trang để lại mảnh giấy ấm áp trên tủ lạnh và thống nhất khung giờ tự học yên tĩnh mà cả hai cùng tôn trọng.",
    outroEn:
      "Clear boundaries kept the apartment livable and taught them both not to take passing storm clouds personally.",
    outroVi:
      "Những ranh giới rõ ràng giúp căn hộ luôn dễ thở và dạy cả hai cách không tự làm mình tổn thương trước những cơn mưa tâm trạng thoáng qua.",
  },
  {
    topic: "Personality (Negative & Neutral)",
    emoji: "🎤",
    titleEn: "Facing an Arrogant Critic at the Book Launch",
    titleVi: "Đối diện nhà phê bình kiêu ngạo tại buổi ra mắt sách",
    speakers: ["Huy", "Victor"],
    introEn:
      "During the Q&A session, a well-known columnist leaned into the microphone and dismissed Huy's debut novel with an arrogant chuckle. Unrattled by the smug delivery, Huy thanked him politely for reading closely and invited Victor to share a specific passage that sparked the debate.",
    introVi:
      "Trong phần giao lưu hỏi đáp, một cây bút nổi tiếng ghé sát micro và gạt phăng tiểu thuyết đầu tay của Huy bằng nụ cười khẩy đầy ngạo mạn. Không hề nao núng trước thái độ trịch thượng ấy, Huy lịch sự cảm ơn ông đã đọc kỹ rồi mời Victor cùng phân tích một trích đoạn cụ thể đang gây tranh luận.",
    outroEn:
      "The room broke into warm applause, because quiet grace always outshines loud conceit.",
    outroVi:
      "Cả khán phòng vang lên tràng pháo tay ấm áp, bởi sự điềm đạm chân thành luôn tỏa sáng hơn vẻ tự phụ ồn ào.",
  },
  {
    topic: "Personality (Negative & Neutral)",
    emoji: "📋",
    titleEn: "Setting Boundaries With a Bossy Volunteer Lead",
    titleVi: "Đặt ranh giới với trưởng nhóm tình nguyện hách dịch",
    speakers: ["An", "Rachel"],
    introEn:
      "Halfway through packing charity food boxes, the floor coordinator started barking orders and redoing tasks An and Rachel had already finished neatly. Taking a breath, An pulled him aside for two minutes to clarify who owned each station so the crew could breathe again.",
    introVi:
      "Đang dở tay đóng gói các thùng thực phẩm thiện nguyện, điều phối viên bắt đầu ra lệnh gay gắt và làm lại cả những phần An và Rachel đã xếp gọn gàng. Hít sâu một hơi, An mời anh nói chuyện riêng hai phút để phân rõ trách nhiệm từng bàn cho cả nhóm bớt căng thẳng.",
    outroEn:
      "Once the roles were clear, the bossy micromanaging faded and the team packed twice as many boxes before noon.",
    outroVi:
      "Khi vai trò đã phân minh, thói thích kiểm soát cũng dịu hẳn đi và cả đội đóng xong lượng thùng gấp đôi trước giờ trưa.",
  },
  {
    topic: "Personality (Negative & Neutral)",
    emoji: "😏",
    titleEn: "Reading Between a Sarcastic Coworker's Remarks",
    titleVi: "Hiểu đúng ẩn ý sau những câu châm biếm nơi công sở",
    speakers: ["Vy", "Derek"],
    introEn:
      "Whenever a new timeline landed in the group chat, Derek replied with a sarcastic thumbs-up and a dry joke about miracles. Instead of rolling her eyes, Vy asked him over coffee what real bottleneck worried him beneath the cynical humor.",
    introVi:
      "Mỗi lần lịch trình mới xuất hiện trong nhóm trò chuyện, Derek lại thả biểu tượng ngón tay cái đầy mỉa mai kèm câu đùa khô khốc về phép màu. Thay vì phớt lờ bực dọc, Vy hẹn anh uống cà phê để hỏi thẳng nút thắt thực sự nào đang khiến anh lo lắng đằng sau giọng điệu hoài nghi ấy.",
    outroEn:
      "Once Derek felt genuinely heard, his sharp remarks turned into the most practical risk checklist on the whole team.",
    outroVi:
      "Khi Derek thấy mình thực sự được lắng nghe, những lời châm chọc sắc cạnh bỗng biến thành danh sách rà soát rủi ro hữu ích nhất của cả nhóm.",
  },
  {
    topic: "Personality (Negative & Neutral)",
    emoji: "🧾",
    titleEn: "Splitting Dinner With a Famously Stingy Cousin",
    titleVi: "Chia hóa đơn bữa tối với anh họ nổi tiếng keo kiệt",
    speakers: ["Khang", "Maya"],
    introEn:
      "Every family reunion ended the same way, with Cousin Bao mysteriously vanishing to the restroom the moment the bill reached the table. Tired of awkward silence around his stingy habit, Khang and Maya calmly used a bill-splitting app before dessert even arrived.",
    introVi:
      "Buổi họp mặt gia đình nào cũng kết thúc theo một kịch bản quen thuộc, khi anh họ Bảo đột ngột biến vào nhà vệ sinh đúng lúc hóa đơn vừa đặt lên bàn. Không muốn cả bàn phải ngại ngùng mãi vì tính keo kiệt ấy, Khang và Maya nhẹ nhàng mở ứng dụng chia tiền ngay trước khi món tráng miệng được mang ra.",
    outroEn:
      "Keeping the math transparent removed all resentment and let everyone enjoy the rest of the evening in good humor.",
    outroVi:
      "Sự minh bạch rõ ràng giúp xóa tan mọi khó chịu và để cả nhà tiếp tục tận hưởng phần còn lại của buổi tối trong tiếng cười vui vẻ.",
  },
  {
    topic: "Personality (Negative & Neutral)",
    emoji: "🗺️",
    titleEn: "Slowing Down an Impulsive Weekend Road Trip",
    titleVi: "Hãm phanh kịp lúc cho chuyến đi bốc đồng cuối tuần",
    speakers: ["Mai", "Lucas"],
    introEn:
      "At seven on Saturday morning, Lucas tossed a duffel bag into the trunk and announced they were driving five hours to the coast without checking weather or lodging. Laughing at his impulsive streak, Mai hid the car keys for ten minutes until they packed raincoats and booked a room.",
    introVi:
      "Bảy giờ sáng thứ Bảy, Lucas ném túi hành lý vào cốp xe rồi tuyên bố cả hai sẽ lái năm tiếng ra biển mà chẳng hề xem thời tiết hay đặt phòng. Bật cười trước tính bốc đồng của anh, Mai giữ chìa khóa xe đúng mười phút để cả hai kịp xếp áo mưa và chốt chỗ nghỉ.",
    outroEn:
      "When a coastal squall hit that evening, Lucas admitted that a dash of caution had saved his reckless adventure.",
    outroVi:
      "Khi cơn gió lốc ven biển ập đến vào buổi tối, Lucas đành thừa nhận một chút cẩn trọng đã cứu trọn chuyến phiêu lưu liều lĩnh của anh.",
  },
  {
    topic: "Personality (Negative & Neutral)",
    emoji: "🪴",
    titleEn: "Understanding a Reserved and Aloof New Neighbor",
    titleVi: "Thấu hiểu người hàng xóm mới kín đáo và có phần xa cách",
    speakers: ["Phúc", "Nora"],
    introEn:
      "For three months, the retired watchmaker next door barely nodded in the hallway, leaving half the building convinced he was cold and aloof. When Phúc and Nora offered him spare basil clippings without expecting small talk, his guarded posture softened into a quiet smile.",
    introVi:
      "Suốt ba tháng liền, người thợ sửa đồng hồ về hưu ở căn bên cạnh chỉ khẽ gật đầu ngoài hành lang, khiến nửa chung cư nghĩ ông lạnh lùng và khó gần. Khi Phúc và Nora tặng ông vài nhánh húng quế thừa mà không ép trò chuyện xã giao, dáng vẻ dè dặt ấy bỗng dịu lại thành nụ cười hiền.",
    outroEn:
      "A week later he left freshly sharpened kitchen shears on their mat, proving that reserved people often care deeply in silence.",
    outroVi:
      "Một tuần sau ông đặt chiếc kéo bếp vừa mài sắc bén trước cửa nhà họ, chứng minh rằng những người kín đáo thường quan tâm sâu sắc theo cách thật lặng lẽ.",
  },
  {
    topic: "Personality (Negative & Neutral)",
    emoji: "🔍",
    titleEn: "Balancing a Meticulous Editor With a Blunt Mentor",
    titleVi: "Cân bằng giữa biên tập viên tỉ mỉ và người cố vấn thẳng tính",
    speakers: ["Thảo", "Sam"],
    introEn:
      "Preparing her first magazine feature, Thảo spent hours revising commas for a meticulous copy editor while absorbing blunt critiques from Sam about pacing. Though the unfiltered feedback stung at first, separating tone from truth helped her spot every weak paragraph.",
    introVi:
      "Chuẩn bị cho bài phóng sự đầu tiên trên tạp chí, Thảo dành hàng giờ chỉnh từng dấu phẩy cho biên tập viên kỹ tính đồng thời tiếp nhận những lời góp ý thẳng tưng của Sam về nhịp bài. Dù lời nhận xét không hoa mỹ lúc đầu hơi nhói lòng, việc tách giọng điệu khỏi sự thật giúp cô nhận ra ngay mọi đoạn văn còn lỏng lẻo.",
    outroEn:
      "When the article went to press, she realized that picky eyes and plainspoken advice were gifts disguised as friction.",
    outroVi:
      "Khi bài báo lên khuôn in, cô hiểu rằng con mắt soi kỹ và lời khuyên thẳng thắn thực ra là món quà quý ẩn sau cảm giác va chạm ban đầu.",
  },

  // ======================== EMOTIONS & FEELINGS (10 stories) ========================
  {
    topic: "Emotions & Feelings",
    emoji: "💼",
    titleEn: "Calming Pre-Interview Nerves in the Lobby",
    titleVi: "Trấn an cơn hồi hộp trước giờ phỏng vấn ngoài sảnh",
    speakers: ["Lan", "David"],
    introEn:
      "Sitting in the glass reception area ten minutes early, Lan felt so nervous that her fingers trembled around her resume folder. A quick voice message from David reminded her to drop her shoulders, slow her exhale, and treat the chat like a two-way conversation.",
    introVi:
      "Ngồi ở sảnh kính sớm mười phút, Lan hồi hộp đến mức những ngón tay run nhẹ khi cầm tập hồ sơ. Một tin nhắn thoại ngắn từ David nhắc cô thả lỏng vai, thở ra thật chậm và xem buổi phỏng vấn như một cuộc trò chuyện hai chiều.",
    outroEn:
      "By the time the hiring manager called her name, the anxious knot in her chest had turned into steady, focused energy.",
    outroVi:
      "Đến lúc quản lý tuyển dụng gọi tên cô, cảm giác thắt chặt đầy lo âu trong lồng ngực đã chuyển hóa thành nguồn năng lượng bình tĩnh và tập trung.",
  },
  {
    topic: "Emotions & Feelings",
    emoji: "🎓",
    titleEn: "Breathing Easy Over Relieved Exam Results",
    titleVi: "Thở phào nhẹ nhõm khi kết quả kỳ thi hiện lên",
    speakers: ["Đức", "Chloe"],
    introEn:
      "After six sleepless weeks awaiting the national licensing scores, Đức hesitated with his cursor hovering over the portal login button. Standing beside his chair, Chloe squeezed his shoulder as the green pass banner flashed across the monitor.",
    introVi:
      "Sau sáu tuần mất ngủ chờ điểm thi chứng chỉ quốc gia, Đức chần chừ giữ con trỏ chuột ngay trên nút đăng nhập cổng thông tin. Đứng cạnh ghế anh, Chloe khẽ siết vai khi dòng thông báo đậu màu xanh lá hiện lên sáng rõ trên màn hình.",
    outroEn:
      "The wave of sheer relief left him laughing softly at his desk, amazed at how light his shoulders suddenly felt.",
    outroVi:
      "Cơn sóng nhẹ nhõm vỡ òa khiến anh bật cười khẽ ngay bên bàn học, ngạc nhiên vì đôi vai bỗng thấy nhẹ bẫng đến lạ.",
  },
  {
    topic: "Emotions & Feelings",
    emoji: "🎉",
    titleEn: "Unwrapping a Delighted Birthday Surprise at Dusk",
    titleVi: "Vỡ òa hân hoan trước bất ngờ sinh nhật lúc chạng vạng",
    speakers: ["Ngọc", "Ben"],
    introEn:
      "Ngọc expected nothing more than instant noodles after a long Tuesday shift, so stepping into a courtyard strung with warm fairy lights stopped her in her tracks. Seeing Ben hold a homemade mango cake surrounded by her closest friends left her completely delighted.",
    introVi:
      "Ngọc chẳng mong gì hơn một tô mì nóng sau ca làm thứ Ba dài lê thê, nên bước vào khoảng sân giăng đầy đèn dây ấm áp khiến cô sững người. Nhìn Ben bưng chiếc bánh xoài tự làm giữa vòng vây những người bạn thân nhất làm cô vui mừng khôn xiết.",
    outroEn:
      "Even after the candles melted down, that ecstatic rush of feeling genuinely celebrated stayed glowing all week.",
    outroVi:
      "Ngay cả khi nến đã tàn, cảm giác ngây ngất khi được trân trọng thật lòng ấy vẫn ấm áp theo cô suốt cả tuần.",
  },
  {
    topic: "Emotions & Feelings",
    emoji: "🙏",
    titleEn: "Writing Grateful Reflections Before Midnight",
    titleVi: "Viết những dòng biết ơn trước lúc nửa đêm",
    speakers: ["Tuấn"],
    introEn:
      "On New Year's Eve, Tuấn switched off his noisy group chats and opened a blank notebook beside a mug of roasted barley tea. Listing small kindnesses from strangers, coworkers, and family slowly shifted his restless mind into deep, quiet gratitude.",
    introVi:
      "Đêm giao thừa, Tuấn tắt thông báo các nhóm trò chuyện ồn ào rồi mở cuốn sổ trắng bên tách trà lúa mạch rang thơm ấm. Việc ghi lại từng cử chỉ tử tế nhỏ bé từ người lạ, đồng nghiệp và gia đình dần đưa tâm trí bồn chồn của anh về trạng thái biết ơn sâu lắng.",
    outroEn:
      "Closing the cover at twelve, he felt genuinely content with the year behind him and quietly hopeful for the one ahead.",
    outroVi:
      "Khép cuốn sổ lại đúng nửa đêm, anh thấy lòng mãn nguyện thật sự với năm cũ đã qua và tràn đầy hy vọng dịu dàng cho chặng đường phía trước.",
  },
  {
    topic: "Emotions & Feelings",
    emoji: "🚗",
    titleEn: "Stuck in a Frustrated Friday Traffic Jam",
    titleVi: "Kẹt cứng đầy bực bội trong dòng xe chiều thứ Sáu",
    speakers: ["Hương", "Ethan"],
    introEn:
      "A broken traffic light turned the avenue into a sea of glowing red brake lights just as Hương and Ethan raced to catch an evening concert. Gripping the steering wheel, Ethan grew visibly frustrated until Hương queued up their favorite comedy podcast and passed him a tangerine.",
    introVi:
      "Chiếc đèn giao thông hỏng biến cả đại lộ thành biển đèn phanh đỏ rực đúng lúc Hương và Ethan đang vội đi xem buổi hòa nhạc tối. Nắm chặt vô lăng, Ethan tỏ rõ vẻ bực bội cho đến khi Hương bật tập podcast hài yêu thích và bóc cho anh một quả quýt ngọt.",
    outroEn:
      "They missed the opening song by five minutes, yet arriving calm and laughing beat walking in furious.",
    outroVi:
      "Họ lỡ mất bài mở màn năm phút, nhưng bước vào khán phòng với tâm trạng vui vẻ vẫn hơn hẳn mang theo cơn giận dữ.",
  },
  {
    topic: "Emotions & Feelings",
    emoji: "📼",
    titleEn: "Wandering Through a Nostalgic Childhood Street",
    titleVi: "Dạo bước trên con phố tuổi thơ đong đầy hoài niệm",
    speakers: ["Quân", "Mei"],
    introEn:
      "Walking past the corner stationery shop where he used to buy comic books, Quân slowed down as the scent of grilled corn drifted from a street cart. Every faded signboard stirred a bittersweet, nostalgic ache that he happily shared with Mei along the quiet lane.",
    introVi:
      "Đi ngang qua tiệm văn phòng phẩm góc phố nơi anh từng mua truyện tranh, Quân chậm bước khi mùi bắp nướng thoang thoảng bay ra từ xe hàng rong. Từng tấm biển hiệu bạc màu gợi lên nỗi hoài niệm bâng khuâng mà anh say sưa kể lại cho Mei dọc con hẻm nhỏ.",
    outroEn:
      "Taking a photo by the old banyan tree reminded him that memories stay warm even when neighborhoods grow up.",
    outroVi:
      "Chụp một tấm ảnh bên gốc đa cũ nhắc anh nhớ rằng ký ức luôn ấm áp ngay cả khi khu phố xưa đã đổi thay nhiều.",
  },
  {
    topic: "Emotions & Feelings",
    emoji: "📚",
    titleEn: "Turning an Overwhelmed Monday Into Quiet Focus",
    titleVi: "Biến thứ Hai quá tải thành sự tập trung bình thản",
    speakers: ["Yến", "Leo"],
    introEn:
      "Forty unread emails and three urgent deadlines greeted Yến at nine o'clock, leaving her feeling bewildered and completely overwhelmed. Seeing her stare blankly at the screen, Leo slid over a sticky note with just three boxes and told her to pick only the first task.",
    introVi:
      "Bốn mươi bức thư chưa đọc cùng ba hạn chót gấp gáp đón chờ Yến lúc chín giờ sáng, khiến cô hoang mang và choáng ngợp hoàn toàn. Thấy cô nhìn màn hình trân trân, Leo đẩy sang tờ giấy nhớ vẽ đúng ba ô vuông và bảo cô chỉ cần chọn việc đầu tiên.",
    outroEn:
      "Checking off that single small box broke the panic and carried her smoothly through the rest of the afternoon.",
    outroVi:
      "Đánh dấu xong ô vuông nhỏ đầu tiên đã phá tan cơn hoảng loạn và giúp cô trôi chảy vượt qua suốt buổi chiều còn lại.",
  },
  {
    topic: "Emotions & Feelings",
    emoji: "🎭",
    titleEn: "Standing Amazed and Thrilled at the First Curtain Call",
    titleVi: "Ngỡ ngàng và phấn khởi trong tràng pháo tay hạ màn đầu tiên",
    speakers: ["Kiên", "Sofia"],
    introEn:
      "Backstage before the community theater premiere, Kiên felt uneasy about forgetting his final monologue under the bright spotlights. Yet when the last line landed cleanly and the audience rose cheering, both he and Sofia stood amazed and thrilled under the stage lights.",
    introVi:
      "Sau cánh gà trước đêm công diễn của sân khấu cộng đồng, Kiên bất an sợ mình quên mất đoạn độc thoại cuối dưới ánh đèn chói mắt. Thế nhưng khi câu thoại cuối vang lên trọn vẹn và cả khán phòng đứng dậy reo hò, cả anh lẫn Sofia đều kinh ngạc và phấn khởi dưới ánh đèn rực rỡ.",
    outroEn:
      "Walking home with flowers in his arms, he felt prouder of conquering his fear than of the applause itself.",
    outroVi:
      "Ôm bó hoa đi bộ về nhà, anh thấy tự hào vì đã chiến thắng nỗi sợ của chính mình còn hơn cả những tràng vỗ tay.",
  },
  {
    topic: "Emotions & Feelings",
    emoji: "🎻",
    titleEn: "Moving Past a Disappointed Audition With Hopeful Resolve",
    titleVi: "Vượt qua buổi thử giọng hụt hẫng bằng niềm hy vọng mới",
    speakers: ["Phương", "Noah"],
    introEn:
      "Reading the polite rejection email from the youth orchestra left Phương deeply disappointed as she packed away her violin bow. Sitting beside her on the park bench, Noah listened quietly without rushing her sadness before pointing out the autumn audition dates.",
    introVi:
      "Đọc bức thư từ chối lịch sự từ dàn nhạc trẻ khiến Phương hụt hẫng nặng nề khi cất cây vĩ kéo đàn vào hộp. Ngồi bên cô trên ghế đá công viên, Noah lặng lẽ lắng nghe mà không thúc giục nỗi buồn qua mau, rồi mới nhẹ nhàng chỉ cho cô lịch tuyển chọn mùa thu.",
    outroEn:
      "By sunset, the sting had softened into quiet determination, leaving her surprisingly hopeful about practicing again tomorrow.",
    outroVi:
      "Đến lúc hoàng hôn, cảm giác hụt hẫng đã dịu thành quyết tâm lặng lẽ, khiến cô bất ngờ thấy tràn đầy hy vọng cho buổi tập ngày mai.",
  },
  {
    topic: "Emotions & Feelings",
    emoji: "🕯️",
    titleEn: "Finding a Peaceful Evening After an Exhausted Week",
    titleVi: "Tìm lại buổi tối bình yên sau một tuần kiệt sức",
    speakers: ["Bình", "Emma"],
    introEn:
      "After five consecutive overtime shifts, Bình collapsed onto the sofa too exhausted even to choose a movie. Emma dimmed the hallway lamp, brewed chamomile tea, and opened the balcony door so soft night air could drift across the living room.",
    introVi:
      "Sau năm ngày tăng ca liên tiếp, Bình ngả phịch xuống ghế sofa, mệt nhoài đến mức chẳng còn sức chọn phim để xem. Emma giảm bớt ánh đèn hành lang, pha ấm trà hoa cúc rồi mở cửa ban công để làn gió đêm êm dịu tràn vào phòng khách.",
    outroEn:
      "For an entire hour nobody checked a phone, and that peaceful stillness restored more strength than ten cups of coffee.",
    outroVi:
      "Suốt một tiếng đồng hồ chẳng ai chạm vào điện thoại, và khoảng lặng bình yên ấy hồi phục sức lực hơn cả mười ly cà phê.",
  },

  // ======================== APPEARANCE & PHYSICAL (10 stories) ========================
  {
    topic: "Appearance & Physical",
    emoji: "💄",
    titleEn: "A Last-Minute Makeover Night Before the Gala",
    titleVi: "Đêm tân trang phút chót trước buổi dạ tiệc",
    speakers: ["Nhi", "Grace"],
    introEn:
      "Two hours before the charity gala, Nhi stared at her reflection feeling pale and worn out after a week of late deadlines. Grace swept in with a warm blush brush, pinned Nhi's hair into a neat chignon, and paired her navy dress with delicate pearl drops.",
    introVi:
      "Hai tiếng trước buổi dạ tiệc thiện nguyện, Nhi nhìn mình trong gương với vẻ xanh xao mệt mỏi sau một tuần chạy hạn chót khuya. Grace nhanh tay dặm chút má hồng tươi tắn, búi gọn tóc Nhi đầy thanh thoát và phối chiếc váy xanh đậm cùng đôi khuyên ngọc trai tinh tế.",
    outroEn:
      "Stepping back from the mirror, Nhi looked so radiant and refreshed that her confidence returned before she even reached the door.",
    outroVi:
      "Lùi lại ngắm mình trong gương, Nhi rạng rỡ và tươi tắn đến mức sự tự tin đã quay trở lại ngay trước khi cô kịp bước ra cửa.",
  },
  {
    topic: "Appearance & Physical",
    emoji: "👔",
    titleEn: "Cracking the Formal Dress Code at the Tailor's Shop",
    titleVi: "Chinh phục chuẩn mực trang phục trang trọng ở tiệm may",
    speakers: ["Nam", "Oliver"],
    introEn:
      "Invited to his first black-tie awards dinner, Nam worried his old office blazer looked too boxy and dull beside the formal dress code. Inside a sunlit tailoring shop, Oliver measured his shoulders carefully and picked a slim charcoal jacket with crisp satin lapels.",
    introVi:
      "Được mời dự lễ trao giải trang trọng đầu tiên trong đời, Nam lo chiếc áo khoác công sở cũ trông quá cứng nhắc và nhạt nhòa so với quy định trang phục. Trong tiệm may ngập nắng, Oliver đo vai anh cẩn thận rồi chọn dáng áo xám than gọn gàng với ve cổ sa tanh sắc nét.",
    outroEn:
      "Seeing himself well-dressed and handsome in a tailored fit taught Nam how deeply good proportions lift a person's posture.",
    outroVi:
      "Nhìn mình bảnh bao và chỉnh tề trong bộ đồ vừa vặn giúp Nam hiểu phom dáng chuẩn có thể nâng tầm thần thái đến nhường nào.",
  },
  {
    topic: "Appearance & Physical",
    emoji: "🕶️",
    titleEn: "Spotting Striking Street Fashion Along the Arcade",
    titleVi: "Bắt gặp phong cách đường phố nổi bật dọc khu phố đi bộ",
    speakers: ["Chi", "Kenji"],
    introEn:
      "Sketchbooks in hand, Chi and Kenji sat outside a glass café watching weekend crowds stroll past the historic shopping arcade. One silver-haired artist in a tailored crimson trench coat and vintage boots looked so striking that every passerby turned for a second glance.",
    introVi:
      "Cầm sổ phác thảo trên tay, Chi và Kenji ngồi ngoài quán cà phê kính ngắm dòng người cuối tuần dạo qua khu phố mua sắm cổ. Một nghệ sĩ tóc bạc khoác chiếc áo măng tô đỏ thẫm cắt may sắc sảo cùng đôi bốt cổ điển trông nổi bật đến mức ai đi ngang cũng ngoái nhìn.",
    outroEn:
      "Kenji filled three pages with silhouettes, noting how fearless personal style always stands out effortlessly.",
    outroVi:
      "Kenji vẽ kín ba trang sổ với những đường nét phác họa, nhận ra phong cách cá nhân táo bạo luôn thu hút ánh nhìn một cách tự nhiên.",
  },
  {
    topic: "Appearance & Physical",
    emoji: "🖼️",
    titleEn: "Arriving at an Elegant Candlelit Gallery Opening",
    titleVi: "Bước vào buổi khai mạc triển lãm thanh lịch dưới ánh nến",
    speakers: ["Tâm", "Clara"],
    introEn:
      "Soft violin music drifted beneath tall arched ceilings as guests arrived for the autumn photography exhibition. Wearing a flowing emerald silk gown, Clara looked effortlessly elegant beside Tâm's understated linen suit.",
    introVi:
      "Tiếng vĩ cầm êm ái vang lên dưới vòm trần cao khi khách mời lần lượt bước vào triển lãm nhiếp ảnh mùa thu. Khoác chiếc váy lụa màu xanh ngọc bích mềm mại, Clara toát lên vẻ thanh lịch tự nhiên bên cạnh bộ vest vải lanh tinh giản của Tâm.",
    outroEn:
      "Under the warm gallery track lights, the whole evening felt as polished and gorgeous as the framed portraits on the walls.",
    outroVi:
      "Dưới ánh đèn triển lãm ấm áp, cả buổi tối trông tinh tế và lộng lẫy chẳng kém gì những bức chân dung đóng khung trên tường.",
  },
  {
    topic: "Appearance & Physical",
    emoji: "🎒",
    titleEn: "Rewriting a Scruffy First Impression on Campus",
    titleVi: "Thay đổi ấn tượng đầu tiên lôi thôi nơi giảng đường",
    speakers: ["Hoàng", "Maya"],
    introEn:
      "On orientation day, Hoàng sprinted into the seminar room straight from an overnight bus with scruffy sneakers and a wrinkled collar. Before the first group presentation, Maya helped him iron a clean oxford shirt and trade his frayed backpack for a neat canvas tote.",
    introVi:
      "Ngày định hướng đầu khóa, Hoàng chạy vội vào phòng hội thảo ngay khi vừa xuống xe đêm với đôi giày lôi thôi và cổ áo nhàu nhĩ. Trước buổi thuyết trình nhóm đầu tiên, Maya giúp anh ủi phẳng chiếc áo sơ mi trắng tinh và đổi chiếc ba lô sờn rách sang túi vải gọn gàng.",
    outroEn:
      "When he walked up to the podium looking sharp and composed, even the strict professor nodded with fresh respect.",
    outroVi:
      "Khi anh bước lên bục thuyết trình với diện mạo chỉnh tề và đĩnh đạc, ngay cả vị giáo sư khó tính cũng gật đầu đầy thiện cảm.",
  },
  {
    topic: "Appearance & Physical",
    emoji: "💐",
    titleEn: "Photographing a Radiant Bride in Morning Light",
    titleVi: "Bắt trọn khoảnh khắc cô dâu rạng rỡ trong nắng sớm",
    speakers: ["Diệp", "Liam"],
    introEn:
      "Sunlight spilled through the courtyard shutters as Diệp adjusted her aperture for the bridal portraits. Slender in a lace-trimmed áo dài, the bride laughed effortlessly at Liam's quiet joke, her smile glowing more radiant than any studio flash could mimic.",
    introVi:
      "Nắng sớm tràn qua cửa chớp ngoài sân khi Diệp chỉnh khẩu độ cho loạt ảnh cưới buổi sáng. Thanh mảnh trong tà áo dài viền ren tinh xảo, cô dâu bật cười tự nhiên trước câu đùa nhẹ của Liam, nụ cười rạng rỡ hơn bất kỳ ánh đèn phòng chụp nào có thể tạo ra.",
    outroEn:
      "Reviewing the camera screen together, they knew those candid frames captured true charm better than stiff poses ever would.",
    outroVi:
      "Cùng xem lại màn hình máy ảnh, cả hai biết những khung hình tự nhiên ấy lưu giữ nét duyên dáng thật sự hơn mọi dáng chụp gượng gạo.",
  },
  {
    topic: "Appearance & Physical",
    emoji: "🧥",
    titleEn: "Restoring a Shabby Vintage Coat Into Neat Perfection",
    titleVi: "Hồi sinh chiếc áo khoác cổ sờn cũ thành diện mạo gọn gàng",
    speakers: ["Long", "Ava"],
    introEn:
      "Tucked on the bottom rack of a thrift stall, the wool overcoat looked shabby with loose buttons and a faded hem. Seeing its sturdy tailoring underneath, Ava replaced the tarnished snaps while Long steamed every seam until the fabric lay crisp and neat.",
    introVi:
      "Nằm khuất ở giá thấp nhất trong tiệm đồ cũ, chiếc áo khoác len trông tồi tàn với hàng khuy lỏng lẻo và gấu áo sờn bạc. Nhận ra phom may chắc chắn bên trong, Ava thay toàn bộ cúc xỉn màu còn Long là hơi từng đường may cho tới khi mặt vải phẳng phiu tươm tất.",
    outroEn:
      "By the time Long tried it on outside the shop, nobody could believe the charming coat had cost less than a fancy dinner.",
    outroVi:
      "Khi Long khoác thử ra ngoài tiệm, chẳng ai tin được chiếc áo duyên dáng ấy lại có giá còn rẻ hơn một bữa tối sang trọng.",
  },
  {
    topic: "Appearance & Physical",
    emoji: "🩰",
    titleEn: "Admiring a Graceful Dancer's Effortless Poise",
    titleVi: "Ngắm nhìn dáng vẻ uyển chuyển đầy thanh thoát của vũ công",
    speakers: ["Huyền", "Marco"],
    introEn:
      "From the rehearsal balcony, Huyền and Marco watched the petite lead soloist glide across the polished oak studio floor. Despite looking delicate at first glance, her athletic balance and graceful turns held the entire troupe completely spellbound.",
    introVi:
      "Từ ban công phòng tập, Huyền và Marco chăm chú dõi theo nghệ sĩ múa chính dáng người nhỏ nhắn lướt nhẹ trên sàn gỗ sồi bóng loáng. Dù thoạt nhìn có vẻ mảnh mai thanh tú, khả năng giữ thăng bằng khỏe khoắn cùng những vòng xoay duyên dáng của cô khiến cả đoàn múa không rời mắt.",
    outroEn:
      "Marco whispered that true beauty on stage lives in the quiet discipline behind every fluid movement.",
    outroVi:
      "Marco khẽ nói rằng vẻ đẹp đích thực trên sân khấu nằm ở kỷ luật thầm lặng đằng sau từng chuyển động mềm mại.",
  },
  {
    topic: "Appearance & Physical",
    emoji: "🥾",
    titleEn: "Greeting a Rugged and Tanned Trail Guide at Dawn",
    titleVi: "Gặp gỡ người dẫn đường phong trần rám nắng lúc bình minh",
    speakers: ["Sơn", "Tessa"],
    introEn:
      "Waiting at the canyon trailhead, Sơn and Tessa spotted their mountain guide striding up the gravel track with a canvas pack slung over one shoulder. Tall, stocky, and deeply tanned from years outdoors, his rugged features immediately inspired confidence before the climb began.",
    introVi:
      "Chờ sẵn ở đầu đường mòn hẻm núi, Sơn và Tessa thấy người dẫn đường sải bước trên lối sỏi với chiếc ba lô vải bạt khoác hờ một bên vai. Cao lớn, chắc nịch và rám nắng sau nhiều năm gắn bó với thiên nhiên, diện mạo phong trần rắn rỏi của anh lập tức đem lại cảm giác yên tâm trước giờ leo núi.",
    outroEn:
      "Watching his sturdy stride over loose rocks made them grateful to have a seasoned local leading the way.",
    outroVi:
      "Nhìn bước chân vững chãi của anh trên những đoạn đá trượt khiến cả hai thầm biết ơn vì có một người bản địa dày dạn kinh nghiệm dẫn lối.",
  },
  {
    topic: "Appearance & Physical",
    emoji: "🏃",
    titleEn: "Catching Up With a Youthful and Vibrant Old Coach",
    titleVi: "Gặp lại vị huấn luyện viên cũ vẫn trẻ trung tràn đầy sức sống",
    speakers: ["Đạt", "Julia"],
    introEn:
      "Ten years after graduating, Đạt expected his former track coach to have slowed down, yet he found her leading a sunrise stretching circle by the lake. Even with laugh lines framing her eyes, her vibrant energy and athletic stride made her look remarkably youthful.",
    introVi:
      "Mười năm sau ngày ra trường, Đạt cứ ngỡ vị huấn luyện viên điền kinh năm xưa đã nghỉ ngơi nhiều hơn, nào ngờ lại thấy bà đang dẫn dắt nhóm giãn cơ đón bình minh ven hồ. Dù khóe mắt đã điểm vài nếp nhăn cười, nguồn năng lượng tươi tắn cùng bước chạy khỏe khoắn vẫn khiến bà trông trẻ trung đến bất ngờ.",
    outroEn:
      "Jogging a warm-up lap beside her, Đạt and Julia agreed that curiosity and daily movement keep anyone glowing at any age.",
    outroVi:
      "Chạy khởi động một vòng bên cạnh bà, Đạt và Julia đồng tình rằng tinh thần ham sống và vận động mỗi ngày giúp bất kỳ ai cũng luôn rạng rỡ ở mọi độ tuổi.",
  },

  // ======================== DIFFICULTY / LOGIC & WORK (10 stories) ========================
  {
    topic: "Difficulty / Logic & Work",
    emoji: "🗂️",
    titleEn: "Untangling a Complex Migration Before Launch Day",
    titleVi: "Gỡ rối kế hoạch chuyển đổi hệ thống phức tạp trước ngày ra mắt",
    speakers: ["Khôi", "Priya"],
    introEn:
      "Three overlapping spreadsheets and ten legacy billing rules made the database migration look hopelessly complex on Monday morning. Grabbing two whiteboard markers, Khôi and Priya mapped every dependency step by step until a clear, logical sequence emerged.",
    introVi:
      "Ba bảng tính chồng chéo cùng mười quy tắc thanh toán cũ khiến việc chuyển đổi cơ sở dữ liệu trông phức tạp đến mức bế tắc vào sáng thứ Hai. Cầm hai cây bút bảng trắng, Khôi và Priya vẽ lại từng mối liên kết theo trình tự cho tới khi lộ ra một lộ trình mạch lạc và hợp lý.",
    outroEn:
      "Breaking a giant tangle into five straightforward checkpoints turned a dreaded week into their cleanest release of the year.",
    outroVi:
      "Chia nhỏ mớ rối khổng lồ thành năm mốc đơn giản dễ kiểm soát đã biến tuần lễ đáng ngại ấy thành đợt phát hành suôn sẻ nhất trong năm.",
  },
  {
    topic: "Difficulty / Logic & Work",
    emoji: "📖",
    titleEn: "Decoding Ambiguous Instructions in a Lab Manual",
    titleVi: "Làm rõ những hướng dẫn mơ hồ trong sổ tay thí nghiệm",
    speakers: ["My", "Daniel"],
    introEn:
      "Halfway through calibrating the sensor kit, My and Daniel stalled over a vague paragraph that never stated whether the dial turned clockwise or left. Instead of guessing blindly, they cross-checked the wiring diagram and called the lab technician for an accurate confirmation.",
    introVi:
      "Đang dở tay hiệu chỉnh bộ cảm biến, My và Daniel khựng lại trước một đoạn hướng dẫn mơ hồ không hề nói rõ phải xoay núm theo chiều kim đồng hồ hay ngược lại. Thay vì đoán mò, cả hai đối chiếu sơ đồ đấu dây rồi gọi kỹ thuật viên phòng thí nghiệm để xác nhận chính xác.",
    outroEn:
      "Adding two crystal-clear diagrams in the margin saved the next semester's students from the exact same confusion.",
    outroVi:
      "Vẽ thêm hai sơ đồ thật rõ ràng bên lề sổ đã giúp nhóm sinh viên học kỳ sau tránh hoàn toàn cơn lúng túng tương tự.",
  },
  {
    topic: "Difficulty / Logic & Work",
    emoji: "📐",
    titleEn: "Shaping an Ambitious Idea Into a Feasible Plan",
    titleVi: "Biến ý tưởng lớn thành bản kế hoạch khả thi",
    speakers: ["Trung", "Elena"],
    introEn:
      "The neighborhood rooftop garden pitch sounded dazzling on slides, yet its initial budget was wildly impractical for a volunteer group. Over two evenings with calculators and seed catalogs, Trung and Elena trimmed the frills until they had a practical, feasible blueprint.",
    introVi:
      "Đề án vườn rau sân thượng của khu phố nghe thật lung linh trên bản trình chiếu, nhưng ngân sách ban đầu lại hoàn toàn thiếu thực tế đối với một nhóm tình nguyện. Suốt hai buổi tối bên máy tính và danh mục hạt giống, Trung và Elena lược bỏ các hạng mục rườm rà để chốt được bản thiết kế thiết thực và khả thi.",
    outroEn:
      "Presenting realistic costs and a phased timeline won unanimous approval from the building committee in ten minutes.",
    outroVi:
      "Trình bày chi phí sát thực tế cùng tiến độ chia giai đoạn đã giúp đề án được ban quản trị chung cư thông qua tuyệt đối chỉ trong mười phút.",
  },
  {
    topic: "Difficulty / Logic & Work",
    emoji: "🖨️",
    titleEn: "Catching an Obvious Mistake Five Minutes Before Print",
    titleVi: "Phát hiện lỗi hiển nhiên đúng năm phút trước giờ in",
    speakers: ["Hà", "Max"],
    introEn:
      "Exhausted after polishing twenty glossy brochure pages, the design team was ready to upload the final file to the print house. Doing one slow read-aloud check, Hà froze when she spotted an obvious typo right across the event date on the front cover.",
    introVi:
      "Mệt nhoài sau khi trau chuốt hai mươi trang tờ rơi bóng đẹp, cả nhóm thiết kế đã sẵn sàng gửi tệp cuối sang nhà in. Khi đọc to rà soát chậm rãi thêm một lượt, Hà khựng lại khi phát hiện lỗi gõ sai rành rành ngay trên ngày tổ chức ở trang bìa.",
    outroEn:
      "Max fixed the numeral in thirty seconds, thanking her for proving that fresh eyes catch what tired brains skip over.",
    outroVi:
      "Max sửa lại con số chỉ trong ba mươi giây, cảm ơn cô vì đã chứng minh một đôi mắt tỉnh táo luôn phát hiện điều mà đầu óc mệt mỏi dễ bỏ qua.",
  },
  {
    topic: "Difficulty / Logic & Work",
    emoji: "🦺",
    titleEn: "Explaining Mandatory Safety Rules to New Interns",
    titleVi: "Giải thích quy định an toàn bắt buộc cho thực tập sinh mới",
    speakers: ["Vũ", "Sophie"],
    introEn:
      "On their first morning inside the robotics workshop, two interns wondered which checklist steps were optional and which ones were strictly mandatory. Walking them past the laser cutter, Vũ explained clearly why protective goggles and dual shut-off checks were non-negotiable.",
    introVi:
      "Vào buổi sáng đầu tiên trong xưởng robot, hai thực tập sinh thắc mắc bước nào trong danh sách kiểm tra là tùy chọn và bước nào bắt buộc tuyệt đối. Dẫn họ đi qua máy cắt laser, Vũ giải thích rành mạch vì sao kính bảo hộ và quy trình kiểm tra ngắt điện kép là điều không thể bỏ qua.",
    outroEn:
      "Sophie noted every essential rule in bold on her lanyard card so good habits became effortless by week two.",
    outroVi:
      "Sophie ghi đậm từng quy tắc cốt lõi lên thẻ đeo cổ để thói quen an toàn trở nên tự nhiên không cần gắng sức ngay từ tuần thứ hai.",
  },
  {
    topic: "Difficulty / Logic & Work",
    emoji: "🧩",
    titleEn: "Solving an Intricate Escape-Room Puzzle Under Pressure",
    titleVi: "Giải mã câu đố tinh vi trong phòng thoát hiểm dưới áp lực thời gian",
    speakers: ["Lâm", "Jake"],
    introEn:
      "With twelve minutes left on the glowing wall timer, the brass clockwork lock looked far too intricate to crack by brute force. Stepping back from the noisy clues, Lâm noticed a coherent pattern linking the painted constellations to three wooden keys in Jake's hand.",
    introVi:
      "Chỉ còn mười hai phút trên đồng hồ đếm ngược phát sáng trên tường, ổ khóa đồng kiểu đồng hồ trông quá tinh vi để có thể thử bừa. Lùi lại tách khỏi mớ manh mối nhiễu loạn, Lâm nhận ra quy luật chặt chẽ nối các chòm sao vẽ trên tường với ba chiếc chìa gỗ trên tay Jake.",
    outroEn:
      "The final latch clicked open with ninety seconds to spare, proving that calm logic always beats frantic guessing.",
    outroVi:
      "Chốt khóa cuối cùng bật mở khi vẫn còn dư chín mươi giây, chứng minh tư duy bình tĩnh luôn thắng cách đoán mò vội vã.",
  },
  {
    topic: "Difficulty / Logic & Work",
    emoji: "✂️",
    titleEn: "Trimming a Redundant Report Into a Concise Brief",
    titleVi: "Rút gọn bản báo cáo dư thừa thành bản tóm tắt súc tích",
    speakers: ["Thư", "Owen"],
    introEn:
      "Facing a forty-page quarterly packet stuffed with repetitive charts, Owen dreaded spending his entire Sunday summarizing it for leadership. Working together, Thư deleted every redundant table and distilled the vital findings onto two sharp, comprehensive pages.",
    introVi:
      "Đối mặt với tập báo cáo quý dày bốn mươi trang đầy những biểu đồ lặp lại, Owen ngao ngán khi nghĩ phải dành cả Chủ nhật để tóm tắt cho ban lãnh đạo. Cùng nhau rà lại, Thư cắt bỏ mọi bảng biểu dư thừa và cô đọng các phát hiện sống còn vào đúng hai trang súc tích mà vẫn bao quát.",
    outroEn:
      "The executives read every word before the meeting even started and praised the brief as the clearest update of the quarter.",
    outroVi:
      "Ban giám đốc đọc trọn từng dòng ngay trước giờ họp và khen đây là bản cập nhật rõ ràng nhất trong cả quý.",
  },
  {
    topic: "Difficulty / Logic & Work",
    emoji: "⚙️",
    titleEn: "Turning a Chaotic Inventory Sheet Into an Efficient System",
    titleVi: "Biến bảng tồn kho hỗn loạn thành hệ thống vận hành hiệu quả",
    speakers: ["Cường", "Nina"],
    introEn:
      "For months, tracking bakery supplies had been tedious and chaotic because half the orders lived on paper receipts and half on random chat threads. Over one quiet afternoon, Cường and Nina built an innovative barcode log that updated stock counts automatically.",
    introVi:
      "Nhiều tháng liền, việc theo dõi nguyên liệu tiệm bánh vừa tẻ nhạt vừa lộn xộn vì nửa đơn hàng nằm trên hóa đơn giấy còn nửa kia rải rác trong các đoạn tin nhắn. Trong một buổi chiều yên ắng, Cường và Nina dựng lên sổ mã vạch sáng tạo tự động cập nhật tồn kho mỗi lần xuất nhập.",
    outroEn:
      "Cutting weekly stocktaking from three hours down to twenty minutes made their small kitchen far more productive.",
    outroVi:
      "Rút ngắn thời gian kiểm kê hằng tuần từ ba tiếng xuống còn hai mươi phút giúp gian bếp nhỏ năng suất hơn trông thấy.",
  },
  {
    topic: "Difficulty / Logic & Work",
    emoji: "⚖️",
    titleEn: "Navigating a Controversial Proposal With Constructive Logic",
    titleVi: "Xử lý đề xuất gây tranh cãi bằng lập luận mang tính xây dựng",
    speakers: ["Oanh", "Alex"],
    introEn:
      "Shifting the studio to a four-day flexible schedule sparked a controversial debate where half the staff worried about missed client calls. Rather than choosing sides emotionally, Oanh and Alex ran a two-week pilot and presented constructive metrics on response times.",
    introVi:
      "Đề xuất chuyển văn phòng sang lịch làm việc linh hoạt bốn ngày gây ra cuộc tranh cãi gay gắt khi nửa nhân sự lo sẽ lỡ cuộc gọi của khách hàng. Thay vì chọn phe theo cảm tính, Oanh và Alex chạy thử nghiệm hai tuần rồi trình bày các số liệu mang tính xây dựng về tốc độ phản hồi.",
    outroEn:
      "Clear numbers replaced heated assumptions and helped the team craft a balanced policy everyone trusted.",
    outroVi:
      "Những con số minh bạch đã thay thế các suy đoán nóng nảy và giúp cả tập thể xây dựng được chính sách cân bằng mà ai cũng tin tưởng.",
  },
  {
    topic: "Difficulty / Logic & Work",
    emoji: "✅",
    titleEn: "Passing a Rigorous Audit Through Consistent Preparation",
    titleVi: "Vượt qua đợt kiểm định nghiêm ngặt nhờ sự chuẩn bị nhất quán",
    speakers: ["Hải", "Zoe"],
    introEn:
      "Preparing the clinic for an annual quality inspection felt demanding, with every sterilization log checked down to the exact timestamp. Because Hải and Zoe had kept consistent weekly records instead of cramming at the last minute, the rigorous review went smoothly from start to finish.",
    introVi:
      "Chuẩn bị cho đợt kiểm định chất lượng thường niên của phòng khám thật khắt khe, khi từng sổ theo dõi tiệt trùng đều bị đối chiếu đến từng phút. Nhờ Hải và Zoe duy trì việc ghi chép nhất quán mỗi tuần thay vì làm đối phó phút chót, buổi đánh giá nghiêm ngặt đã diễn ra suôn sẻ từ đầu tới cuối.",
    outroEn:
      "Receiving a spotless report confirmed that steady daily discipline beats heroic last-minute scrambles every single time.",
    outroVi:
      "Nhận bản đánh giá không một vết xước khẳng định rằng kỷ luật đều đặn mỗi ngày luôn hơn hẳn những cú nước rút vội vã phút cuối.",
  },

  // ======================== ENVIRONMENT / WEATHER & PLACES (10 stories) ========================
  {
    topic: "Environment / Weather & Places",
    emoji: "🌴",
    titleEn: "Cooling Down on a Humid Coastal Afternoon",
    titleVi: "Hạ nhiệt trong buổi chiều ven biển ẩm nóng",
    speakers: ["Trinh", "Marco"],
    introEn:
      "By two o'clock, the coastal avenue felt so humid that damp air clung to their sleeves as soon as they stepped off the ferry. Duct-taping their map flat against the salt breeze, Trinh and Marco ducked into a shaded coconut stall overlooking the glistening bay.",
    introVi:
      "Mới hai giờ chiều, con đường ven biển đã ẩm nóng đến mức hơi nước dinh dính bám vào tay áo ngay khi họ vừa rời bến phà. Gấp gọn tấm bản đồ trước gió biển, Trinh và Marco tấp vào quán dừa tươi rợp bóng nhìn ra mặt vịnh lấp lánh.",
    outroEn:
      "Cracking open ice-cold coconuts while palm fronds swayed overhead made the muggy heat melt away in minutes.",
    outroVi:
      "Thưởng thức trái dừa mát lạnh trong lúc tán dừa rì rào trên đầu khiến cái oi ẩm khó chịu tan biến chỉ sau vài phút.",
  },
  {
    topic: "Environment / Weather & Places",
    emoji: "🏔️",
    titleEn: "Brewing Coffee on a Chilly Mountain Morning",
    titleVi: "Pha cà phê giữa buổi sáng miền núi se lạnh",
    speakers: ["Phong", "Lily"],
    introEn:
      "Frosty mist hovered above the terraced pines as Phong unzipped the cabin porch door into the chilly highland air. Wrapping their fingers around tin mugs of dark drip coffee, he and Lily watched pink dawn light slowly warm the valley below.",
    introVi:
      "Làn sương lạnh bảng lảng trên những đồi thông khi Phong mở cửa hiên gỗ bước ra bầu không khí cao nguyên se lạnh. Áp hai bàn tay quanh chiếc cốc thiếc đựng cà phê phin nóng hổi, anh và Lily ngắm ánh bình minh hồng nhạt dần sưởi ấm thung lũng bên dưới.",
    outroEn:
      "Neither of them spoke for ten full minutes, soaking in the crisp silence that only high mountain mornings bring.",
    outroVi:
      "Cả hai im lặng suốt mười phút liền, tận hưởng trọn vẹn vẻ tĩnh lặng trong trẻo chỉ những buổi sáng trên núi cao mới có.",
  },
  {
    topic: "Environment / Weather & Places",
    emoji: "🏜️",
    titleEn: "Packing Extra Water for an Arid Desert Trail",
    titleVi: "Mang thêm nước cho cung đường sa mạc khô cằn",
    speakers: ["Tùng", "Sarah"],
    introEn:
      "Red sandstone arches rose starkly against a cloudless sky where the arid desert wind dried every drop of sweat within seconds. Heeding the ranger's warning, Tùng and Sarah started at sunrise with wide hats and twice as much water as they thought they needed.",
    introVi:
      "Những vòm đá sa thạch đỏ vươn cao nổi bật trên nền trời không gợn mây, nơi ngọn gió sa mạc khô cằn làm bay hơi từng giọt mồ hôi chỉ trong vài giây. Làm theo lời dặn của kiểm lâm, Tùng và Sarah khởi hành từ lúc mặt trời mọc với mũ rộng vành và lượng nước gấp đôi dự tính.",
    outroEn:
      "Reaching the canyon overlook before midday heat peaked rewarded them with sweeping golden views and plenty of energy left.",
    outroVi:
      "Lên tới điểm ngắm hẻm núi trước khi nắng trưa gay gắt nhất đã thưởng cho họ khung cảnh vàng rực bao la mà sức lực vẫn dồi dào.",
  },
  {
    topic: "Environment / Weather & Places",
    emoji: "⛵",
    titleEn: "Sketching at a Breezy Lakeside Café",
    titleVi: "Vẽ ký họa bên quán cà phê ven hồ lộng gió",
    speakers: ["Ngân", "Theo"],
    introEn:
      "Gentle ripples danced across the water as a breezy afternoon wind fluttered the pages of Ngân's watercolor pad. Anchoring the corners with two smooth pebbles, Theo ordered iced lemon tea while they painted sailboats drifting toward the distant bridge.",
    introVi:
      "Những gợn sóng nhỏ lăn tăn trên mặt nước khi làn gió chiều thoáng mát thổi lật từng trang sổ màu nước của Ngân. Dùng hai viên sỏi nhẵn chặn góc giấy, Theo gọi hai ly trà chanh đá trong lúc cả hai phác họa những cánh buồm trôi về phía cây cầu xa.",
    outroEn:
      "Even with a tiny smudge of blue paint on her sleeve, Ngân called that airy lakeside afternoon her favorite weekend memory.",
    outroVi:
      "Dù tay áo dính một vệt màu xanh nhỏ, Ngân vẫn gọi buổi chiều ven hồ lộng gió ấy là ký ức cuối tuần đẹp nhất của mình.",
  },
  {
    topic: "Environment / Weather & Places",
    emoji: "☁️",
    titleEn: "Reading Through a Quiet Overcast Weekend",
    titleVi: "Đọc sách suốt cuối tuần trời u ám dịu mát",
    speakers: ["Hạnh", "Toby"],
    introEn:
      "A solid blanket of silver clouds kept the sky overcast from breakfast until dusk, turning the whole neighborhood hush and unhurried. Instead of complaining about canceled beach plans, Hạnh and Toby dragged two floor cushions beside the window with thick novels and cinnamon buns.",
    introVi:
      "Tầng mây bạc phủ kín khiến bầu trời u ám từ sáng tới chiều tối, làm cả khu phố trở nên tĩnh lặng và chậm rãi hẳn đi. Thay vì tiếc nuối chuyến đi biển bị hoãn, Hạnh và Toby kéo hai chiếc đệm ngồi cạnh khung cửa sổ cùng những cuốn tiểu thuyết dày và bánh cuộn quế ấm thơm.",
    outroEn:
      "Soft gray light turned out to be the finest excuse imaginable for doing nothing faster than turning a page.",
    outroVi:
      "Ánh sáng xám dịu ấy hóa ra lại là cái cớ tuyệt vời nhất để chẳng làm gì vội hơn việc thong thả lật từng trang sách.",
  },
  {
    topic: "Environment / Weather & Places",
    emoji: "🌳",
    titleEn: "Escaping a Congested Urban Avenue for a Tranquil Park",
    titleVi: "Rời đại lộ đô thị tắc nghẽn để vào công viên yên bình",
    speakers: ["Dũng", "Iris"],
    introEn:
      "Horns blared along the congested urban boulevard where delivery vans and scooters crept bumper to bumper through the afternoon glare. Ducking through a stone archway just one block over, Dũng and Iris stepped into a tranquil botanical garden shaded by bamboo groves.",
    introVi:
      "Tiếng còi xe inh ỏi vang khắp đại lộ đô thị tắc nghẽn nơi xe tải giao hàng và xe máy nhích từng chút một dưới nắng chiều. Rẽ qua cổng vòm đá chỉ cách đó một dãy phố, Dũng và Iris bước vào khu vườn bách thảo yên bình rợp bóng trúc xanh.",
    outroEn:
      "Listening to koi splash in the stone pond reminded them how close stillness hides inside even the loudest city.",
    outroVi:
      "Nghe tiếng cá chép khẽ quẫy trong hồ đá nhắc họ rằng sự bình yên luôn ẩn mình thật gần ngay giữa đô thị ồn ã nhất.",
  },
  {
    topic: "Environment / Weather & Places",
    emoji: "🏮",
    titleEn: "Exploring a Bustling Night Market Near the Harbor",
    titleVi: "Khám phá khu chợ đêm nhộn nhịp gần bến cảng",
    speakers: ["Vân", "Ryan"],
    introEn:
      "As twilight settled over the piers, the harbor promenade transformed into a bustling night market glowing with paper lanterns and sizzling woks. Weaving between cheerful vendors and laughing families, Vân guided Ryan straight to a steaming stall serving grilled scallops.",
    introVi:
      "Khi hoàng hôn buông xuống bến tàu, lối đi ven cảng bỗng hóa thành khu chợ đêm nhộn nhịp rực sáng đèn lồng giấy và tiếng chảo xèo xèo. Len lỏi giữa những tiểu thương niềm nở và các gia đình vui vẻ, Vân dẫn Ryan thẳng tới quầy sò điệp nướng nghi ngút khói.",
    outroEn:
      "Balancing skewers in one hand and lime juice in the other, Ryan declared the lively waterfront the heartbeat of the town.",
    outroVi:
      "Một tay cầm xiên nướng, tay kia cầm ly nước chanh, Ryan khẳng định khu chợ ven cảng tấp nập này chính là nhịp đập sôi động nhất của thị trấn.",
  },
  {
    topic: "Environment / Weather & Places",
    emoji: "🌾",
    titleEn: "Crossing a Barren Ridge Into a Fertile Highland Valley",
    titleVi: "Vượt sống núi cằn cỗi sang thung lũng cao nguyên màu mỡ",
    speakers: ["Thành", "Kate"],
    introEn:
      "For the first two hours, their jeep rattled over a windswept, barren ridge where only hardy thornbushes survived among gray boulders. Rounding the final hairpin turn, Thành and Kate gasped as the road opened onto a lush, fertile valley quilted with emerald tea hills and terraced rice fields.",
    introVi:
      "Suốt hai giờ đầu, chiếc xe vượt qua sống núi cằn cỗi lộng gió nơi chỉ vài bụi gai nhỏ trụ nổi giữa những tảng đá xám. Vừa qua khúc cua tay áo cuối cùng, Thành và Kate ồ lên ngỡ ngàng khi trước mắt mở ra thung lũng cao nguyên màu mỡ trải đầy đồi chè xanh mướt và ruộng bậc thang.",
    outroEn:
      "Seeing barren rock give way to thriving green crops showed them just how dramatically one mountain crest can reshape a climate.",
    outroVi:
      "Chứng kiến vách đá khô cằn nhường chỗ cho cánh đồng xanh tốt giúp họ thấy chỉ một rặng núi thôi cũng đủ làm đổi thay cả vùng khí hậu.",
  },
  {
    topic: "Environment / Weather & Places",
    emoji: "⛈️",
    titleEn: "Waiting Out a Stormy Evening at a Remote Cabin",
    titleVi: "Trú qua đêm mưa bão trong căn nhà gỗ hẻo lánh",
    speakers: ["Lộc", "Anna"],
    introEn:
      "Miles from the nearest paved highway, their remote timber lodge shuddered slightly as a stormy gale rattled the wooden shutters. Stacking dry cedar logs beside the hearth, Lộc and Anna cooked lentil soup on a camp stove while rain hammered the tin roof overhead.",
    introVi:
      "Cách con đường nhựa gần nhất hàng dặm, căn nhà gỗ hẻo lánh khẽ rung lên khi cơn gió bão quật mạnh vào cửa chớp. Xếp gọn củi tuyết tùng khô cạnh lò sưởi, Lộc và Anna nấu nồi súp đậu trên bếp dã ngoại trong lúc mưa gõ rào rạt lên mái tôn phía trên.",
    outroEn:
      "Waking up to sparkling pines and wet mountain trails made their wild, off-grid night feel wonderfully cozy.",
    outroVi:
      "Thức dậy giữa rặng thông long lanh giọt nước và lối mòn sau mưa khiến đêm bão tách biệt ấy trở thành kỷ niệm ấm cúng khó quên.",
  },
  {
    topic: "Environment / Weather & Places",
    emoji: "🚲",
    titleEn: "Cycling Along a Rural Lane Beneath a Scorching Sky",
    titleVi: "Đạp xe trên đường làng thôn quê dưới nắng như thiêu",
    speakers: ["Quỳnh", "Cole"],
    introEn:
      "By ten in the morning, the open countryside lane felt scorching as sunlight bounced off white gravel beside golden lotus ponds. Pausing beneath a rural bamboo grove where cicadas hummed lazily, Quỳnh and Cole splashed cool well water onto their wrists before pedaling onward.",
    introVi:
      "Mới mười giờ sáng, con đường quê thoáng đãng đã nóng như thiêu khi nắng hắt lên nền sỏi trắng bên những đầm sen vàng rực. Dừng chân dưới lũy tre làng râm ran tiếng ve trưa, Quỳnh và Cole vốc nước giếng mát lạnh rửa cổ tay trước khi tiếp tục đạp xe.",
    outroEn:
      "Slowing down in the village shade taught them to match the unhurried rhythm of rural summers instead of fighting the sun.",
    outroVi:
      "Nghỉ chậm lại dưới bóng tre làng giúp họ hòa vào nhịp sống thong thả của mùa hè thôn quê thay vì cố sức chống lại cái nắng gắt.",
  },
];

export const BATCH9_BRIDGES: Record<
  | "Personality (Negative & Neutral)"
  | "Emotions & Feelings"
  | "Appearance & Physical"
  | "Difficulty / Logic & Work"
  | "Environment / Weather & Places",
  StoryBridge[]
> = {
  "Personality (Negative & Neutral)": [
    {
      en: "Trying to stay patient while talking through a tense disagreement, I noticed:",
      vi: "Cố gắng giữ kiên nhẫn khi trao đổi qua một bất đồng căng thẳng, tôi nhận thấy:",
    },
    {
      en: "Reflecting honestly on why that conversation rubbed everyone the wrong way, she remarked:",
      vi: "Nhìn nhận thẳng thắn vì sao cuộc trò chuyện ấy khiến mọi người khó chịu, cô ấy nhận xét:",
    },
    {
      en: "Stepping back to separate a person's rough habits from their real intentions, he observed:",
      vi: "Lùi lại một bước để tách thói quen khó chịu khỏi ý định thật của một người, anh ấy nhận xét:",
    },
    {
      en: "Comparing notes after a long meeting with several strong personalities, we agreed:",
      vi: "Trao đổi lại sau buổi họp dài với nhiều cá tính mạnh, chúng tôi đồng tình rằng:",
    },
    {
      en: "Learning how to set calm boundaries without starting an argument, my friend advised:",
      vi: "Học cách đặt ranh giới điềm tĩnh mà không gây tranh cãi, người bạn tôi khuyên:",
    },
    {
      en: "Smiling wryly at a quirky habit we had all noticed before, someone pointed out:",
      vi: "Mỉm cười nhẹ trước một nét tính cách kỳ lạ mà ai cũng từng để ý, có người chỉ ra:",
    },
    {
      en: "Trying not to jump to harsh conclusions about someone I barely knew, I reminded myself:",
      vi: "Cố không vội kết luận gay gắt về một người mình mới quen, tôi tự nhắc bản thân:",
    },
    {
      en: "Talking over coffee about how stressful days bring out our sharper edges, she admitted:",
      vi: "Trò chuyện bên ly cà phê về cách những ngày áp lực làm lộ ra góc cạnh gay gắt của mỗi người, cô ấy thừa nhận:",
    },
    {
      en: "Looking closely at the difference between healthy caution and closed-off pride, he noted:",
      vi: "Nhìn kỹ sự khác biệt giữa thận trọng lành mạnh và cái tôi khép kín, anh ấy lưu ý:",
    },
    {
      en: "Whenever a stubborn standoff threatens to derail our teamwork, I try to remember:",
      vi: "Mỗi khi sự bướng bỉnh có nguy cơ làm chệch hướng công việc nhóm, tôi cố nhớ rằng:",
    },
    {
      en: "Sharing an honest story about a trait I used to struggle with myself, I confessed:",
      vi: "Chia sẻ câu chuyện thật lòng về một nét tính cách chính mình từng phải rèn lại, tôi thú nhận:",
    },
    {
      en: "Appreciating how nuanced people can be once you look past the surface, we concluded:",
      vi: "Trân trọng sự đa chiều của con người khi ta nhìn sâu hơn vẻ bề ngoài, chúng tôi kết luận:",
    },
  ],
  "Emotions & Feelings": [
    {
      en: "Taking a quiet breath to put what my heart was feeling into words, I whispered:",
      vi: "Hít một hơi thật nhẹ để gọi thành lời cảm xúc trong lòng mình, tôi khẽ nói:",
    },
    {
      en: "Looking back on that unforgettable moment with a warm smile, she shared:",
      vi: "Nhìn lại khoảnh khắc khó quên ấy với nụ cười ấm áp, cô ấy chia sẻ:",
    },
    {
      en: "Checking in on how we were really holding up after such a long day, he admitted:",
      vi: "Hỏi thăm xem cả hai thực sự cảm thấy thế nào sau một ngày dài như vậy, anh ấy thừa nhận:",
    },
    {
      en: "Feeling the tension finally melt away from my shoulders, I realized:",
      vi: "Cảm nhận sự căng thẳng cuối cùng cũng tan khỏi đôi vai, tôi chợt nhận ra:",
    },
    {
      en: "Sitting together in comfortable silence while the evening settled in, we felt:",
      vi: "Ngồi bên nhau trong khoảng lặng dễ chịu khi buổi tối buông xuống, chúng tôi cảm thấy:",
    },
    {
      en: "Writing a few honest lines in my journal before turning off the lamp, I noted:",
      vi: "Viết vài dòng thật lòng vào nhật ký trước khi tắt đèn đi ngủ, tôi ghi lại:",
    },
    {
      en: "Hearing the news we had waited weeks to receive, my friend exclaimed:",
      vi: "Nghe tin tức mà cả hai đã mong chờ suốt nhiều tuần, người bạn tôi thốt lên:",
    },
    {
      en: "Pausing outside the doorway to steady my racing pulse, I told myself:",
      vi: "Dừng lại bên ngưỡng cửa để điều hòa nhịp tim đang đập nhanh, tôi tự nhủ:",
    },
    {
      en: "Talking openly about the highs and lows that caught us off guard this week, she said:",
      vi: "Tâm sự cởi mở về những vui buồn bất ngờ trong tuần qua, cô ấy nói:",
    },
    {
      en: "Noticing how a single kind gesture shifted the mood of the whole room, I thought:",
      vi: "Nhận ra chỉ một cử chỉ tử tế cũng làm đổi thay bầu không khí cả căn phòng, tôi thầm nghĩ:",
    },
    {
      en: "Letting the initial shock pass so we could see things more gently, he remarked:",
      vi: "Để cơn sững sờ ban đầu dịu xuống rồi nhìn mọi việc nhẹ nhàng hơn, anh ấy nhận xét:",
    },
    {
      en: "Closing out the night with a fuller, calmer heart than before, we agreed:",
      vi: "Khép lại buổi tối với tâm trạng bình an và trọn vẹn hơn trước, chúng tôi đồng ý:",
    },
  ],
  "Appearance & Physical": [
    {
      en: "Glancing across the sunlit room as the guests began to arrive, she remarked:",
      vi: "Đưa mắt nhìn quanh căn phòng ngập nắng khi khách mời bắt đầu bước vào, cô ấy nhận xét:",
    },
    {
      en: "Adjusting the collar in front of the full-length mirror before heading out, I noticed:",
      vi: "Chỉnh lại cổ áo trước chiếc gương toàn thân trước khi ra ngoài, tôi để ý thấy:",
    },
    {
      en: "Studying the small details of posture, fabric, and light like a photographer, he observed:",
      vi: "Quan sát từng chi tiết nhỏ từ dáng đứng, chất vải đến ánh sáng như một nhiếp ảnh gia, anh ấy nhận xét:",
    },
    {
      en: "Complimenting the effortless way the outfit came together, my friend smiled and said:",
      vi: "Khen ngợi cách phối đồ tự nhiên mà tinh tế ấy, bạn tôi mỉm cười bảo:",
    },
    {
      en: "Catching sight of a familiar figure walking briskly down the avenue, we pointed out:",
      vi: "Bắt gặp bóng dáng quen thuộc đang sải bước nhanh nhẹn dọc đại lộ, chúng tôi chỉ ra:",
    },
    {
      en: "Comparing the before-and-after photos side by side, everyone agreed:",
      vi: "Đặt hai bức ảnh trước và sau cạnh nhau để so sánh, mọi người đều công nhận:",
    },
    {
      en: "Noticing how much sharper a neat fit makes even a simple outfit look, the tailor explained:",
      vi: "Thấy rõ một phom dáng gọn gàng khiến ngay cả bộ đồ đơn giản cũng trở nên sắc nét hơn, người thợ may giải thích:",
    },
    {
      en: "Watching the crowd stroll past our corner café table, she whispered admiringly:",
      vi: "Ngắm dòng người dạo bước qua bàn cà phê góc phố, cô ấy khẽ nói đầy ngưỡng mộ:",
    },
    {
      en: "Describing the unmistakable first impression left at the doorway, I recalled:",
      vi: "Kể lại ấn tượng đầu tiên khó lẫn ngay từ lúc bước qua cánh cửa, tôi nhớ lại:",
    },
    {
      en: "Looking closely at the natural warmth in their expression, he added:",
      vi: "Nhìn kỹ nét tươi tắn tự nhiên trên gương mặt họ, anh ấy nói thêm:",
    },
    {
      en: "Picking out accessories that matched the mood of the evening, my stylist suggested:",
      vi: "Chọn những món phụ kiện hài hòa với không khí buổi tối, người tư vấn trang phục gợi ý:",
    },
    {
      en: "Realizing how strongly confidence shines through every physical detail, we noted:",
      vi: "Nhận ra sự tự tin tỏa sáng rõ rệt qua từng chi tiết ngoại hình, chúng tôi ghi nhận:",
    },
  ],
  "Difficulty / Logic & Work": [
    {
      en: "Sketching the whole workflow across the whiteboard to spot the bottleneck, I explained:",
      vi: "Vẽ toàn bộ quy trình lên bảng trắng để tìm nút thắt, tôi giải thích:",
    },
    {
      en: "Reviewing the project checklist line by line before signing off, she pointed out:",
      vi: "Rà soát danh sách công việc từng dòng một trước khi chốt duyệt, cô ấy chỉ ra:",
    },
    {
      en: "Testing whether our assumptions actually held up under real numbers, he concluded:",
      vi: "Kiểm chứng xem các giả định của nhóm có đứng vững trước số liệu thực tế hay không, anh ấy kết luận:",
    },
    {
      en: "Trimming away every unnecessary step so the team could focus, our lead reminded us:",
      vi: "Cắt gọn mọi bước thừa thãi để cả nhóm tập trung vào trọng tâm, trưởng nhóm nhắc chúng tôi:",
    },
    {
      en: "Pausing to double-check a tricky detail before hitting submit, I warned:",
      vi: "Dừng lại kiểm tra kỹ thêm một chi tiết hóc búa trước khi bấm gửi, tôi lưu ý:",
    },
    {
      en: "Comparing two competing solutions on speed, cost, and clarity, we realized:",
      vi: "So sánh hai phương án cạnh tranh nhau về tốc độ, chi phí và độ rõ ràng, chúng tôi nhận ra:",
    },
    {
      en: "Breaking a daunting problem down into small, manageable pieces, my mentor advised:",
      vi: "Chia nhỏ một bài toán khó nhằn thành từng phần vừa sức, người cố vấn khuyên:",
    },
    {
      en: "Reading through the client brief with a highlighter in hand, she observed:",
      vi: "Đọc kỹ bản yêu cầu của khách hàng với cây bút đánh dấu trên tay, cô ấy nhận xét:",
    },
    {
      en: "Reflecting on why this sprint ran so much smoother than the last one, he noted:",
      vi: "Suy ngẫm vì sao chặng làm việc này trôi chảy hơn hẳn lần trước, anh ấy nhận xét:",
    },
    {
      en: "Asking one simple clarifying question that unlocked the entire room, someone remarked:",
      vi: "Đặt một câu hỏi làm rõ đơn giản nhưng tháo gỡ được nút thắt cho cả phòng, có người nhận xét:",
    },
    {
      en: "Balancing creative ambition with what our schedule can truly support, we agreed:",
      vi: "Cân bằng giữa tham vọng sáng tạo và những gì tiến độ thực sự cho phép, chúng tôi đồng thuận:",
    },
    {
      en: "Summarizing the core takeaway in two clean sentences for the team, I wrote:",
      vi: "Tóm lược điểm mấu chốt bằng hai câu ngắn gọn cho cả nhóm, tôi viết:",
    },
  ],
  "Environment / Weather & Places": [
    {
      en: "Stepping outside to feel the air before planning our route, I remarked:",
      vi: "Bước ra ngoài cảm nhận bầu không khí trước khi lên lộ trình, tôi nhận xét:",
    },
    {
      en: "Gazing out the train window as the landscape slowly transformed, she observed:",
      vi: "Nhìn qua khung cửa sổ tàu hỏa khi cảnh sắc bên ngoài dần đổi khác, cô ấy nhận xét:",
    },
    {
      en: "Checking the sky and adjusting our layers at the trailhead, he reminded me:",
      vi: "Ngước nhìn bầu trời rồi chỉnh lại áo khoác ngay đầu lối mòn, anh ấy nhắc tôi:",
    },
    {
      en: "Pausing on the scenic overlook to take in the surrounding atmosphere, we noticed:",
      vi: "Dừng chân trên điểm ngắm cảnh để cảm nhận trọn vẹn không gian xung quanh, chúng tôi để ý thấy:",
    },
    {
      en: "Comparing the quiet pace of this neighborhood to the busy downtown streets, she shared:",
      vi: "So sánh nhịp sống êm ả của khu này với những con phố trung tâm đông đúc, cô ấy chia sẻ:",
    },
    {
      en: "Finding a shaded spot to rest and watch the afternoon weather roll by, I said:",
      vi: "Tìm một góc râm mát dừng chân ngắm thời tiết buổi chiều chuyển mình, tôi nói:",
    },
    {
      en: "Listening to the sounds of wind, water, and distant traffic blending together, he noted:",
      vi: "Lắng nghe tiếng gió, tiếng nước và nhịp phố xa xa hòa quyện vào nhau, anh ấy lưu ý:",
    },
    {
      en: "Taking a deep breath of the local air as soon as we arrived, my travel partner exclaimed:",
      vi: "Hít một hơi thật sâu bầu không khí địa phương ngay khi vừa đặt chân tới, bạn đồng hành của tôi thốt lên:",
    },
    {
      en: "Looking across the map to see how geography shapes each region's climate, our guide explained:",
      vi: "Chỉ lên bản đồ để thấy địa hình định hình khí hậu từng vùng ra sao, hướng dẫn viên giải thích:",
    },
    {
      en: "Savoring the contrast between the weather outdoors and our cozy corner inside, we agreed:",
      vi: "Tận hưởng sự tương phản giữa thời tiết ngoài trời và góc ngồi ấm cúng bên trong, chúng tôi đồng tình:",
    },
    {
      en: "Noticing how quickly conditions can shift between morning and dusk here, I added:",
      vi: "Nhận thấy thời tiết ở đây có thể đổi thay nhanh thế nào từ sáng tới chiều muộn, tôi nói thêm:",
    },
    {
      en: "Capturing one last mental postcard of the scenery before heading home, she smiled and said:",
      vi: "Lưu giữ thêm một bức bưu thiếp ký ức về khung cảnh nơi đây trước lúc ra về, cô ấy mỉm cười bảo:",
    },
  ],
};
