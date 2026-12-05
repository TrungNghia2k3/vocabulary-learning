import type { RawStoryEntry, StoryBridge } from "./types";

export const BATCH7_STORIES: RawStoryEntry[] = [
  // ======================== EMOTIONS / SOCIAL & RELATIONSHIPS (10 stories) ========================
  {
    topic: "Emotions / Social & Relationships",
    emoji: "🌟",
    titleEn: "Admiring a Mentor Who Spoke Up",
    titleVi: "Ngưỡng mộ người cố vấn dám lên tiếng",
    speakers: ["Linh", "Daniel"],
    introEn:
      "When the quarterly review turned tense and unfair blame drifted toward the junior analysts, Daniel calmly stepped in with clear facts and protected the whole team. Sitting beside him afterward in the quiet hallway, Linh felt a surge of respect for a mentor who led with quiet courage instead of loud authority.",
    introVi:
      "Khi buổi đánh giá quý trở nên căng thẳng và những lời đổ lỗi thiếu công bằng hướng về nhóm chuyên viên trẻ, Daniel điềm tĩnh bước lên đưa ra số liệu rõ ràng để bảo vệ cả đội. Ngồi cạnh anh ngoài hành lang yên ắng sau đó, Linh cảm nhận niềm kính phục sâu sắc trước người cố vấn dẫn dắt bằng bản lĩnh hơn là quyền lực.",
    outroEn:
      "Watching one principled leader stand firm taught Linh the exact kind of colleague she wanted to become.",
    outroVi:
      "Chứng kiến một người dẫn dắt vững vàng bảo vệ đồng đội đã giúp Linh hiểu rõ mình muốn trở thành kiểu đồng nghiệp nào.",
  },
  {
    topic: "Emotions / Social & Relationships",
    emoji: "🍲",
    titleEn: "Bonding Over a Homemade Hotpot Dinner",
    titleVi: "Gắn kết bên nồi lẩu ấm cúng tại nhà",
    speakers: ["Minh", "Chloe"],
    introEn:
      "Rain tapped against the apartment windows while steam rose from a bubbling mushroom hotpot at the center of Minh's wooden table. Half the guests had arrived as polite acquaintances, yet passing bowls of fresh herbs and sharing kitchen disasters quickly turned the evening into easy laughter.",
    introVi:
      "Mưa gõ lách tách bên khung cửa sổ căn hộ khi làn khói thơm bốc lên từ nồi lẩu nấm sôi lăn tăn giữa bàn gỗ nhà Minh. Một nửa khách mời ban đầu chỉ là người quen xã giao, nhưng việc chuyền nhau từng rổ rau tươi và kể chuyện nấu hỏng đã nhanh chóng biến bữa tối thành tiếng cười rộn rã.",
    outroEn:
      "By the time they stacked the last bowls near midnight, everyone agreed a shared meal bonds people faster than any formal icebreaker.",
    outroVi:
      "Khi xếp những chiếc bát cuối cùng gần nửa đêm, ai nấy đều đồng ý rằng một bữa ăn quây quần gắn kết con người nhanh hơn mọi trò làm quen khuôn mẫu.",
  },
  {
    topic: "Emotions / Social & Relationships",
    emoji: "📦",
    titleEn: "Grateful Hands on Moving Day",
    titleVi: "Trân trọng những bàn tay giúp sức ngày chuyển nhà",
    speakers: ["Trang", "Noah"],
    introEn:
      "Four flights of narrow stairs and a broken elevator threatened to turn Trang's weekend move into an exhausting nightmare. Instead, Noah and two old college friends showed up at eight sharp with work gloves, cold iced coffee, and jokes that made even the heaviest bookshelves feel lighter.",
    introVi:
      "Bốn tầng cầu thang hẹp cùng chiếc thang máy hỏng suýt biến buổi chuyển nhà cuối tuần của Trang thành cơn ác mộng mệt nhoài. Thế nhưng Noah cùng hai người bạn đại học cũ đã có mặt đúng tám giờ sáng với găng tay bảo hộ, cà phê đá mát lạnh và những câu đùa khiến cả tủ sách nặng nhất cũng nhẹ bẫng.",
    outroEn:
      "Sharing warm pizza on top of unpacked boxes reminded Trang how deeply she appreciated friends who show up when it actually counts.",
    outroVi:
      "Cùng nhau ăn bánh pizza nóng trên những thùng các-tông chưa mở khiến Trang càng thấm thía sự trân trọng dành cho những người bạn luôn có mặt đúng lúc cần.",
  },
  {
    topic: "Emotions / Social & Relationships",
    emoji: "🫖",
    titleEn: "Repairing Trust Over Evening Tea",
    titleVi: "Hàn gắn niềm tin bên ấm trà buổi tối",
    speakers: ["Vy", "Sam"],
    introEn:
      "After weeks of awkward silence following a broken promise, Vy finally invited Sam to a quiet riverside teahouse to talk without distractions. Neither tried to deflect blame or rush the conversation; they listened carefully until the old hurt stopped standing between them.",
    introVi:
      "Sau nhiều tuần im lặng gượng gạo vì một lời hứa bị phá vỡ, Vy cuối cùng cũng hẹn Sam tới quán trà yên tĩnh ven sông để trò chuyện thẳng thắn. Không ai cố né tránh lỗi lầm hay thúc ép đối phương; cả hai kiên nhẫn lắng nghe cho tới khi nỗi tổn thương cũ không còn chắn giữa hai người.",
    outroEn:
      "Forgiveness did not erase the past overnight, yet walking home side by side felt like a genuine fresh start.",
    outroVi:
      "Sự tha thứ không xóa sạch quá khứ chỉ sau một đêm, nhưng cùng nhau đi bộ về nhà mang lại cảm giác khởi đầu mới thật chân thành.",
  },
  {
    topic: "Emotions / Social & Relationships",
    emoji: "🏀",
    titleEn: "Consoling a Teammate After the Final Buzzer",
    titleVi: "An ủi đồng đội sau tiếng còi mãn cuộc",
    speakers: ["Khang", "Leo"],
    introEn:
      "The gymnasium emptied quickly after the championship slipped away by a single point, leaving Leo hunched on the wooden bench staring at his laces. Khang quietly sat beside him with two bottles of water, offering steady company instead of hollow pep talks.",
    introVi:
      "Nhà thi đấu vắng dần ngay sau khi chức vô địch tuột khỏi tay chỉ vì một điểm cách biệt, để lại Leo cúi đầu trên băng ghế gỗ nhìn chằm chằm dây giày. Khang lặng lẽ ngồi xuống cạnh bạn với hai chai nước, chọn sự đồng hành chân thành thay vì những lời động viên sáo rỗng.",
    outroEn:
      "Sometimes the most healing way to comfort someone is simply refusing to let them sit through defeat alone.",
    outroVi:
      "Đôi khi cách an ủi xoa dịu nhất chỉ đơn giản là không để người kia phải ngồi một mình giữa nỗi buồn thất bại.",
  },
  {
    topic: "Emotions / Social & Relationships",
    emoji: "🐶",
    titleEn: "The Rescue Puppy Everyone Adored",
    titleVi: "Chú cún cứu hộ được cả nhà yêu mến",
    speakers: ["Mai", "Hannah"],
    introEn:
      "On its first evening home from the animal shelter, the tiny brown puppy curled nervously behind the sofa cushions. With soft voices, gentle patience, and warm blankets, Mai and Hannah nurtured its trust until it trotted out wagging its tail for belly rubs.",
    introVi:
      "Vào buổi tối đầu tiên rời trạm cứu hộ về nhà, chú cún nhỏ lông nâu rụt rè cuộn tròn sau gối tựa ghế sofa. Bằng giọng nói dịu dàng, sự kiên nhẫn và chiếc chăn ấm, Mai và Hannah đã vun đắp niềm tin cho tới khi chú mạnh dạn chạy ra vẫy đuôi đòi vuốt ve.",
    outroEn:
      "Within a week, the whole household adored the playful pup and wondered how the living room had ever felt complete without it.",
    outroVi:
      "Chỉ trong một tuần, cả gia đình đều yêu mến chú cún tinh nghịch ấy và tự hỏi sao trước đây phòng khách từng thiếu vắng nó được.",
  },
  {
    topic: "Emotions / Social & Relationships",
    emoji: "🎤",
    titleEn: "Encouraging a Nervous First-Time Speaker",
    titleVi: "Khích lệ diễn giả lần đầu đứng trên sân khấu",
    speakers: ["An", "Grace"],
    introEn:
      "Five minutes before the community workshop began, An paced backstage with trembling cue cards and a racing pulse. Grace met her by the curtain, praised the clarity of her opening story, and reminded her that the audience was already rooting for her to succeed.",
    introVi:
      "Năm phút trước khi buổi chia sẻ cộng đồng bắt đầu, An đi đi lại lại sau cánh gà với xấp thẻ ghi chú run run trên tay và nhịp tim dồn dập. Grace bước tới bên tấm rèm, khen ngợi câu chuyện mở đầu mạch lạc của cô và nhắc rằng cả khán phòng đều đang mong chờ cô tỏa sáng.",
    outroEn:
      "When warm applause filled the hall at the end, An smiled straight at Grace in the front row.",
    outroVi:
      "Khi tràng pháo tay nồng nhiệt vang khắp hội trường lúc kết thúc, An mỉm cười nhìn thẳng về phía Grace ở hàng ghế đầu.",
  },
  {
    topic: "Emotions / Social & Relationships",
    emoji: "🕯️",
    titleEn: "Cherishing Grandfather's Old Photo Albums",
    titleVi: "Nâng niu những cuốn ảnh cũ của ông nội",
    speakers: ["Hoa", "Nam"],
    introEn:
      "The Sunday after their grandfather's memorial, Hoa and Nam spread three cloth-bound photo albums across the sunlit veranda. As they turned each faded page, grief gently mixed with laughter over snapshots of his fishing trips and handwritten margins.",
    introVi:
      "Chủ nhật sau lễ tưởng niệm ông nội, Hoa và Nam trải ba cuốn album bọc vải trên hiên nhà ngập nắng. Khi lật từng trang ảnh đã ngả màu, nỗi thương tiếc nhẹ nhàng hòa cùng tiếng cười trước những tấm hình đi câu và dòng ghi chú viết tay của ông.",
    outroEn:
      "Hugging each other as dusk settled, they promised to cherish and pass down every story he had left behind.",
    outroVi:
      "Ôm chặt lấy nhau khi hoàng hôn buông xuống, hai anh em hứa sẽ luôn trân quý và gìn giữ mọi câu chuyện ông để lại.",
  },
  {
    topic: "Emotions / Social & Relationships",
    emoji: "☕",
    titleEn: "Catching Up Before a Friendship Fades",
    titleVi: "Gặp lại nhau trước khi tình bạn kịp phai nhạt",
    speakers: ["Lan", "Claire"],
    introEn:
      "Busy calendars and unanswered voice notes had stretched three quick weeks into almost two years apart. Determined not to neglect one of the people who knew her best, Lan surprised Claire with a Saturday morning coffee invite at their old neighborhood bakery.",
    introVi:
      "Lịch trình bận rộn cùng những tin nhắn thoại quên trả lời đã kéo ba tuần ngắn ngủi thành gần hai năm xa cách. Quyết tâm không để mình thờ ơ với người hiểu mình nhất, Lan bất ngờ rủ Claire đi uống cà phê sáng thứ Bảy tại tiệm bánh quen thuộc thuở xưa.",
    outroEn:
      "Before parting ways, they put a recurring monthly lunch on both phones so work would never crowd out their friendship again.",
    outroVi:
      "Trước khi tạm biệt, cả hai đặt luôn lịch ăn trưa định kỳ hằng tháng trên điện thoại để công việc không bao giờ lấn át tình bạn này nữa.",
  },
  {
    topic: "Emotions / Social & Relationships",
    emoji: "🎉",
    titleEn: "Warm Conversations at the Rooftop Welcome Mixer",
    titleVi: "Những câu chuyện ấm áp ở buổi giao lưu sân thượng",
    speakers: ["Khoa", "Maya"],
    introEn:
      "String lights glowed above the rooftop terrace as new hires hesitated near the snack table, unsure how to join the lively clusters. Khoa grabbed two glasses of lemonade and invited Maya to mingle, trading genuine questions instead of stiff small talk or hollow flattery.",
    introVi:
      "Ánh đèn dây lung linh trên sân thượng khi các nhân sự mới còn ngại ngùng đứng gần bàn đồ ăn nhẹ, chưa biết hòa nhập vào các nhóm đang trò chuyện thế nào. Khoa cầm hai ly nước chanh rủ Maya đi giao lưu, đặt những câu hỏi chân thành thay vì lời xã giao gượng gạo hay tâng bốc sáo rỗng.",
    outroEn:
      "By the end of the night, three shy newcomers had already planned a Friday climbing outing together.",
    outroVi:
      "Cuối buổi tối, ba thành viên mới vốn rụt rè đã hào hứng lên lịch đi leo núi trong nhà cùng nhau vào thứ Sáu.",
  },

  // ======================== CHANGE / GROWTH & PROCESS (10 stories) ========================
  {
    topic: "Change / Growth & Process",
    emoji: "🌅",
    titleEn: "Transforming Chaotic Mornings Into Calm Rituals",
    titleVi: "Biến những buổi sáng vội vã thành thói quen thư thái",
    speakers: ["Thu", "Ben"],
    introEn:
      "For months, Thu started every workday sprinting out the door with mismatched socks and half-drunk coffee. She decided to transform her mornings gradually—prepping clothes at night, silencing notifications for the first hour, and stretching beside the sunny window.",
    introVi:
      "Suốt nhiều tháng, Thu bắt đầu mỗi ngày làm việc bằng cảnh chạy vội ra cửa với đôi tất cọc cạch và ly cà phê uống dở. Cô quyết định thay đổi buổi sáng từng chút một: chuẩn bị sẵn quần áo từ tối, tắt thông báo suốt giờ đầu tiên và vươn vai bên khung cửa ngập nắng.",
    outroEn:
      "Within six weeks, her stress diminished noticeably and the whole workday felt calmer from the very first step.",
    outroVi:
      "Chỉ sau sáu tuần, cảm giác căng thẳng giảm rõ rệt và cả ngày làm việc của cô trở nên điềm tĩnh ngay từ bước chân đầu tiên.",
  },
  {
    topic: "Change / Growth & Process",
    emoji: "🌿",
    titleEn: "Watching a Balcony Herb Garden Flourish",
    titleVi: "Nhìn khu vườn thảo mộc ban công xanh tốt từng ngày",
    speakers: ["Mai", "Owen"],
    introEn:
      "Two drooping basil pots were all that sat on Mai's narrow concrete balcony when spring began. After learning how to adjust watering schedules, refresh the potting soil, and shelter seedlings from harsh noon sun, she watched rosemary, mint, and cherry tomatoes flourish along the railing.",
    introVi:
      "Đầu xuân, ban công bê tông hẹp nhà Mai chỉ có hai chậu húng quế héo úa. Sau khi học cách điều chỉnh lịch tưới nước, thay đất tơi xốp và che nắng gắt giữa trưa cho cây non, cô ngắm hương thảo, bạc hà và cà chua bi đua nhau xanh tốt dọc lan can.",
    outroEn:
      "Snipping fresh leaves for dinner each night proved how small daily care can turn a bare corner into thriving life.",
    outroVi:
      "Mỗi tối cắt vài nhánh lá tươi cho bữa cơm nhà giúp cô cảm nhận rõ sự chăm chút nhỏ bé mỗi ngày có thể hồi sinh cả góc trống.",
  },
  {
    topic: "Change / Growth & Process",
    emoji: "💼",
    titleEn: "Evolving From Junior Analyst to Product Lead",
    titleVi: "Hành trình phát triển từ chuyên viên trẻ đến trưởng nhóm sản phẩm",
    speakers: ["Huy", "Rachel"],
    introEn:
      "Three years ago, Huy felt overwhelmed simply presenting a two-slide spreadsheet during weekly stand-ups. By asking thoughtful questions, adapting to tough feedback, and persisting through two delayed launches, his career evolved steadily until he was trusted to lead the flagship roadmap.",
    introVi:
      "Ba năm trước, Huy từng thấy choáng ngợp chỉ vì phải trình bày bảng tính vỏn vẹn hai trang trong cuộc họp tuần. Nhờ chịu khó đặt câu hỏi sâu, thích nghi với góp ý thẳng thắn và kiên trì vượt qua hai lần ra mắt bị trễ hẹn, sự nghiệp của anh tiến triển vững chắc cho tới khi được tin tưởng dẫn dắt lộ trình sản phẩm chủ lực.",
    outroEn:
      "Looking back at his early notebooks, Huy smiled at how much quiet discipline had reshaped his confidence.",
    outroVi:
      "Mở lại những cuốn sổ ghi chép thuở mới vào nghề, Huy mỉm cười trước sức mạnh của kỷ luật âm thầm trong việc rèn giũa sự tự tin.",
  },
  {
    topic: "Change / Growth & Process",
    emoji: "☕",
    titleEn: "Reviving a Sleepy Corner Coffee Shop",
    titleVi: "Hồi sinh quán cà phê góc phố từng vắng khách",
    speakers: ["Dung", "Lucas"],
    introEn:
      "Foot traffic at the neighborhood roastery had steadily declined until only two regulars stopped by before noon. Dung and Lucas reworked the dim lighting, modified the seasonal menu with local cold brews, and invited acoustic musicians on Saturday afternoons to revive the space.",
    introVi:
      "Lượng khách ghé tiệm rang xay trong khu phố giảm dần suốt thời gian dài cho tới khi buổi sáng chỉ còn hai vị khách quen. Dung và Lucas chỉnh lại ánh sáng vốn tối tăm, điều chỉnh thực đơn theo mùa với cà phê ủ lạnh địa phương và mời nhạc acoustic chiều thứ Bảy để hồi sinh không gian.",
    outroEn:
      "By autumn, weekend orders surged past every forecast and the little corner shop felt like the heartbeat of the block again.",
    outroVi:
      "Đến mùa thu, lượng đơn cuối tuần tăng vọt vượt mọi dự báo và quán nhỏ góc phố lại trở thành nhịp đập thân thương của cả khu.",
  },
  {
    topic: "Change / Growth & Process",
    emoji: "🏃",
    titleEn: "Recovering Stamina One Lap at a Time",
    titleVi: "Lấy lại thể lực từng vòng chạy một",
    speakers: ["Tuan", "Emma"],
    introEn:
      "After an ankle injury forced Tuan off the track for nine long months, even a brisk ten-minute jog left him breathless. Instead of rushing back too fast, he followed Emma's measured recovery plan, adding a single smooth lap each week as his strength returned.",
    introVi:
      "Sau chấn thương cổ chân buộc Tuấn phải rời đường chạy suốt chín tháng dài, ngay cả mười phút chạy chậm cũng khiến anh thở dốc. Thay vì nóng vội tăng tốc quá sớm, anh kiên nhẫn theo đúng phác đồ hồi phục của Emma, mỗi tuần chỉ tăng thêm một vòng chạy đều nhịp khi sức bền quay lại.",
    outroEn:
      "Crossing the finish line of a local five-kilometer race felt sweeter than any personal record he had run before.",
    outroVi:
      "Khoảnh khắc cán đích giải chạy năm cây số địa phương mang lại niềm vui ngọt ngào hơn bất kỳ kỷ lục cá nhân nào anh từng lập trước đây.",
  },
  {
    topic: "Change / Growth & Process",
    emoji: "🎨",
    titleEn: "Converting an Old Warehouse Into Art Studios",
    titleVi: "Chuyển đổi nhà kho cũ thành xưởng sáng tác nghệ thuật",
    speakers: ["Linh", "Ethan"],
    introEn:
      "Dusty brick walls and rusted skylights had left the riverside warehouse empty and deteriorating for nearly a decade. A collective of young makers joined forces to convert the cavernous floor into sunlit pottery, printmaking, and woodworking studios.",
    introVi:
      "Những bức tường gạch phủ bụi và ô cửa mái hoen gỉ từng khiến nhà kho ven sông bỏ trống rồi xuống cấp gần một thập kỷ. Một nhóm nghệ sĩ trẻ đã chung tay cải tạo mặt bằng rộng lớn ấy thành các xưởng gốm, in khắc và mộc ngập tràn ánh sáng tự nhiên.",
    outroEn:
      "On opening night, dozens of emerging artists showcased work where cobwebs had once hung in silence.",
    outroVi:
      "Trong đêm khai trương, hàng chục nghệ sĩ mới nổi đã trưng bày tác phẩm ngay tại nơi từng chỉ có mạng nhện và sự tĩnh lặng.",
  },
  {
    topic: "Change / Growth & Process",
    emoji: "📈",
    titleEn: "Stabilizing a Freelance Studio After Wild Swings",
    titleVi: "Ổn định xưởng thiết kế tự do sau những tháng bấp bênh",
    speakers: ["Minh", "Olivia"],
    introEn:
      "During their first year freelancing, Minh and Olivia watched monthly income fluctuate wildly between overflowing deadlines and silent weeks. By introducing retainer packages and reforming how they scheduled client onboarding, they finally stabilized both their revenue and their sleep.",
    introVi:
      "Trong năm đầu làm tự do, Minh và Olivia chứng kiến thu nhập hằng tháng lên xuống thất thường giữa những tuần ngập hạn chót và những ngày vắng bóng dự án. Nhờ triển khai gói hợp tác dài hạn và cải tổ quy trình tiếp nhận khách hàng, cả hai cuối cùng cũng ổn định được doanh thu lẫn giấc ngủ.",
    outroEn:
      "Steady systems turned constant anxiety into predictable space for their boldest creative work.",
    outroVi:
      "Hệ thống vận hành ổn định đã biến nỗi lo thường trực thành khoảng trống an tâm cho những dự án sáng tạo táo bạo nhất.",
  },
  {
    topic: "Change / Growth & Process",
    emoji: "✍️",
    titleEn: "How a Year of Editing Matured My Writing",
    titleVi: "Một năm biên tập đã giúp ngòi bút tôi chín muồi ra sao",
    speakers: ["Trang", "Noah"],
    introEn:
      "Early in her journalism fellowship, Trang padded every article with dramatic adjectives and tangled clauses. Twelve months of editing tight daily columns helped her voice mature, trimming clutter until every sentence carried clear weight and rhythm.",
    introVi:
      "Thuở mới tham gia chương trình báo chí, Trang thường nhồi nhét tính từ hoa mỹ và câu chữ rườm rà vào mọi bài viết. Mười hai tháng biên tập các chuyên mục ngắn mỗi ngày đã giúp văn phong của cô chín muồi hơn, gọt bỏ sự thừa thãi để từng câu đều sắc gọn và có nhịp điệu.",
    outroEn:
      "Comparing her latest essay with her first draft showed how steady practice transforms raw enthusiasm into craft.",
    outroVi:
      "Đặt bài viết mới nhất cạnh bản thảo đầu tiên cho thấy rèn luyện bền bỉ đã chuyển hóa sự hào hứng ban đầu thành tay nghề vững vàng.",
  },
  {
    topic: "Change / Growth & Process",
    emoji: "🚲",
    titleEn: "When New Bike Lanes Changed the Whole District",
    titleVi: "Khi làn đường xe đạp mới làm thay đổi cả khu phố",
    speakers: ["An", "Sam"],
    introEn:
      "When the city first painted protected bike lanes along Elm Avenue, skeptics worried traffic headaches would escalate overnight. Instead, commuter cycling surged, corner bakeries added outdoor benches, and the whole avenue grew noticeably quieter and friendlier.",
    introVi:
      "Khi thành phố mới kẻ làn xe đạp riêng dọc đại lộ Elm, nhiều người hoài nghi rằng cảnh kẹt xe sẽ leo thang ngay lập tức. Trái lại, số người đạp xe đi làm tăng vọt, các tiệm bánh góc phố đặt thêm ghế ngoài trời và cả tuyến đường trở nên yên tĩnh, thân thiện hẳn.",
    outroEn:
      "Watching families pedal safely to the weekend market convinced even the loudest critics that smart urban change pays off.",
    outroVi:
      "Nhìn từng gia đình thong thả đạp xe đi chợ cuối tuần đã thuyết phục ngay cả những người từng phản đối gay gắt nhất về giá trị của đổi mới đô thị.",
  },
  {
    topic: "Change / Growth & Process",
    emoji: "🧭",
    titleEn: "Stepping Out of a Mid-Career Rut",
    titleVi: "Bước ra khỏi giai đoạn giậm chân tại chỗ giữa sự nghiệp",
    speakers: ["Khoa", "Priya"],
    introEn:
      "After five identical years handling routine reports, Khoa admitted to Priya that his curiosity had begun to stagnate. Together they mapped a ninety-day learning sprint—joining an evening data workshop, shadowing another team, and cultivating fresh habits that sparked new momentum.",
    introVi:
      "Sau năm năm lặp đi lặp lại những bản báo cáo quen thuộc, Khoa thừa nhận với Priya rằng sự tò mò trong anh đang dần trì trệ. Cả hai cùng vạch ra lộ trình học tập chín mươi ngày: tham gia lớp dữ liệu buổi tối, quan sát nhóm khác làm việc và trau dồi thói quen mới để khơi lại động lực.",
    outroEn:
      "By the end of the quarter, exciting cross-team projects began to emerge right where Khoa had once felt stuck.",
    outroVi:
      "Cuối quý, những dự án liên phòng ban đầy hứng khởi bắt đầu mở ra ngay tại nơi Khoa từng thấy mình bế tắc.",
  },

  // ======================== PROBLEM SOLVING & CREATION (10 stories) ========================
  {
    topic: "Problem Solving & Creation",
    emoji: "☀️",
    titleEn: "Prototyping a Pocket Solar Charger for Campers",
    titleVi: "Chế tạo nguyên mẫu sạc năng lượng mặt trời bỏ túi",
    speakers: ["Huy", "Maya"],
    introEn:
      "Dead phone batteries on multi-day mountain hikes inspired Huy and Maya to invent a foldable solar charger no heavier than a paperback book. Their studio table overflowed with soldered circuits, cardboard mockups, and weatherproof fabric swatches as they prototyped version after version.",
    introVi:
      "Cảnh điện thoại cạn pin giữa những chuyến leo núi dài ngày đã thôi thúc Huy và Maya sáng chế bộ sạc năng lượng mặt trời gấp gọn nhẹ tựa cuốn sách bỏ túi. Bàn làm việc trong xưởng ngập tràn mạch hàn, mô hình bìa cứng và mẫu vải chống nước khi cả hai liên tục tạo ra các nguyên mẫu thử nghiệm.",
    outroEn:
      "Seeing the fifth prototype bring a drained phone from zero to eighty percent under cloud-dappled sunlight made every late night worthwhile.",
    outroVi:
      "Khoảnh khắc nguyên mẫu thứ năm sạc đầy chiếc điện thoại từ không lên tám mươi phần trăm dưới ánh nắng nhẹ xuyên mây khiến mọi đêm thức trắng đều xứng đáng.",
  },
  {
    topic: "Problem Solving & Creation",
    emoji: "📱",
    titleEn: "Designing a Cleaner Habit-Tracker App",
    titleVi: "Thiết kế ứng dụng theo dõi thói quen tinh gọn hơn",
    speakers: ["Linh", "Alex"],
    introEn:
      "Frustrated by productivity apps buried under endless menus, Linh and Alex set out to design a calm daily planner anyone could customize in seconds. They sketched clean layouts on sticky notes and integrated gentle calendar reminders without cluttering the screen.",
    introVi:
      "Chán nản với những ứng dụng quản lý công việc chìm trong hàng loạt thực đơn rườm rà, Linh và Alex bắt tay thiết kế ứng dụng lên lịch hằng ngày tinh giản mà ai cũng tùy chỉnh được trong vài giây. Cả hai phác thảo giao diện gọn gàng trên giấy nhớ và tích hợp nhắc lịch nhẹ nhàng mà không làm rối mắt.",
    outroEn:
      "Early testers praised how effortlessly the refined interface fit into their real morning routines.",
    outroVi:
      "Những người dùng thử đầu tiên khen ngợi giao diện sau khi tinh chỉnh hòa nhập tự nhiên vào nhịp sống buổi sáng của họ.",
  },
  {
    topic: "Problem Solving & Creation",
    emoji: "🐛",
    titleEn: "Midnight Bug Hunt Before Launch Day",
    titleVi: "Đêm truy tìm lỗi hệ thống trước ngày ra mắt",
    speakers: ["Minh", "Ben"],
    introEn:
      "Ten hours before the public release, checkout pages began timing out for one in five test accounts. Armed with server logs and two mugs of green tea, Minh and Ben methodically troubleshot the caching layer until they isolated the hidden memory leak.",
    introVi:
      "Mười tiếng trước giờ ra mắt chính thức, trang thanh toán bỗng gặp lỗi quá thời gian chờ với cứ năm tài khoản thử nghiệm lại có một tài khoản bị kẹt. Dựa vào nhật ký máy chủ cùng hai ly trà xanh, Minh và Ben lần lượt gỡ lỗi tầng bộ nhớ đệm cho tới khi khoanh vùng được điểm rò rỉ bộ nhớ ẩn sâu.",
    outroEn:
      "After they optimized the query and watched response times drop by half, the morning launch rolled out without a single hiccup.",
    outroVi:
      "Sau khi tối ưu hóa câu truy vấn và thấy thời gian phản hồi giảm một nửa, buổi ra mắt sáng hôm sau diễn ra trơn tru không một gợn sóng.",
  },
  {
    topic: "Problem Solving & Creation",
    emoji: "🔧",
    titleEn: "Diagnosing a Mysterious Engine Rattle",
    titleVi: "Chẩn đoán tiếng lạch cạch bí ẩn dưới nắp ca-pô",
    speakers: ["Tuan", "Sam"],
    introEn:
      "Every time Tuan's aging hatchback climbed a steep hill, a metallic rattle echoed beneath the hood and vanished on flat pavement. Rolling the car into Sam's neighborhood garage, they inspected each mount and heat shield with a flashlight until they diagnosed a loose exhaust bracket.",
    introVi:
      "Mỗi lần chiếc xe cũ của Tuấn leo dốc cao, một tiếng kêu lạch cạch bằng kim loại lại vang lên dưới nắp ca-pô rồi biến mất khi xuống đường bằng. Đưa xe vào xưởng sửa chữa của Sam trong khu phố, cả hai soi đèn kiểm tra từng giá đỡ và tấm chắn nhiệt cho tới khi xác định đúng kẹp ống xả bị lỏng.",
    outroEn:
      "Tightening one inexpensive bolt silenced the rattle completely and saved Tuan from an unnecessary repair bill.",
    outroVi:
      "Chỉ cần siết lại một con ốc nhỏ đã dứt hẳn tiếng ồn và giúp Tuấn tiết kiệm khoản sửa chữa không đáng có.",
  },
  {
    topic: "Problem Solving & Creation",
    emoji: "🪵",
    titleEn: "Crafting an Oak Dining Table From Scratch",
    titleVi: "Tự tay chế tác chiếc bàn ăn gỗ sồi từ con số không",
    speakers: ["Nam", "Owen"],
    introEn:
      "Rather than buying another wobbly flat-pack table, Nam spent four weekends in Owen's sunlit woodshop crafting a solid oak dining table by hand. From squaring rough lumber to sanding mortise joints silky smooth, every measured cut demanded patience and precision.",
    introVi:
      "Thay vì mua thêm một chiếc bàn lắp ghép dễ rung lắc, Nam dành bốn dịp cuối tuần trong xưởng mộc ngập nắng của Owen để tự tay chế tác bàn ăn gỗ sồi nguyên khối. Từ việc bào phẳng tấm gỗ thô đến chà nhám khớp mộng mượt tay, mỗi đường cắt chuẩn xác đều đòi hỏi sự kiên nhẫn và tỉ mỉ.",
    outroEn:
      "Rubbing the final coat of warm oil onto the grain gave Nam a piece of furniture built to outlast decades of family dinners.",
    outroVi:
      "Quét lớp dầu dưỡng cuối cùng lên từng thớ gỗ ấm mang lại cho Nam món đồ nội thất bền bỉ qua hàng chục năm bữa cơm gia đình.",
  },
  {
    topic: "Problem Solving & Creation",
    emoji: "⚙️",
    titleEn: "Calibrating Sensors in the Robotics Workshop",
    titleVi: "Hiệu chuẩn cảm biến trong xưởng chế tạo robot",
    speakers: ["Khoa", "Claire"],
    introEn:
      "The autonomous delivery rover kept drifting three centimeters to the left whenever it crossed shiny tile floors. Khoa and Claire fabricated custom aluminum brackets to steady the camera rig and carefully calibrated every wheel sensor against a laser grid.",
    introVi:
      "Chiếc xe robot giao hàng tự hành cứ liên tục lệch ba xăng-ti-mét sang trái mỗi khi lăn bánh qua nền gạch bóng. Khoa và Claire gia công thêm giá đỡ nhôm đặt riêng để cố định cụm camera rồi cẩn thận hiệu chuẩn từng cảm biến bánh xe theo lưới tia laser.",
    outroEn:
      "On the next trial run, the rover glided straight down the narrow corridor and parked squarely inside the target box.",
    outroVi:
      "Trong lượt chạy thử tiếp theo, chiếc robot lướt thẳng tắp qua hành lang hẹp và đỗ gọn ghẽ đúng tâm ô đích.",
  },
  {
    topic: "Problem Solving & Creation",
    emoji: "🏠",
    titleEn: "Remodeling a Cramped Kitchen Into Open Space",
    titleVi: "Cải tạo gian bếp chật hẹp thành không gian thoáng sáng",
    speakers: ["Hoa", "Daniel"],
    introEn:
      "A bulky half-wall and dim overhead cabinets had turned Hoa's tiny kitchen into a bottleneck whenever two people tried to cook together. She drafted scaled floor plans with Daniel and overhauled the layout with pull-out pantries, bright under-cabinet lighting, and a sleek breakfast bar.",
    introVi:
      "Bức tường lửng cồng kềnh cùng hệ tủ treo tối màu từng biến gian bếp nhỏ nhà Hoa thành điểm nghẽn mỗi khi hai người cùng đứng nấu. Cô phác thảo bản vẽ đúng tỷ lệ cùng Daniel rồi đại tu toàn bộ bố cục bằng tủ kéo thông minh, đèn gầm sáng rõ và quầy ăn sáng gọn gàng.",
    outroEn:
      "Cooking the first Sunday brunch in the remodeled space felt like moving into a brand-new apartment without changing addresses.",
    outroVi:
      "Nấu bữa sáng muộn Chủ nhật đầu tiên trong gian bếp vừa cải tạo mang lại cảm giác như dọn sang căn hộ mới mà chẳng cần đổi địa chỉ.",
  },
  {
    topic: "Problem Solving & Creation",
    emoji: "🧩",
    titleEn: "Improvising When the Projector Died Mid-Pitch",
    titleVi: "Ứng biến tài tình khi máy chiếu tắt phụt giữa buổi thuyết trình",
    speakers: ["Vy", "Rachel"],
    introEn:
      "Two slides into their grant proposal pitch, the conference room projector blinked twice and went completely dark. Without missing a beat, Vy grabbed two bold markers while Rachel devised an interactive whiteboard diagram that pulled the judges right into the conversation.",
    introVi:
      "Vừa trình bày tới trang thứ hai của đề xuất xin tài trợ, máy chiếu phòng họp chớp hai lần rồi tắt ngấm hoàn toàn. Không hề lúng túng, Vy nhanh tay cầm hai cây bút lông đậm còn Rachel lập tức vẽ sơ đồ tương tác trên bảng trắng kéo cả ban giám khảo hòa vào cuộc trao đổi.",
    outroEn:
      "Afterward, the panel chair joked that their live improvised sketch beat every polished slideshow they had seen all week.",
    outroVi:
      "Sau buổi họp, trưởng ban giám khảo vui vẻ nhận xét rằng phần phác thảo ứng biến trực tiếp ấy ấn tượng hơn mọi bản trình chiếu bóng bẩy họ xem cả tuần.",
  },
  {
    topic: "Problem Solving & Creation",
    emoji: "🧴",
    titleEn: "Formulating a Gentle Botanical Hand Soap",
    titleVi: "Nghiên cứu công thức nước rửa tay thảo mộc dịu nhẹ",
    speakers: ["Thu", "Hannah"],
    introEn:
      "Harsh synthetic soaps left Thu's hands dry every winter, so she teamed up with cosmetic chemist Hannah to formulate a plant-based alternative. They compiled honest feedback from twenty neighborhood testers and refined the oat-and-chamomile blend until the lather felt silky and mild.",
    introVi:
      "Các loại xà phòng hóa chất mạnh khiến tay Thu khô nẻ mỗi mùa đông, nên cô bắt tay cùng nhà hóa mỹ phẩm Hannah xây dựng công thức chiết xuất thực vật dịu nhẹ. Cả hai tổng hợp nhận xét thẳng thắn từ hai mươi người dùng thử quanh khu và tinh chỉnh tỷ lệ yến mạch cùng hoa cúc cho tới khi bọt rửa thật mềm êm.",
    outroEn:
      "Labeling their first fifty amber glass bottles marked the proud debut of a product born from a real everyday problem.",
    outroVi:
      "Dán nhãn cho năm mươi chai thủy tinh màu hổ phách đầu tiên đánh dấu màn ra mắt đầy tự hào của sản phẩm sinh ra từ nhu cầu đời thực.",
  },
  {
    topic: "Problem Solving & Creation",
    emoji: "🏛️",
    titleEn: "Restoring the Historic Neighborhood Cinema",
    titleVi: "Phục hồi rạp chiếu phim cổ của khu phố",
    speakers: ["An", "Lucas"],
    introEn:
      "Peeling paint and flickering neon letters were all that remained of the 1960s cinema on Main Street. An and Lucas organized local electricians, carpenters, and film buffs to inspect the wiring, construct new acoustic panels, and restore the vintage marquee to its original glow.",
    introVi:
      "Lớp sơn bong tróc và bảng chữ đèn neon chập chờn là tất cả những gì còn lại của rạp chiếu phim từ thập niên 1960 trên phố chính. An và Lucas kết nối các thợ điện, thợ mộc và người yêu điện ảnh địa phương cùng kiểm tra đường dây, dựng vách tiêu âm mới và khôi phục bảng hiệu cổ rực sáng như xưa.",
    outroEn:
      "When the golden bulbs flickered back to life on opening night, the whole sidewalk burst into cheers.",
    outroVi:
      "Khi những bóng đèn ánh vàng đồng loạt bừng sáng trở lại trong đêm mở cửa, cả vỉa hè vỡ òa trong tiếng reo hò.",
  },

  // ======================== FINANCE / SHOPPING & CONSUMPTION (10 stories) ========================
  {
    topic: "Finance / Shopping & Consumption",
    emoji: "🏦",
    titleEn: "Building a Down-Payment Fund Month by Month",
    titleVi: "Tích góp quỹ mua nhà từng tháng một",
    speakers: ["Lan", "Minh"],
    introEn:
      "Owning a small sunlit apartment once looked completely out of reach for Lan and Minh on their entry-level salaries. Instead of giving up, they automated a monthly savings deposit right after payday, cooked weeknight dinners at home, and watched their reserve accumulate quietly.",
    introVi:
      "Sở hữu một căn hộ nhỏ ngập nắng từng có vẻ xa vời với mức lương mới ra trường của Lan và Minh. Thay vì nản lòng, cả hai cài lệnh tự động chuyển tiền tiết kiệm ngay khi nhận lương, tự nấu bữa tối ngày thường tại nhà và nhìn khoản tích lũy lớn dần lên trong âm thầm.",
    outroEn:
      "Three disciplined years later, signing the purchase agreement proved that steady small choices beat occasional windfalls.",
    outroVi:
      "Ba năm kiên trì sau đó, khoảnh khắc đặt bút ký hợp đồng mua nhà chứng minh những lựa chọn nhỏ đều đặn luôn thắng những khoản may mắn bất chợt.",
  },
  {
    topic: "Finance / Shopping & Consumption",
    emoji: "🏺",
    titleEn: "Friendly Bargaining at the Sunday Flea Market",
    titleVi: "Mặc cả vui vẻ ở phiên chợ đồ cũ Chủ nhật",
    speakers: ["Trang", "Leo"],
    introEn:
      "Under striped canvas tents at the weekend antique fair, Trang spotted a brass desk lamp tucked behind stacks of vinyl records. Knowing the first sticker price was only an opening bid, she and Leo smiled, compared craftsmanship, and bargained warmly with the vendor until both sides felt happy.",
    introVi:
      "Dưới những mái bạt sọc ở hội chợ đồ cổ cuối tuần, Trang bắt gặp chiếc đèn bàn bằng đồng giấu sau chồng đĩa than. Hiểu rằng giá dán ban đầu chỉ là mức mở lời, cô cùng Leo mỉm cười xem xét độ tinh xảo rồi mặc cả thân thiện với chủ sạp cho tới khi đôi bên đều hài lòng.",
    outroEn:
      "Walking away with a gleaming lamp at thirty percent off felt like half treasure hunt, half friendly conversation.",
    outroVi:
      "Cầm trên tay chiếc đèn sáng bóng với mức giá giảm ba mươi phần trăm mang lại cảm giác vừa như săn kho báu vừa như cuộc trò chuyện dễ mến.",
  },
  {
    topic: "Finance / Shopping & Consumption",
    emoji: "🏠",
    titleEn: "Stretching a First-Apartment Rent Budget",
    titleVi: "Cân đối ngân sách thuê căn hộ đầu tiên",
    speakers: ["Vy", "Chloe"],
    introEn:
      "With city rents climbing every spring, Vy sat at the kitchen table with Chloe spreading out utility bills, transit passes, and grocery receipts. By splitting a bright two-bedroom flat near the train line and canceling three forgotten app subscriptions, both roommates could comfortably afford their bills with room left to save.",
    introVi:
      "Khi giá thuê nhà trong thành phố tăng mỗi dịp xuân về, Vy ngồi bên bàn bếp cùng Chloe trải ra các hóa đơn điện nước, vé tàu tháng và phiếu đi chợ. Nhờ chia sẻ căn hộ hai phòng ngủ sáng sủa gần ga tàu và hủy ba gói đăng ký ứng dụng bị lãng quên, hai bạn cùng phòng đủ khả năng trang trải thoải mái mà vẫn còn dư để tiết kiệm.",
    outroEn:
      "Seeing every fixed cost written clearly on one spreadsheet turned monthly rent day from a headache into a routine.",
    outroVi:
      "Nhìn rõ từng khoản chi cố định trên một bảng tính duy nhất đã biến ngày đóng tiền nhà từ nỗi đau đầu thành việc nhẹ nhàng.",
  },
  {
    topic: "Finance / Shopping & Consumption",
    emoji: "🧾",
    titleEn: "Catching a Quiet Overcharge at Checkout",
    titleVi: "Phát hiện khoản tính lố trên hóa đơn siêu thị",
    speakers: ["Nam", "Grace"],
    introEn:
      "Normally Nam crumpled supermarket receipts straight into his tote bag without a second glance. Today, pausing by the exit with Grace, he noticed the scanner had rung up two bags of roasted coffee beans twice and overcharged him by eighteen dollars.",
    introVi:
      "Bình thường Nam vẫn vo tròn hóa đơn siêu thị nhét thẳng vào túi vải mà chẳng buồn xem lại. Hôm nay dừng chân ở cửa ra cùng Grace, anh phát hiện máy quét đã tính đúp hai túi hạt cà phê rang khiến hóa đơn bị thu lố mười tám đô la.",
    outroEn:
      "The customer service desk issued an immediate refund with an apology, making a ten-second receipt check Nam's new golden rule.",
    outroVi:
      "Quầy dịch vụ khách hàng lập tức hoàn tiền kèm lời xin lỗi, khiến thói quen kiểm tra hóa đơn trong mười giây trở thành nguyên tắc vàng mới của Nam.",
  },
  {
    topic: "Finance / Shopping & Consumption",
    emoji: "✈️",
    titleEn: "Claiming a Fair Refund for a Canceled Flight",
    titleVi: "Đòi lại khoản hoàn tiền xứng đáng khi chuyến bay bị hủy",
    speakers: ["Khang", "Noah"],
    introEn:
      "When a sudden scheduling glitch canceled their return flight two days before departure, the booking portal initially offered only a restrictive travel voucher. Khang calmly reviewed passenger rights with Noah, submitted the invoice numbers, and insisted on a full refund plus meal compensation.",
    introVi:
      "Khi sự cố lịch bay bất ngờ hủy chuyến về của họ chỉ hai ngày trước giờ khởi hành, cổng đặt vé ban đầu chỉ đưa ra phiếu đổi chuyến đầy ràng buộc. Khang bình tĩnh tra lại quyền lợi hành khách cùng Noah, gửi đầy đủ mã hóa đơn và yêu cầu hoàn đủ tiền vé kèm khoản bồi thường ăn uống.",
    outroEn:
      "Five business days later, the full sum landed back in Khang's bank account without a single cent lost.",
    outroVi:
      "Năm ngày làm việc sau, toàn bộ số tiền quay về tài khoản ngân hàng của Khang mà không hao hụt một xu.",
  },
  {
    topic: "Finance / Shopping & Consumption",
    emoji: "📊",
    titleEn: "Starting Small With Long-Term Index Investing",
    titleVi: "Khởi đầu nhỏ với kế hoạch đầu tư dài hạn",
    speakers: ["Linh", "Daniel"],
    introEn:
      "After months of feeling intimidated by flashing stock tickers and noisy market tips, Linh asked Daniel to walk her through the basics of low-cost index funds. She realized she did not need to gamble on overnight hype to earn steady compound returns over time.",
    introVi:
      "Sau nhiều tháng thấy choáng ngợp trước bảng điện nhảy số liên tục và những lời mách nước ồn ào, Linh nhờ Daniel giải thích căn bản về quỹ chỉ số chi phí thấp. Cô nhận ra mình chẳng cần đánh cược vào cơn sốt chớp nhoáng mới có thể tích lũy lợi nhuận bền vững nhờ lãi kép theo thời gian.",
    outroEn:
      "Making her first modest monthly contribution felt less like chasing luck and more like planting an orchard for her future self.",
    outroVi:
      "Thực hiện khoản góp đầu tiên khiêm tốn mỗi tháng mang lại cảm giác như đang trồng một vườn cây cho chính mình trong tương lai hơn là thử vận may.",
  },
  {
    topic: "Finance / Shopping & Consumption",
    emoji: "🥐",
    titleEn: "Crowdfunding the Corner Sourdough Bakery",
    titleVi: "Gọi vốn cộng đồng cho tiệm bánh mì men tự nhiên góc phố",
    speakers: ["Hoa", "Emma"],
    introEn:
      "Traditional banks hesitated to lend startup capital for Hoa's artisan bakery because she had no prior retail lease. Turning to neighbors who already lined up for her weekend loaves, Hoa and Emma launched a transparent crowdfunding campaign that financed a commercial deck oven in twelve days.",
    introVi:
      "Các ngân hàng truyền thống ngần ngại cho vay vốn khởi nghiệp vì Hoa chưa từng có hợp đồng thuê mặt bằng kinh doanh trước đó. Hướng tới những người hàng xóm vốn đã xếp hàng mua bánh cuối tuần của mình, Hoa và Emma mở chiến dịch gọi vốn minh bạch và huy động đủ kinh phí mua lò nướng công nghiệp chỉ trong mười hai ngày.",
    outroEn:
      "On opening morning, every early backer walked out carrying a warm country loaf stamped with a handwritten thank-you.",
    outroVi:
      "Sáng khai trương, mỗi người ủng hộ sớm đều bước ra với ổ bánh mì nóng hổi kèm tấm thiệp cảm ơn viết tay.",
  },
  {
    topic: "Finance / Shopping & Consumption",
    emoji: "💻",
    titleEn: "Comparing Deals and Insuring a Work Laptop",
    titleVi: "So sánh giá kỹ lưỡng và mua bảo hiểm cho chiếc laptop làm việc",
    speakers: ["Huy", "Alex"],
    introEn:
      "Before replacing his slowing laptop, Huy resisted impulse-buying the first flashy model in the mall window. He compared certified refurbished specs with Alex, waited for the back-to-school promotion, and used the extra savings to insure the machine against accidental spills and theft.",
    introVi:
      "Trước khi đổi chiếc laptop đã chậm chạp, Huy kìm lại cảm hứng mua vội mẫu máy bóng bẩy đầu tiên ngoài tủ kính trung tâm thương mại. Anh cùng Alex so sánh cấu hình máy tân trang chính hãng, chờ đợt ưu đãi mùa tựu trường rồi dùng khoản tiết kiệm được để mua bảo hiểm chống đổ nước và trộm cắp.",
    outroEn:
      "A smart purchase meant walking home with faster hardware, full protection, and money still left in his pocket.",
    outroVi:
      "Một quyết định mua sắm khôn ngoan giúp anh mang về cỗ máy mạnh hơn, được bảo vệ toàn diện mà ví tiền vẫn còn dư dả.",
  },
  {
    topic: "Finance / Shopping & Consumption",
    emoji: "🎓",
    titleEn: "The Day the Last Student Loan Cleared",
    titleVi: "Ngày trả xong khoản vay sinh viên cuối cùng",
    speakers: ["An", "Sam"],
    introEn:
      "For four years after graduation, An tracked her shrinking loan balance on a paper thermometer taped beside her desk. Extra weekend tutoring shifts and careful spending habits helped her repay the final installment fourteen months ahead of schedule.",
    introVi:
      "Suốt bốn năm sau khi tốt nghiệp, An theo dõi dư nợ vay học phí vơi dần trên hình nhiệt kế vẽ tay dán cạnh bàn làm việc. Những buổi dạy kèm cuối tuần cùng thói quen chi tiêu chặt chẽ đã giúp cô tất toán kỳ cuối sớm hơn kế hoạch mười bốn tháng.",
    outroEn:
      "Clicking confirm on that last transfer felt like setting down a heavy backpack she had carried since college.",
    outroVi:
      "Nhấn nút xác nhận lệnh chuyển khoản cuối cùng mang lại cảm giác nhẹ nhõm như vừa đặt xuống chiếc ba lô nặng trĩu mang từ thời đại học.",
  },
  {
    topic: "Finance / Shopping & Consumption",
    emoji: "📚",
    titleEn: "Donating Book-Fair Profits to the Youth Library",
    titleVi: "Quyên góp lợi nhuận hội sách cho thư viện thiếu nhi",
    speakers: ["Dung", "Priya"],
    introEn:
      "Neighborhood families cleared out shelves of gently read novels for a sunny Saturday fundraiser in the park courtyard. Dung and Priya tallied receipts, reimbursed volunteer printing costs cleanly, and donated every dollar of remaining profit to restock the local youth reading room.",
    introVi:
      "Các gia đình trong khu phố dọn tủ sách mang những cuốn truyện còn mới tới hội chợ gây quỹ sáng thứ Bảy đầy nắng giữa sân công viên. Dung và Priya kiểm kê biên lai, hoàn trả rõ ràng chi phí in ấn cho tình nguyện viên rồi quyên góp toàn bộ khoản lợi nhuận còn lại để bổ sung sách cho phòng đọc thiếu nhi địa phương.",
    outroEn:
      "Seeing crates of crisp picture books arrive the next Monday made every hour behind the cash box feel priceless.",
    outroVi:
      "Nhìn từng thùng sách tranh mới tinh được chuyển tới vào thứ Hai hôm sau khiến mọi giờ trực quầy thu ngân đều trở nên vô giá.",
  },

  // ======================== SCIENCE / TECH & NATURE (10 stories) ========================
  {
    topic: "Science / Tech & Nature",
    emoji: "☀️",
    titleEn: "Testing How Roof Colors Absorb Solar Heat",
    titleVi: "Thí nghiệm đo mức hấp thụ nhiệt mặt trời theo màu mái nhà",
    speakers: ["Khoa", "Maya"],
    introEn:
      "Armed with an infrared thermometer on a bright July afternoon, Khoa and Maya placed matte black and reflective white metal tiles side by side on the lab terrace. Within twenty minutes, the dark tile absorbed dramatically more solar heat while the pale surface stayed surprisingly cool to the touch.",
    introVi:
      "Cầm nhiệt kế hồng ngoại trong buổi chiều tháng Bảy nắng gắt, Khoa và Maya đặt tấm tôn đen mờ và tấm tôn trắng phản quang cạnh nhau trên sân thượng phòng thí nghiệm. Chỉ trong hai mươi phút, tấm sẫm màu hấp thụ lượng nhiệt mặt trời lớn hơn hẳn trong khi bề mặt sáng màu vẫn mát tay đáng ngạc nhiên.",
    outroEn:
      "Logging the fourteen-degree difference showed why cool-roof paint has become one of the simplest ways to lower city cooling costs.",
    outroVi:
      "Ghi nhận mức chênh lệch mười bốn độ C cho thấy vì sao sơn mái phản nhiệt trở thành một trong những cách đơn giản nhất để giảm chi phí làm mát đô thị.",
  },
  {
    topic: "Science / Tech & Nature",
    emoji: "💧",
    titleEn: "Watching Sunlit Puddles Evaporate Into Clouds",
    titleVi: "Quan sát vũng nước mưa bay hơi dưới nắng trưa",
    speakers: ["Mai", "Ben"],
    introEn:
      "After an early morning downpour left glossy puddles across the schoolyard, Mai traced chalk rings around three pools with her science club partner Ben. Every thirty minutes they measured how rapidly warm sunlight and dry wind caused the shallow water to evaporate into invisible vapor.",
    introVi:
      "Sau cơn mưa rào sáng sớm để lại những vũng nước loang loáng khắp sân trường, Mai cùng bạn chung câu lạc bộ khoa học là Ben dùng phấn khoanh viền quanh ba vũng nước. Cứ mỗi ba mươi phút, cả hai đo xem ánh nắng ấm và gió khô làm mặt nước nông bay hơi thành hơi ẩm vô hình nhanh đến mức nào.",
    outroEn:
      "By lunchtime, only dry chalk circles remained—a hands-on reminder of the endless water cycle overhead.",
    outroVi:
      "Đến giờ ăn trưa, trên sân chỉ còn lại những vòng phấn khô ráo — minh chứng sinh động ngay trước mắt về vòng tuần hoàn nước bất tận trên bầu trời.",
  },
  {
    topic: "Science / Tech & Nature",
    emoji: "❄️",
    titleEn: "When the Alpine Lake Freezes and Thaws",
    titleVi: "Khi mặt hồ trên núi đóng băng rồi tan chảy theo mùa",
    speakers: ["Minh", "Claire"],
    introEn:
      "During their winter field trip, Minh and Claire stood beside a mountain lake whose shoreline had frozen into crisp translucent glass. Returning four months later in April, they recorded how rising spring temperatures slowly melted the ice shelf and fed clear streams back down the valley.",
    introVi:
      "Trong chuyến thực địa mùa đông, Minh và Claire đứng bên hồ núi có phần mép bờ đã đóng băng trong suốt như mặt kính. Quay lại bốn tháng sau vào tháng Tư, cả hai ghi chép cách nhiệt độ mùa xuân ấm dần làm lớp băng tan chảy và đổ dòng nước trong vắt trở xuống thung lũng.",
    outroEn:
      "Comparing winter and spring water samples revealed how seasonal freezing shapes the entire alpine ecosystem.",
    outroVi:
      "So sánh mẫu nước giữa mùa đông và mùa xuân hé lộ cách chu kỳ đóng băng theo mùa định hình cả hệ sinh thái vùng núi cao.",
  },
  {
    topic: "Science / Tech & Nature",
    emoji: "🧪",
    titleEn: "Dissolving Crystals in the Chemistry Lab",
    titleVi: "Thí nghiệm hòa tan và kết tinh trong phòng hóa học",
    speakers: ["Linh", "Owen"],
    introEn:
      "With safety goggles on and glass beakers lined across the bench, Linh and Owen tested how quickly salt and sugar dissolve in chilled versus steaming water. Watching clear granules vanish faster in warm liquid helped them prepare a supersaturated solution for growing sparkling blue crystals overnight.",
    introVi:
      "Đeo kính bảo hộ bên dãy cốc thủy tinh trên bàn thí nghiệm, Linh và Owen kiểm tra tốc độ hòa tan của muối và đường trong nước lạnh so với nước nóng bốc khói. Quan sát từng hạt tinh thể biến mất nhanh hơn trong nước ấm giúp cả hai pha dung dịch quá bão hòa để nuôi những tinh thể xanh lấp lánh qua đêm.",
    outroEn:
      "Lifting a geometric cluster of crystals from the jar the next morning made basic chemistry feel like pure magic.",
    outroVi:
      "Nhấc chùm tinh thể sắc cạnh ra khỏi lọ vào sáng hôm sau khiến hóa học cơ bản trở nên kỳ diệu chẳng khác nào phép màu.",
  },
  {
    topic: "Science / Tech & Nature",
    emoji: "🌊",
    titleEn: "Mapping How Ocean Waves Erode the Cliffs",
    titleVi: "Đo đạc cách sóng biển bào mòn vách đá ven bờ",
    speakers: ["Tuan", "Rachel"],
    introEn:
      "Each autumn after storm season, coastal researcher Tuan walked the sandstone headland with Rachel to compare drone photographs against last year's cliff line. Steady Atlantic swells and salty spray gradually eroded softer rock layers, carving fresh sea arches along the bay.",
    introVi:
      "Mỗi mùa thu sau đợt bão biển, nhà nghiên cứu ven bờ Tuấn cùng Rachel đi dọc mũi đá sa thạch để đối chiếu ảnh bay chụp với đường vách đá năm ngoái. Những đợt sóng lớn đều đặn cùng hơi muối biển dần ăn mòn lớp đá mềm hơn, tạc nên các vòm đá tự nhiên mới dọc vịnh.",
    outroEn:
      "Uploading their updated coastal map helped town planners keep walking trails safely back from fragile ledges.",
    outroVi:
      "Tải bản đồ bờ biển vừa cập nhật lên hệ thống giúp các nhà quy hoạch giữ lối đi bộ tránh xa những mỏm đá yếu.",
  },
  {
    topic: "Science / Tech & Nature",
    emoji: "🐝",
    titleEn: "Filming Honeybees Pollinate the Spring Orchard",
    titleVi: "Ghi hình đàn ong mật thụ phấn giữa vườn cây mùa xuân",
    speakers: ["Thu", "Lucas"],
    introEn:
      "Pale pink apple blossoms hummed with golden honeybees as Thu aimed her macro lens along the sunlit branches. Together with botanist Lucas, she documented how tiny pollen-dusted wings pollinate thousands of flowers in a single morning to ensure autumn's harvest.",
    introVi:
      "Những chùm hoa táo hồng phớt rộn ràng tiếng ong mật vàng óng khi Thu hướng ống kính cận cảnh dọc theo cành cây ngập nắng. Cùng nhà thực vật học Lucas, cô ghi lại cách những đôi cánh phủ phấn nhỏ bé thụ phấn cho hàng nghìn bông hoa chỉ trong một buổi sáng để bảo đảm mùa quả chín cuối năm.",
    outroEn:
      "Playing back the slow-motion footage showed just how much human food depends on nature's smallest workers.",
    outroVi:
      "Xem lại đoạn phim quay chậm cho thấy nguồn lương thực của con người phụ thuộc lớn đến thế nào vào những người thợ nhỏ bé nhất của tự nhiên.",
  },
  {
    topic: "Science / Tech & Nature",
    emoji: "🐦",
    titleEn: "Tracking Songbirds Before Their Autumn Migration",
    titleVi: "Theo dõi đàn chim hót trước mùa di cư cuối thu",
    speakers: ["An", "Ethan"],
    introEn:
      "Crisp October mist rose over the wetlands as An and Ethan adjusted their binoculars from the wooden observation tower. Flocks of warblers gathered along the reeds to refuel before migrating thousands of kilometers south ahead of the first winter frost.",
    introVi:
      "Làn sương tháng Mười se lạnh bảng lảng trên đầm lầy khi An và Ethan chỉnh ống nhòm từ đài quan sát bằng gỗ. Từng đàn chim chích tụ họp dọc bãi lau sậy để nạp năng lượng trước khi di cư hàng nghìn cây số về phương nam tránh đợt sương giá đầu đông.",
    outroEn:
      "Uploading their dawn bird counts to the global wildlife tracker connected a quiet local wetland to researchers across continents.",
    outroVi:
      "Tải số liệu đếm chim lúc bình minh lên hệ thống theo dõi toàn cầu đã kết nối vùng đầm lầy yên bình địa phương với các nhà nghiên cứu khắp các châu lục.",
  },
  {
    topic: "Science / Tech & Nature",
    emoji: "🐻",
    titleEn: "Studying How Forest Wildlife Prepares to Hibernate",
    titleVi: "Tìm hiểu cách động vật rừng chuẩn bị ngủ đông",
    speakers: ["Huy", "Hannah"],
    introEn:
      "Before snow sealed the northern pine ridge, wildlife biologists Huy and Hannah checked motion-triggered trail cameras along the rocky ravine. Footage showed black bears foraging berries nonstop to build winter reserves before retreating into sheltered dens to hibernate through the coldest months.",
    introVi:
      "Trước khi tuyết phủ kín rặng thông phương bắc, hai nhà sinh học hoang dã Huy và Hannah đi kiểm tra hệ thống máy ảnh cảm biến chuyển động dọc khe núi đá. Các thước phim ghi lại cảnh gấu đen miệt mài tìm quả mọng để tích trữ năng lượng trước khi rút vào hang kín ngủ đông suốt những tháng giá rét nhất.",
    outroEn:
      "Understanding those quiet winter cycles reminded the team why undisturbed mountain corridors matter so deeply.",
    outroVi:
      "Hiểu rõ nhịp nghỉ đông lặng lẽ ấy nhắc cả nhóm vì sao việc bảo vệ các hành lang rừng nguyên vẹn lại quan trọng đến vậy.",
  },
  {
    topic: "Science / Tech & Nature",
    emoji: "⚡",
    titleEn: "Measuring Zero-Emission Electric Commuter Vans",
    titleVi: "Đo kiểm đội xe điện trung chuyển không khí thải",
    speakers: ["Nam", "Priya"],
    introEn:
      "At the municipal transit depot, engineers Nam and Priya compared air-quality monitors beside old diesel shuttles and newly delivered electric vans. Because the electric fleet does not emit tailpipe exhaust while idling at busy stops, particulate readings along the curb dropped sharply.",
    introVi:
      "Tại bến xe trung chuyển thành phố, hai kỹ sư Nam và Priya đối chiếu cảm biến chất lượng không khí đặt cạnh xe chạy dầu cũ và dàn xe điện mới bàn giao. Nhờ đội xe điện không thải khí ống xả khi dừng chờ tại các trạm đông đúc, chỉ số bụi mịn dọc vỉa hè giảm mạnh rõ rệt.",
    outroEn:
      "Sharing the clean-air data with neighborhood commuters turned technical numbers into a change everyone could literally breathe.",
    outroVi:
      "Chia sẻ dữ liệu không khí sạch với hành khách khu phố đã biến những con số kỹ thuật thành thay đổi mà ai cũng hít thở cảm nhận được.",
  },
  {
    topic: "Science / Tech & Nature",
    emoji: "📡",
    titleEn: "Offline Maps and Cloud Logs on a Field Expedition",
    titleVi: "Bản đồ ngoại tuyến và nhật ký đám mây trong chuyến thực địa",
    speakers: ["Vy", "Noah"],
    introEn:
      "The evening before hiking into the canyon where cell signals vanish completely, Vy browsed geological blogs and downloaded high-resolution topographic maps onto both tablets. Once they returned to base camp with soil readings, Noah helped her upload the full lab report to the shared research folder before dusk.",
    introVi:
      "Tối trước khi đi bộ vào hẻm núi nơi sóng điện thoại hoàn toàn mất hút, Vy đọc lướt các bài viết địa chất và tải sẵn bản đồ địa hình độ phân giải cao về cả hai máy tính bảng. Khi quay lại trạm chính với đầy đủ số liệu đất đá, Noah hỗ trợ cô tải toàn bộ báo cáo thí nghiệm lên thư mục nghiên cứu chung trước lúc trời tối.",
    outroEn:
      "Blending careful outdoor observation with reliable digital tools made their weekend expedition their smoothest survey yet.",
    outroVi:
      "Kết hợp quan sát thực địa cẩn trọng cùng công cụ số tin cậy đã biến chuyến khảo sát cuối tuần thành đợt thu thập dữ liệu suôn sẻ nhất của họ.",
  },
];

export const BATCH7_BRIDGES: Record<
  | "Emotions / Social & Relationships"
  | "Change / Growth & Process"
  | "Problem Solving & Creation"
  | "Finance / Shopping & Consumption"
  | "Science / Tech & Nature",
  StoryBridge[]
> = {
  "Emotions / Social & Relationships": [
    {
      en: "Reflecting on the people who truly stand by us, she said warmly:",
      vi: "Suy ngẫm về những người thực sự ở bên mình, cô ấy ấm áp nói:",
    },
    {
      en: "Over a quiet cup of tea after a long week, my friend opened up and shared:",
      vi: "Bên tách trà yên bình sau một tuần dài, người bạn của tôi trải lòng chia sẻ:",
    },
    {
      en: "Smiling as we looked around the table full of familiar faces, I thought:",
      vi: "Mỉm cười khi nhìn quanh bàn ăn đầy những gương mặt thân quen, tôi thầm nghĩ:",
    },
    {
      en: "Talking honestly about what keeps relationships strong over the years, he noted:",
      vi: "Trò chuyện thẳng thắn về điều giúp các mối quan hệ bền chặt theo năm tháng, anh ấy nhận xét:",
    },
    {
      en: "Pausing during our evening walk through the park, my sister reminded me:",
      vi: "Dừng bước giữa buổi dạo tối trong công viên, chị gái nhắc tôi:",
    },
    {
      en: "Thinking back on a moment of kindness I never forgot, I told the group:",
      vi: "Nhớ lại một khoảnh khắc tử tế mà tôi chẳng bao giờ quên, tôi kể với cả nhóm:",
    },
    {
      en: "Leaning back in the café booth with a grateful smile, my colleague admitted:",
      vi: "Ngả lưng trên ghế quán cà phê với nụ cười biết ơn, đồng nghiệp của tôi thừa nhận:",
    },
    {
      en: "Watching how everyone supported one another without being asked, we noticed:",
      vi: "Nhìn cách mọi người lặng lẽ nâng đỡ nhau mà chẳng cần nhắc, chúng tôi nhận ra:",
    },
    {
      en: "During a candid conversation about trust and forgiveness, my mentor observed:",
      vi: "Trong cuộc trò chuyện chân tình về niềm tin và sự tha thứ, người cố vấn của tôi đúc kết:",
    },
    {
      en: "Sharing stories at our neighborhood dinner gathering, someone laughed and remarked:",
      vi: "Kể chuyện trong bữa tối quây quần cùng xóm giềng, có người bật cười nhận xét:",
    },
    {
      en: "Writing a quick thank-you note before turning in for the night, I realized:",
      vi: "Viết vội vài dòng cảm ơn trước khi đi ngủ, tôi chợt nhận ra:",
    },
    {
      en: "Looking at how quickly warmth can soften a tense room, she added:",
      vi: "Nhìn cách sự chân thành có thể xoa dịu bầu không khí căng thẳng nhanh đến thế nào, cô ấy nói thêm:",
    },
  ],
  "Change / Growth & Process": [
    {
      en: "Looking back at how much had shifted over the past year, she observed:",
      vi: "Nhìn lại những thay đổi rõ rệt trong suốt một năm qua, cô ấy nhận xét:",
    },
    {
      en: "Flipping through last season's journal notes over morning coffee, I noticed:",
      vi: "Lật lại những trang nhật ký mùa trước bên ly cà phê sáng, tôi để ý thấy:",
    },
    {
      en: "Comparing where we started with where the project stands today, he remarked:",
      vi: "So sánh điểm xuất phát với vị trí hiện tại của dự án, anh ấy chia sẻ:",
    },
    {
      en: "Tracing the upward curve on our progress chart, our team lead pointed out:",
      vi: "Lần theo đường cong đi lên trên biểu đồ tiến độ, trưởng nhóm chúng tôi chỉ ra:",
    },
    {
      en: "Walking down a street that barely resembled its old self, we agreed:",
      vi: "Đi dọc con phố gần như lột xác hoàn toàn so với ngày xưa, chúng tôi đồng tình:",
    },
    {
      en: "Talking about the small daily habits that slowly reshape a life, my coach said:",
      vi: "Nói về những thói quen nhỏ mỗi ngày âm thầm thay đổi cuộc sống, huấn luyện viên của tôi bảo:",
    },
    {
      en: "Reviewing our quarterly milestones during the afternoon check-in, she noted:",
      vi: "Rà soát các cột mốc trong quý ở buổi họp buổi chiều, cô ấy lưu ý:",
    },
    {
      en: "Noticing how patience pays off even when results feel slow at first, I realized:",
      vi: "Nhận thấy sự kiên nhẫn luôn đem lại trái ngọt dù ban đầu kết quả có vẻ chậm, tôi hiểu ra:",
    },
    {
      en: "Reflecting on how industries and communities adapt to new eras, he commented:",
      vi: "Suy ngẫm về cách các ngành nghề và cộng đồng thích nghi với thời đại mới, anh ấy bình luận:",
    },
    {
      en: "Watching fresh green shoots push up after a tough season, my neighbor smiled and said:",
      vi: "Ngắm những chồi non vươn lên sau mùa thời tiết khắc nghiệt, người hàng xóm mỉm cười bảo:",
    },
    {
      en: "Checking our updated workflow after a month of steady tweaks, the group concluded:",
      vi: "Kiểm tra lại quy trình mới sau một tháng đều đặn điều chỉnh, cả nhóm kết luận:",
    },
    {
      en: "Thinking about what separates steady growth from standing still, she added:",
      vi: "Nghĩ về điều tạo nên khác biệt giữa phát triển bền bỉ và giậm chân tại chỗ, cô ấy nói thêm:",
    },
  ],
  "Problem Solving & Creation": [
    {
      en: "Sketching a fresh layout across the studio whiteboard, the lead designer said:",
      vi: "Phác họa bố cục mới trên bảng trắng phòng thiết kế, trưởng nhóm thiết kế nói:",
    },
    {
      en: "Examining the stubborn glitch from a completely new angle, our engineer noted:",
      vi: "Xem xét sự cố khó nhằn từ một góc nhìn hoàn toàn mới, kỹ sư của chúng tôi nhận xét:",
    },
    {
      en: "Laying out tools and spare parts across the workbench, he explained:",
      vi: "Bày các dụng cụ và linh kiện thay thế trên bàn thao tác, anh ấy giải thích:",
    },
    {
      en: "After testing our third prototype in the workshop, she smiled and reported:",
      vi: "Sau khi chạy thử nguyên mẫu thứ ba trong xưởng, cô ấy mỉm cười báo cáo:",
    },
    {
      en: "Brainstorming practical workarounds before the deadline hit, the team realized:",
      vi: "Cùng nhau nghĩ giải pháp ứng biến thiết thực trước hạn chót, cả đội nhận ra:",
    },
    {
      en: "Reviewing the checklist before kicking off the build phase, our maker mentor advised:",
      vi: "Rà lại danh sách kiểm tra trước khi bước vào khâu chế tạo, người hướng dẫn khuyên:",
    },
    {
      en: "Comparing customer feedback alongside the revised blueprint, she pointed out:",
      vi: "Đối chiếu phản hồi người dùng với bản vẽ vừa chỉnh sửa, cô ấy chỉ rõ:",
    },
    {
      en: "Pausing to inspect every joint and connection carefully, the technician remarked:",
      vi: "Dừng lại kiểm tra kỹ từng mối nối và chi tiết, kỹ thuật viên nhận định:",
    },
    {
      en: "Walking visitors through how the finished project came together, he shared:",
      vi: "Dẫn khách tham quan xem cách sản phẩm hoàn chỉnh ra đời, anh ấy chia sẻ:",
    },
    {
      en: "Celebrating the moment a tricky puzzle finally clicked into place, we joked:",
      vi: "Ăn mừng khoảnh khắc bài toán hóc búa cuối cùng cũng được giải thông, chúng tôi đùa:",
    },
    {
      en: "Jotting down improvements for the next version in our build log, I noted:",
      vi: "Ghi nhanh các điểm cần nâng cấp cho phiên bản kế tiếp vào sổ kỹ thuật, tôi ghi chú:",
    },
    {
      en: "Talking about how creativity thrives inside real constraints, she added:",
      vi: "Bàn về việc sức sáng tạo nảy nở mạnh mẽ nhất giữa những giới hạn thực tế, cô ấy nói thêm:",
    },
  ],
  "Finance / Shopping & Consumption": [
    {
      en: "Reviewing our monthly budget spreadsheet over Sunday coffee, she remarked:",
      vi: "Xem lại bảng ngân sách hằng tháng bên ly cà phê Chủ nhật, cô ấy nhận xét:",
    },
    {
      en: "Comparing price tags side by side before reaching the checkout counter, he reminded me:",
      vi: "So sánh kỹ từng nhãn giá trước khi bước ra quầy thanh toán, anh ấy nhắc tôi:",
    },
    {
      en: "Checking every line on our receipts after a busy weekend of errands, we noticed:",
      vi: "Kiểm tra từng dòng trên hóa đơn sau cuối tuần đi mua sắm bận rộn, chúng tôi thấy rõ:",
    },
    {
      en: "Talking through practical saving habits with a financial planner, I learned:",
      vi: "Trao đổi về các thói quen tiết kiệm thực tế cùng chuyên gia tài chính, tôi rút ra:",
    },
    {
      en: "Strolling past the lively stalls at the neighborhood market, my friend laughed and said:",
      vi: "Dạo qua những gian hàng nhộn nhịp ở khu chợ địa phương, bạn tôi cười bảo:",
    },
    {
      en: "Weighing a big purchase carefully before swiping the card, she pointed out:",
      vi: "Cân nhắc thật kỹ một khoản mua lớn trước khi quẹt thẻ, cô ấy chỉ ra:",
    },
    {
      en: "Splitting dinner bills and travel receipts fairly after our trip, he noted:",
      vi: "Chia đều hóa đơn ăn uống và chi phí đi lại sau chuyến du lịch, anh ấy lưu ý:",
    },
    {
      en: "Discussing how small local shops build steady cash flow, the owner explained:",
      vi: "Chia sẻ về cách các cửa tiệm nhỏ duy trì dòng tiền ổn định, chủ quán giải thích:",
    },
    {
      en: "Looking over our year-end savings goals and bank statements, we agreed:",
      vi: "Nhìn lại mục tiêu tiết kiệm cuối năm cùng sao kê ngân hàng, chúng tôi đồng ý:",
    },
    {
      en: "Asking about return policies and warranty terms before buying, the shopper confirmed:",
      vi: "Hỏi kỹ chính sách đổi trả và điều khoản bảo hành trước khi mua, người mua xác nhận:",
    },
    {
      en: "Sharing money-saving lessons learned during our first year living independently, I said:",
      vi: "Kể lại những bài học quản lý tiền bạc từ năm đầu sống tự lập, tôi nói:",
    },
    {
      en: "Reflecting on how thoughtful spending brings real peace of mind, she concluded:",
      vi: "Suy ngẫm về việc chi tiêu tỉnh táo mang lại sự an tâm thực sự, cô ấy kết luận:",
    },
  ],
  "Science / Tech & Nature": [
    {
      en: "Recording fresh measurements in our weatherproof field notebook, she observed:",
      vi: "Ghi lại các số đo mới vào cuốn sổ thực địa chống nước, cô ấy quan sát thấy:",
    },
    {
      en: "Explaining the lab demo to a curious group of students, our instructor noted:",
      vi: "Giải thích thí nghiệm minh họa cho nhóm học viên đầy tò mò, giảng viên của chúng tôi lưu ý:",
    },
    {
      en: "Checking the sensor graphs streaming onto the tablet screen, he pointed out:",
      vi: "Kiểm tra biểu đồ cảm biến hiển thị trực tiếp trên màn hình máy tính bảng, anh ấy chỉ ra:",
    },
    {
      en: "Watching nature quietly follow the laws of physics outdoors, we realized:",
      vi: "Ngắm thiên nhiên vận hành âm thầm theo các quy luật vật lý ngoài trời, chúng tôi nhận ra:",
    },
    {
      en: "Reviewing satellite photos alongside our weekend survey notes, the researcher remarked:",
      vi: "Đối chiếu ảnh vệ tinh với ghi chép khảo sát cuối tuần, nhà nghiên cứu nhận xét:",
    },
    {
      en: "Listening to the park naturalist explain seasonal wildlife shifts, I learned:",
      vi: "Lắng nghe chuyên gia công viên giải thích sự chuyển mình của động vật theo mùa, tôi biết thêm:",
    },
    {
      en: "Comparing clean-energy readings before and after the afternoon test, she reported:",
      vi: "So sánh chỉ số năng lượng sạch trước và sau buổi đo chiều nay, cô ấy báo cáo:",
    },
    {
      en: "Preparing our digital gear before heading off the grid for fieldwork, he reminded us:",
      vi: "Chuẩn bị thiết bị số trước khi vào khu vực mất sóng để khảo sát thực địa, anh ấy nhắc:",
    },
    {
      en: "Peering closely at the reaction inside the glass beaker, my lab partner exclaimed:",
      vi: "Nhìn sát vào phản ứng diễn ra bên trong cốc thủy tinh, bạn cùng phòng thí nghiệm reo lên:",
    },
    {
      en: "Tracing how sunlight, water, and wind shape the coastline, the guide explained:",
      vi: "Lần theo cách ánh nắng, nước và gió định hình đường bờ biển, hướng dẫn viên giải thích:",
    },
    {
      en: "Syncing our field files back at the research station, she added:",
      vi: "Đồng bộ các tệp dữ liệu thực địa khi quay về trạm nghiên cứu, cô ấy nói thêm:",
    },
    {
      en: "Marveling at how everyday science connects tech with the natural world, we noted:",
      vi: "Trầm trồ trước cách khoa học đời thường kết nối công nghệ với thế giới tự nhiên, chúng tôi ghi nhận:",
    },
  ],
};
