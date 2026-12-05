import type { RawStoryEntry, StoryBridge } from "./types";

export const BATCH6_STORIES: RawStoryEntry[] = [
  // =========================================================================
  // DAILY ACTIONS & ROUTINE (10 stories)
  // =========================================================================
  {
    topic: "Daily Actions & Routine",
    emoji: "🚆",
    titleEn: "The 7:15 AM Train Commute Ritual",
    titleVi: "Nghi Thức Đi Tàu Sáng Lúc 7 Giờ 15",
    speakers: ["Linh", "Minh"],
    introEn:
      "Every weekday morning, Linh and Minh meet beside the ticket gate five minutes before the express train glides onto platform two. Having their transit cards ready, backpacks zipped, and earbuds charged turns a crowded commute into forty peaceful minutes of reading.",
    introVi:
      "Mỗi sáng trong tuần, Linh và Minh đều gặp nhau cạnh cổng soát vé năm phút trước khi chuyến tàu nhanh tiến vào sân ga số hai. Chuẩn bị sẵn thẻ tàu, kéo gọn khóa ba lô và sạc đầy tai nghe giúp quãng đường đi làm đông đúc hóa thành bốn mươi phút đọc sách êm ả.",
    outroEn:
      "Stepping off at the downtown station ahead of the rush always sets a calm rhythm for the entire workday.",
    outroVi:
      "Bước xuống ga trung tâm trước giờ cao điểm lúc nào cũng tạo ra nhịp điệu thư thái cho cả ngày làm việc.",
  },
  {
    topic: "Daily Actions & Routine",
    emoji: "☕",
    titleEn: "Brewing the First Pot Before Sunrise",
    titleVi: "Pha Ấm Cà Phê Đầu Tiên Trước Bình Minh",
    speakers: ["Khoa"],
    introEn:
      "While the street outside is still hushed under pale blue light, Khoa rinses the glass carafe and scoops freshly ground beans into the filter. The slow drip of dark coffee fills the apartment with a nutty warmth long before his inbox wakes up.",
    introVi:
      "Khi con phố bên ngoài vẫn còn yên ắng dưới ánh sáng xanh dịu, Khoa tráng sạch bình thủy tinh rồi múc từng muỗng cà phê mới xay vào phin lọc. Từng giọt cà phê đậm màu rơi chậm rãi mang theo hương thơm ấm áp lan khắp căn hộ từ rất lâu trước khi hộp thư công việc thức giấc.",
    outroEn:
      "Pouring that first steaming mug reminds him that unhurried mornings are built one small habit at a time.",
    outroVi:
      "Rót ly cà phê nóng hổi đầu tiên luôn nhắc anh rằng những buổi sáng thong thả được tạo nên từ từng thói quen nhỏ mỗi ngày.",
  },
  {
    topic: "Daily Actions & Routine",
    emoji: "🗂️",
    titleEn: "Sunday Night Desk Reset",
    titleVi: "Dọn Lại Bàn Làm Việc Tối Chủ Nhật",
    speakers: ["Thảo", "Ben"],
    introEn:
      "By Sunday evening, stray receipts, sticky notes, and tangled charger cords had quietly claimed every corner of our study desk. We cleared the surface completely, wiped the wooden top, and sorted notebooks and pens back into neat trays.",
    introVi:
      "Đến tối Chủ nhật, hóa đơn lẻ, giấy ghi chú và dây sạc rối tung đã âm thầm chiếm đóng mọi góc trên bàn học của chúng tôi. Hai đứa dọn sạch mặt bàn, lau kỹ lớp gỗ rồi sắp xếp lại sổ tay và bút viết vào từng khay gọn gàng.",
    outroEn:
      "Waking up on Monday to an uncluttered desk makes starting the week feel twice as light.",
    outroVi:
      "Thức dậy vào sáng thứ Hai trước chiếc bàn tinh tươm khiến khởi đầu tuần mới nhẹ nhàng hơn gấp đôi.",
  },
  {
    topic: "Daily Actions & Routine",
    emoji: "🧺",
    titleEn: "Folding Warm Laundry on the Sofa",
    titleVi: "Gấp Quần Áo Ấm Trên Ghế Sofa",
    speakers: ["Hạnh", "Quân"],
    introEn:
      "The laundry basket came off the balcony still smelling faintly of sunshine and fresh detergent. Instead of letting the pile live on the spare chair all week, Hạnh and Quân put on an acoustic playlist and folded every shirt, towel, and pair of socks right away.",
    introVi:
      "Giỏ quần áo mang từ ban công vào vẫn còn phảng phất mùi nắng mới và nước giặt dịu nhẹ. Thay vì để đống đồ nằm chất đống trên chiếc ghế phụ cả tuần, Hạnh và Quân bật danh sách nhạc acoustic rồi gấp ngay từng chiếc áo, khăn tắm và đôi tất.",
    outroEn:
      "Stacking everything neatly inside the wardrobe took fifteen minutes and saved us from frantic weekday searches.",
    outroVi:
      "Xếp gọn gàng mọi thứ vào tủ chỉ mất mười lăm phút nhưng giúp chúng tôi khỏi phải lục tung tìm đồ vào những sáng trong tuần.",
  },
  {
    topic: "Daily Actions & Routine",
    emoji: "🧳",
    titleEn: "Packing Carry-On Bags Without Overthinking",
    titleVi: "Xếp Hành Lý Xách Tay Gọn Nhẹ",
    speakers: ["Mai", "Alex"],
    introEn:
      "With a four-day coastal trip starting at dawn, Mai laid out her checklist on the bed so nothing essential would slip through the cracks. Rolling light jackets beside a neat pouch for toothbrushes and phone chargers left plenty of room for souvenirs.",
    introVi:
      "Trước chuyến đi biển bốn ngày khởi hành lúc rạng sáng, Mai trải sẵn danh sách kiểm tra lên giường để không bỏ sót món đồ thiết yếu nào. Cuộn gọn áo khoác mỏng cạnh túi đựng bàn chải và sạc điện thoại vẫn còn chừa lại rất nhiều chỗ cho quà mang về.",
    outroEn:
      "Zipping the suitcase shut on the first try felt like our first victory of the holiday.",
    outroVi:
      "Kéo khóa chiếc va li gọn gàng ngay lần thử đầu tiên giống như chiến thắng mở màn cho kỳ nghỉ.",
  },
  {
    topic: "Daily Actions & Routine",
    emoji: "🏨",
    titleEn: "Unpacking in Ten Minutes Flat",
    titleVi: "Dỡ Hành Lý Trong Mười Phút Tròn",
    speakers: ["Vy", "Noah"],
    introEn:
      "Most travelers live out of a half-open suitcase for days, yet Vy insists on settling into a hotel room the moment the door clicks shut. Within ten minutes, coats hung neatly in the closet, toiletries lined the sink ledge, and chargers were plugged beside the bed.",
    introVi:
      "Phần lớn du khách thường để va li mở nửa chừng suốt nhiều ngày, nhưng Vy luôn muốn sắp xếp ổn định phòng khách sạn ngay khi cánh cửa vừa khép lại. Chỉ trong mười phút, áo khoác đã treo ngay ngắn trong tủ, đồ vệ sinh xếp gọn bên bồn rửa và dây sạc đã cắm sẵn đầu giường.",
    outroEn:
      "Turning a temporary room into an orderly base let us head out for dinner without a single lingering chore.",
    outroVi:
      "Biến căn phòng tạm thành chốn nghỉ gọn gàng giúp chúng tôi yên tâm ra ngoài ăn tối mà chẳng còn việc lặt vặt nào bận tâm.",
  },
  {
    topic: "Daily Actions & Routine",
    emoji: "🧹",
    titleEn: "Saturday Morning Porch and Kitchen Sweep",
    titleVi: "Quét Hiên Nhà Và Lau Bếp Sáng Thứ Bảy",
    speakers: ["Tuấn", "Lan"],
    introEn:
      "Wind from last night's storm had scattered dry leaves across the front porch while breakfast crumbs lingered along the kitchen counter. Tuấn grabbed the stiff straw broom outside as Lan soaked a microfiber cloth to wipe down every tiled surface indoors.",
    introVi:
      "Cơn gió đêm qua thổi lá khô rải đầy hiên trước trong khi vụn bánh bữa sáng vẫn còn vương trên mặt bàn bếp. Tuấn cầm chổi quét sạch khoảng sân ngoài còn Lan thấm ướt khăn mềm để lau bóng từng mặt gạch bên trong nhà.",
    outroEn:
      "When sunlight hit the spotless floor at ten o'clock, the whole house felt freshly aired and ready for weekend guests.",
    outroVi:
      "Khi nắng mười giờ chiếu xuống nền nhà sạch bóng, cả ngôi nhà như được thay áo mới và sẵn sàng đón khách cuối tuần.",
  },
  {
    topic: "Daily Actions & Routine",
    emoji: "🪴",
    titleEn: "Assembling the Flat-Pack Bookshelf",
    titleVi: "Lắp Ráp Chiếc Kệ Sách Tự Lắp",
    speakers: ["Đức", "Chloe"],
    introEn:
      "The delivery courier left a tall cardboard box in our hallway filled with wooden boards, tiny dowels, and an Allen key. Đức sorted every screw into small bowls while Chloe read the diagram aloud step by step.",
    introVi:
      "Người giao hàng đặt trước hành lang một thùng các-tông cao chứa đầy ván gỗ, chốt tròn nhỏ xíu và chiếc lục giác. Đức phân loại từng con ốc vào mấy chiếc chén nhỏ trong lúc Chloe đọc to từng bước theo sơ đồ hướng dẫn.",
    outroEn:
      "Once the final shelf clicked firmly into place, our stacked novels finally had a sturdy home against the wall.",
    outroVi:
      "Khi tấm kệ cuối cùng khớp chặt vào vị trí, chồng tiểu thuyết của chúng tôi cuối cùng cũng có một ngôi nhà vững chãi sát tường.",
  },
  {
    topic: "Daily Actions & Routine",
    emoji: "👔",
    titleEn: "Ironing and Polishing for Interview Day",
    titleVi: "Ủi Áo Đánh Giày Trước Ngày Phỏng Vấn",
    speakers: ["Hải", "Phương"],
    introEn:
      "The evening before his big job interview, Hải refused to leave a single detail to morning panic. He carefully ironed his crisp white dress shirt while Phương handed him a soft brush to polish his dark leather shoes until they gleamed.",
    introVi:
      "Tối trước buổi phỏng vấn quan trọng, Hải quyết không để bất kỳ chi tiết nhỏ nào khiến sáng hôm sau phải cuống cuồng. Anh tỉ mỉ ủi phẳng chiếc áo sơ mi trắng còn Phương đưa bàn chải mềm giúp anh đánh bóng đôi giày da sẫm màu đến khi sáng loáng.",
    outroEn:
      "Hanging the finished outfit by the closet door guaranteed he could walk out tomorrow feeling sharp and composed.",
    outroVi:
      "Treo sẵn bộ trang phục chỉn chu bên cửa tủ giúp anh chắc chắn sẽ bước ra khỏi nhà ngày mai với phong thái tự tin và điềm tĩnh.",
  },
  {
    topic: "Daily Actions & Routine",
    emoji: "♻️",
    titleEn: "Rinsing Jars for Recycling Night",
    titleVi: "Tráng Sạch Lọ Thủy Tinh Tối Phân Loại Rác",
    speakers: ["Nga", "Sam"],
    introEn:
      "Every Thursday after dinner, Nga and Sam sort the week's empty glass jars, flattened cereal boxes, and clean metal tins before pickup morning. Rinsing out sauce residue and peeling loose labels takes only five minutes at the sink.",
    introVi:
      "Mỗi tối thứ Năm sau bữa ăn, Nga và Sam lại phân loại các lọ thủy tinh rỗng, hộp ngũ cốc ép phẳng và lon kim loại sạch trong tuần trước sáng thu gom. Tráng sạch phần nước sốt còn sót và bóc lớp nhãn bong chỉ tốn năm phút bên bồn rửa.",
    outroEn:
      "Carrying the neatly sorted bins down to the curb makes caring for our neighborhood feel effortless.",
    outroVi:
      "Mang những thùng rác đã phân loại gọn gàng xuống lề đường khiến việc giữ gìn môi trường khu phố trở nên thật nhẹ nhàng.",
  },

  // =========================================================================
  // COMMUNICATION & SPEAKING (10 stories)
  // =========================================================================
  {
    topic: "Communication & Speaking",
    emoji: "🎤",
    titleEn: "Explaining the New App to Our Intern",
    titleVi: "Giải Thích Ứng Dụng Mới Cho Thực Tập Sinh",
    speakers: ["An", "Khoa"],
    introEn:
      "On his very first afternoon at the office, our new intern stared at a dashboard crowded with unfamiliar buttons and tabs. An pulled up a chair beside him and walked through each menu slowly using real customer examples instead of technical jargon.",
    introVi:
      "Ngay buổi chiều đầu tiên đi làm, bạn thực tập sinh mới nhìn chằm chằm vào bảng điều khiển đầy những nút bấm và thẻ lạ lẫm. An kéo ghế ngồi cạnh và hướng dẫn chậm rãi từng mục bằng ví dụ khách hàng thực tế thay vì dùng thuật ngữ khó hiểu.",
    outroEn:
      "By five o'clock, he was navigating the software confidently and even asked two thoughtful questions about shortcuts.",
    outroVi:
      "Đến năm giờ chiều, cậu ấy đã thao tác phần mềm rất tự tin và còn đặt thêm hai câu hỏi sắc sảo về phím tắt.",
  },
  {
    topic: "Communication & Speaking",
    emoji: "🤝",
    titleEn: "Negotiating a Fair Freelance Contract",
    titleVi: "Đàm Phán Hợp Đồng Tự Do Công Bằng",
    speakers: ["Minh", "Elena"],
    introEn:
      "The client loved Minh's design portfolio, yet the initial draft packed three rounds of extra revisions into a tight budget. Staying calm and courteous on the video call, Minh outlined clear milestones and proposed a balanced rate that worked for both sides.",
    introVi:
      "Khách hàng rất ưng hồ sơ thiết kế của Minh, nhưng bản hợp đồng nháp ban đầu lại gộp thêm ba vòng chỉnh sửa vào ngân sách eo hẹp. Giữ thái độ bình tĩnh và lịch thiệp trong cuộc gọi trực tuyến, Minh trình bày rõ các mốc bàn giao và đề xuất mức phí cân bằng cho cả hai bên.",
    outroEn:
      "Both parties signed the updated agreement that afternoon, proving that polite firmness builds stronger partnerships.",
    outroVi:
      "Cả hai bên đã ký bản thỏa thuận điều chỉnh ngay chiều hôm đó, chứng minh rằng sự kiên định nhã nhặn luôn tạo nên quan hệ hợp tác bền vững.",
  },
  {
    topic: "Communication & Speaking",
    emoji: "💬",
    titleEn: "Clearing Up a Text Message Mix-Up",
    titleVi: "Làm Rõ Hiểu Lầm Từ Một Tin Nhắn",
    speakers: ["Linh", "Huy"],
    introEn:
      "A brief two-word reply over chat had left Linh wondering whether Huy was annoyed about changing our Saturday dinner plans. Rather than guessing all evening, she picked up the phone so they could hear each other's actual tone.",
    introVi:
      "Một tin nhắn trả lời vỏn vẹn hai chữ khiến Linh băn khoăn không biết Huy có phật ý vì chuyện đổi lịch ăn tối thứ Bảy hay không. Thay vì ngồi đoán già đoán non suốt buổi tối, cô gọi thẳng điện thoại để cả hai nghe rõ giọng điệu thật của nhau.",
    outroEn:
      "Thirty seconds of honest conversation replaced an entire afternoon of worry with laughter.",
    outroVi:
      "Chỉ ba mươi giây trò chuyện thẳng thắn đã thay thế cả buổi chiều lo lắng bằng những tràng cười nhẹ nhõm.",
  },
  {
    topic: "Communication & Speaking",
    emoji: "📝",
    titleEn: "Summarizing a Two-Hour Client Meeting",
    titleVi: "Tóm Tắt Cuộc Họp Khách Hàng Hai Tiếng",
    speakers: ["Phương", "Ben"],
    introEn:
      "After two lively hours of brainstorming, the whiteboard was covered in arrows, dates, and half-finished slogans. Before anyone left the conference room, Phương distilled the whole discussion into three crisp action items and confirmed every owner.",
    introVi:
      "Sau hai tiếng thảo luận sôi nổi, tấm bảng trắng phủ kín mũi tên, mốc ngày và những câu khẩu hiệu viết dở. Trước khi mọi người rời phòng họp, Phương cô đọng toàn bộ cuộc trao đổi thành ba đầu việc rõ ràng và xác nhận lại từng người phụ trách.",
    outroEn:
      "Sending that concise recap five minutes later kept every teammate aligned without a single follow-up confusion.",
    outroVi:
      "Gửi bản tóm tắt ngắn gọn ấy năm phút sau đã giúp cả nhóm đồng bộ thông tin mà không phát sinh thêm hiểu nhầm nào.",
  },
  {
    topic: "Communication & Speaking",
    emoji: "🎯",
    titleEn: "Persuading the Client to Try a Simpler Design",
    titleVi: "Thuyết Phục Khách Hàng Chọn Thiết Kế Tối Giản",
    speakers: ["Tuấn", "Chloe"],
    introEn:
      "Our client originally wanted flashing banners and five pop-up boxes crowding the homepage at once. Instead of arguing directly, Tuấn showed side-by-side user recordings demonstrating how a cleaner layout guided visitors straight to checkout.",
    introVi:
      "Ban đầu khách hàng muốn đặt biểu ngữ nhấp nháy cùng năm khung bật lên chen chúc trên trang chủ. Thay vì tranh cãi gay gắt, Tuấn cho họ xem video trải nghiệm người dùng đặt song song để thấy bố cục gọn gàng dẫn lối tới bước thanh toán hiệu quả ra sao.",
    outroEn:
      "Seeing real evidence won the room over immediately and earned our studio enthusiastic praise.",
    outroVi:
      "Nhìn thấy bằng chứng thực tế đã thuyết phục cả phòng họp ngay lập tức và mang về cho nhóm chúng tôi nhiều lời khen ngợi.",
  },
  {
    topic: "Communication & Speaking",
    emoji: "🗣️",
    titleEn: "Rehearsing for Friday's Keynote Speech",
    titleVi: "Tập Dượt Cho Bài Phát Biểu Thứ Sáu",
    speakers: ["Thảo", "Noah"],
    introEn:
      "Standing in an empty auditorium with a clicker in hand, Thảo noticed she tended to rush whenever nerves kicked in. Noah sat in the back row timing each slide and signaling whenever she needed to pause and emphasize a key takeaway.",
    introVi:
      "Đứng giữa khán phòng trống với chiếc bút trình chiếu trên tay, Thảo nhận ra mình hay nói nhanh mỗi lúc hồi hộp. Noah ngồi ở hàng ghế cuối bấm giờ từng trang chiếu và ra hiệu mỗi khi cô cần dừng nhịp để nhấn mạnh ý chính.",
    outroEn:
      "By the third run-through, her voice carried warmly to the back wall without sounding rehearsed at all.",
    outroVi:
      "Đến lần tập thứ ba, giọng nói của cô vang ấm tới tận cuối khán phòng mà nghe vẫn tự nhiên như đang trò chuyện.",
  },
  {
    topic: "Communication & Speaking",
    emoji: "🍵",
    titleEn: "A Warm Apology Over Iced Tea",
    titleVi: "Lời Xin Lỗi Chân Thành Bên Ly Trà Đá",
    speakers: ["Mai", "Đức"],
    introEn:
      "Missing Đức's birthday dinner because of a sudden work crunch had weighed on Mai all week. She invited him to his favorite corner tea shop, owned up to dropping the ball without making excuses, and promised to make it up to him.",
    introVi:
      "Chuyện lỡ hẹn bữa tối sinh nhật Đức vì công việc đột xuất khiến Mai áy náy suốt cả tuần. Cô mời anh ra quán trà góc phố quen thuộc, thẳng thắn nhận lỗi mà không viện cớ và hứa sẽ bù đắp thật chu đáo.",
    outroEn:
      "His easy smile over two clinking glasses showed how much a sincere apology means between close friends.",
    outroVi:
      "Nụ cười thoải mái của anh bên hai ly trà cụng nhau cho thấy một lời xin lỗi chân thành đáng quý biết bao giữa những người bạn thân.",
  },
  {
    topic: "Communication & Speaking",
    emoji: "🎙️",
    titleEn: "Moderating the Neighborhood Debate Night",
    titleVi: "Điều Phối Đêm Tranh Luận Khu Phố",
    speakers: ["Quân", "Nga"],
    introEn:
      "Residents had strong opinions about turning the quiet corner lot into either a dog park or a community vegetable garden. Quân kept the floor respectful by gently reminding speakers not to interrupt and giving every neighbor two uninterrupted minutes.",
    introVi:
      "Cư dân trong khu có nhiều ý kiến trái chiều về việc biến mảnh đất góc phố thành công viên thú cưng hay vườn rau cộng đồng. Quân giữ cho buổi họp luôn ôn hòa bằng cách khéo léo nhắc mọi người không ngắt lời và dành cho mỗi người đúng hai phút trình bày trọn vẹn.",
    outroEn:
      "Once everyone felt genuinely heard, both groups happily agreed on a shared layout with space for pets and raised beds.",
    outroVi:
      "Khi ai cũng cảm thấy tiếng nói của mình được lắng nghe trọn vẹn, cả hai nhóm vui vẻ đồng thuận phương án kết hợp sân chơi thú cưng lẫn luống rau xanh.",
  },
  {
    topic: "Communication & Speaking",
    emoji: "📣",
    titleEn: "Announcing the Community Contest Winners",
    titleVi: "Công Bố Người Thắng Cuộc Thi Cộng Đồng",
    speakers: ["Vy", "Sam"],
    introEn:
      "Families packed the local library courtyard waiting to hear which young photographers had won the autumn photo contest. Vy tapped the microphone, complimented the creativity of all forty entries, and read the top three names aloud to loud cheers.",
    introVi:
      "Các gia đình tập trung chật kín sân thư viện địa phương để chờ nghe tên những nhiếp ảnh gia nhí thắng giải cuộc thi ảnh mùa thu. Vy thử micro, khen ngợi sự sáng tạo của cả bốn mươi tác phẩm rồi xướng tên ba giải cao nhất giữa tiếng reo hò rộn rã.",
    outroEn:
      "Even the runners-up beamed as we displayed every single framed photograph along the sunny hallway.",
    outroVi:
      "Ngay cả các thí sinh khuyến khích cũng rạng rỡ khi chúng tôi treo trang trọng toàn bộ các bức ảnh đóng khung dọc hành lang ngập nắng.",
  },
  {
    topic: "Communication & Speaking",
    emoji: "🤫",
    titleEn: "Whispering Notes Behind the Stage Curtain",
    titleVi: "Thì Thầm Nhắc Bài Sau Tấm Màn Sân Khấu",
    speakers: ["Lan", "Alex"],
    introEn:
      "Two minutes before the charity concert finale, our guest speaker realized he had misplaced the note card listing our sponsors. Standing hidden behind the velvet curtain, Lan quietly whispered each name in order while Alex signaled the next cue.",
    introVi:
      "Hai phút trước tiết mục kết màn đêm nhạc thiện nguyện, diễn giả khách mời chợt nhận ra mình làm rơi tấm thẻ ghi tên nhà tài trợ. Đứng nép sau tấm màn nhung, Lan khẽ thì thầm từng cái tên theo đúng thứ tự trong khi Alex ra hiệu nhịp tiếp theo.",
    outroEn:
      "The audience heard a seamless thank-you speech and never guessed the quiet teamwork happening inches offstage.",
    outroVi:
      "Khán giả được nghe bài phát biểu cảm ơn trôi chảy mà chẳng hề hay biết màn phối hợp thầm lặng ngay sát cánh gà.",
  },

  // =========================================================================
  // THINKING / LEARNING & DECISION (10 stories)
  // =========================================================================
  {
    topic: "Thinking / Learning & Decision",
    emoji: "📊",
    titleEn: "Analyzing Last Quarter's Survey Results",
    titleVi: "Phân Tích Kết Quả Khảo Sát Quý Trước",
    speakers: ["Hải", "Linh"],
    introEn:
      "More than eight hundred readers filled out our autumn feedback form, leaving a mountain of ratings and open-ended comments. Hải grouped the numbers by age and reading habit while Linh highlighted recurring suggestions that kept popping up in the margins.",
    introVi:
      "Hơn tám trăm độc giả đã điền phiếu góp ý mùa thu, để lại cả núi điểm số cùng những bình luận chi tiết. Hải nhóm dữ liệu theo độ tuổi và thói quen đọc còn Linh đánh dấu những góp ý lặp lại liên tục ở phần ghi chú.",
    outroEn:
      "Once the patterns came into focus, our next content plan practically wrote itself.",
    outroVi:
      "Ngay khi các xu hướng lộ rõ, kế hoạch nội dung tiếp theo của chúng tôi gần như tự hiện ra rành mạch.",
  },
  {
    topic: "Thinking / Learning & Decision",
    emoji: "⚖️",
    titleEn: "Weighing Two Very Different Job Offers",
    titleVi: "Cân Nhắc Hai Lời Mời Làm Việc Trái Ngược",
    speakers: ["Minh", "Thảo"],
    introEn:
      "One offer promised a higher salary at a massive corporation, while the other offered flexible hours and mentorship at a nimble design studio. Minh drew two neat columns on a yellow notepad to compare commute time, growth, and everyday happiness.",
    introVi:
      "Một lời mời hứa hẹn mức lương cao hơn ở tập đoàn lớn, còn bên kia lại có giờ giấc linh hoạt và người cố vấn tận tâm tại một xưởng thiết kế tinh gọn. Minh kẻ hai cột rõ ràng trên tờ giấy vàng để so sánh thời gian đi lại, cơ hội phát triển và niềm vui mỗi ngày.",
    outroEn:
      "Sleeping on the list gave him the clarity to pick the role that matched his long-term goals rather than short-term prestige.",
    outroVi:
      "Để danh sách qua một đêm mang lại cho anh sự sáng suốt để chọn công việc phù hợp với mục tiêu dài hạn thay vì danh tiếng nhất thời.",
  },
  {
    topic: "Thinking / Learning & Decision",
    emoji: "📚",
    titleEn: "Memorizing Key Formulas Before Finals",
    titleVi: "Ghi Nhớ Công Thức Trọng Tâm Trước Kỳ Thi",
    speakers: ["An", "Chloe"],
    introEn:
      "Staring silently at textbook pages for three hours had left An's mind completely foggy. Chloe suggested switching to active flashcards and teaching each concept aloud so his brain had to comprehend the logic instead of merely reciting symbols.",
    introVi:
      "Ngồi nhìn chằm chằm vào trang sách giáo khoa suốt ba tiếng khiến đầu óc An mơ hồ hẳn đi. Chloe gợi ý chuyển sang thẻ học chủ động và giảng lại từng khái niệm thành tiếng để bộ não hiểu thấu bản chất thay vì học vẹt ký hiệu.",
    outroEn:
      "By quiz time the next morning, every equation surfaced effortlessly the moment he read the problem.",
    outroVi:
      "Đến giờ làm bài sáng hôm sau, mọi công thức đều hiện lên nhẹ nhàng ngay khi cậu vừa đọc xong đề.",
  },
  {
    topic: "Thinking / Learning & Decision",
    emoji: "🧭",
    titleEn: "Comparing Three Apartments Side by Side",
    titleVi: "So Sánh Ba Căn Hộ Đặt Cạnh Nhau",
    speakers: ["Khoa", "Mai"],
    introEn:
      "After touring three bright rentals in one busy afternoon, every balcony and kitchen cabinet began blurring together in our heads. We sat down at a nearby café to score each place on morning sunlight, street noise, and distance to the bus stop.",
    introVi:
      "Sau khi đi xem liên tiếp ba căn hộ cho thuê trong một buổi chiều bận rộn, ban công và tủ bếp nơi nào cũng bắt đầu lẫn lộn trong đầu chúng tôi. Hai đứa ghé quán cà phê gần đó chấm điểm từng căn theo ánh nắng sáng, độ ồn đường phố và khoảng cách tới trạm xe buýt.",
    outroEn:
      "Seeing the objective scores laid out on one sheet made our final choice completely stress-free.",
    outroVi:
      "Nhìn bảng điểm khách quan trình bày trên một trang giấy khiến quyết định cuối cùng của chúng tôi hoàn toàn nhẹ nhàng.",
  },
  {
    topic: "Thinking / Learning & Decision",
    emoji: "🔍",
    titleEn: "Verifying a Viral Post Before Sharing",
    titleVi: "Kiểm Chứng Bài Đăng Lan Truyền Trước Khi Chia Sẻ",
    speakers: ["Ben", "Vy"],
    introEn:
      "A dramatic headline about a sudden citywide subway shutdown was racing through our family group chat at lightning speed. Before hitting forward, Ben checked the official transit website and noticed the photo actually came from a storm four years ago.",
    introVi:
      "Một tiêu đề giật gân về việc tàu điện toàn thành phố đột ngột ngừng chạy đang lan truyền chóng mặt trong nhóm chat gia đình. Trước khi bấm chuyển tiếp, Ben kiểm tra trang web chính thức của ngành giao thông và phát hiện bức ảnh thật ra chụp từ cơn bão bốn năm trước.",
    outroEn:
      "Taking two quiet minutes to verify the source saved the whole family from unnecessary panic.",
    outroVi:
      "Dành hai phút bình tĩnh kiểm chứng nguồn tin đã giúp cả nhà tránh được một phen hoang mang không đáng có.",
  },
  {
    topic: "Thinking / Learning & Decision",
    emoji: "💡",
    titleEn: "Evaluating Pros and Cons of Moving Abroad",
    titleVi: "Đánh Giá Được Mất Khi Chuyển Ra Nước Ngoài",
    speakers: ["Phương", "Noah"],
    introEn:
      "Receiving a two-year fellowship overseas felt both exhilarating and intimidating at the exact same moment. Over a quiet Sunday walk, Phương and Noah talked honestly about living costs, homesickness, and the rare chance to learn in a new culture.",
    introVi:
      "Nhận được học bổng hai năm ở nước ngoài mang lại cảm giác vừa phấn khích vừa hồi hộp cùng lúc. Trong buổi đi dạo yên tĩnh ngày Chủ nhật, Phương và Noah trò chuyện thẳng thắn về chi phí sinh hoạt, nỗi nhớ nhà và cơ hội hiếm có để học hỏi trong môi trường văn hóa mới.",
    outroEn:
      "Naming every fear out loud turned a daunting leap into an exciting, well-planned chapter.",
    outroVi:
      "Gọi tên thẳng thắn mọi nỗi lo đã biến bước ngoặt đầy thử thách thành một chương mới hứng khởi và có kế hoạch rõ ràng.",
  },
  {
    topic: "Thinking / Learning & Decision",
    emoji: "🧩",
    titleEn: "Deducing Why the Prototype Failed",
    titleVi: "Suy Luận Nguyên Nhân Bản Mẫu Gặp Lỗi",
    speakers: ["Đức", "Elena"],
    introEn:
      "Our miniature weather sensor worked flawlessly on the workbench yet froze every time we carried it onto the chilly balcony. Rather than guessing randomly, Đức and Elena tested one variable at a time and deduced that the battery connector shrank slightly in cold air.",
    introVi:
      "Cảm biến thời tiết thu nhỏ của chúng tôi chạy hoàn hảo trên bàn làm việc nhưng lại treo cứng mỗi khi mang ra ban công gió lạnh. Thay vì đoán mò, Đức và Elena kiểm tra từng yếu tố một rồi suy luận ra rằng đầu nối pin co nhẹ khi gặp khí lạnh.",
    outroEn:
      "Swapping in a snugger clip solved the mystery and taught us never to skip real-world testing.",
    outroVi:
      "Thay một chiếc kẹp chắc chắn hơn đã giải mã xong vấn đề và nhắc chúng tôi không bao giờ bỏ qua bước thử nghiệm thực tế.",
  },
  {
    topic: "Thinking / Learning & Decision",
    emoji: "🗓️",
    titleEn: "Prioritizing Tasks During a Packed Week",
    titleVi: "Xếp Thứ Tự Ưu Tiên Trong Tuần Bận Rộn",
    speakers: ["Hạnh", "Quân"],
    introEn:
      "Monday's to-do list stretched to nineteen items, and everything seemed to shout that it was equally urgent. Hạnh circled the three tasks with real deadlines and postponed low-impact errands until Friday afternoon.",
    introVi:
      "Danh sách việc cần làm sáng thứ Hai dài tới mười chín đầu mục, và việc nào cũng có vẻ gấp gáp ngang nhau. Hạnh khoanh tròn ba nhiệm vụ có hạn chót thật sự rồi dời những việc ít cấp bách hơn sang chiều thứ Sáu.",
    outroEn:
      "Focusing on what mattered most let her finish every critical milestone without burning out.",
    outroVi:
      "Tập trung vào điều quan trọng nhất giúp cô hoàn thành trọn vẹn mọi cột mốc then chốt mà không hề kiệt sức.",
  },
  {
    topic: "Thinking / Learning & Decision",
    emoji: "🌧️",
    titleEn: "Forecasting Traffic for the Holiday Drive",
    titleVi: "Dự Đoán Lưu Lượng Xe Cho Chuyến Đi Nghỉ Lễ",
    speakers: ["Tuấn", "Sam"],
    introEn:
      "Everyone in the city seemed determined to hit the coastal highway right after Friday's office rush. Anticipating bumper-to-bumper delays and an afternoon shower, Tuấn estimated travel times for three departure windows and picked a bright 5:30 AM start.",
    introVi:
      "Ai trong thành phố dường như cũng định đổ ra tuyến cao tốc ven biển ngay sau giờ tan tầm thứ Sáu. Lường trước cảnh kẹt xe nối đuôi nhau cùng cơn mưa chiều, Tuấn ước tính thời gian di chuyển cho ba khung giờ xuất phát rồi chốt khởi hành lúc 5 giờ 30 sáng.",
    outroEn:
      "Cruising along open roads while listening to the morning radio proved that smart planning beats sitting in brake lights.",
    outroVi:
      "Lái xe thong dong trên cung đường thoáng đãng giữa tiếng đài buổi sáng chứng minh rằng tính toán khéo léo luôn hơn cảnh nhìn đèn phanh nối dài.",
  },
  {
    topic: "Thinking / Learning & Decision",
    emoji: "📓",
    titleEn: "Quiet Evening Reflection After a Tough Year",
    titleVi: "Phút Suy Ngẫm Yên Tĩnh Sau Một Năm Thử Thách",
    speakers: ["Nhật ký"],
    introEn:
      "On the last Sunday of December, I poured a mug of chamomile tea and opened the notebook I had carried all year. Reading back through early doubts and unexpected breakthroughs helped me recognize how much steadier I had grown.",
    introVi:
      "Vào ngày Chủ nhật cuối cùng của tháng Mười Hai, tôi rót một tách trà hoa cúc rồi mở cuốn sổ tay đã đồng hành suốt cả năm. Đọc lại những băn khoăn thuở đầu cùng các bước ngoặt bất ngờ giúp tôi nhận ra mình đã trưởng thành và vững vàng hơn biết nhường nào.",
    outroEn:
      "Closing the cover with three clear intentions made the coming year feel welcoming rather than overwhelming.",
    outroVi:
      "Khép cuốn sổ lại với ba định hướng rõ ràng khiến năm mới sắp tới trở nên gần gũi và đầy hy vọng thay vì áp lực.",
  },

  // =========================================================================
  // WORK / BUSINESS & MANAGEMENT (10 stories)
  // =========================================================================
  {
    topic: "Work / Business & Management",
    emoji: "🚀",
    titleEn: "Countdown to the Mobile App Launch",
    titleVi: "Đếm Ngược Đến Giờ Ra Mắt Ứng Dụng",
    speakers: ["Minh", "Chloe"],
    introEn:
      "After six months of late sketches, user tests, and bug fixes, our mobile app sat ready for its public debut at nine sharp. Engineering, marketing, and support huddled around one shared screen to monitor live sign-ups as the release switch flipped green.",
    introVi:
      "Sau sáu tháng phác thảo, thử nghiệm người dùng và sửa lỗi miệt mài, ứng dụng di động của chúng tôi đã sẵn sàng ra mắt công chúng đúng chín giờ. Nhóm kỹ thuật, tiếp thị và hỗ trợ khách hàng quây quần quanh một màn hình chung để theo dõi lượt đăng ký trực tiếp khi nút phát hành chuyển xanh.",
    outroEn:
      "Watching the first thousand users explore the new features smoothly made every late evening feel worthwhile.",
    outroVi:
      "Chứng kiến một nghìn người dùng đầu tiên trải nghiệm mượt mà các tính năng mới khiến bao buổi tối làm muộn đều trở nên xứng đáng.",
  },
  {
    topic: "Work / Business & Management",
    emoji: "📋",
    titleEn: "Delegating Routine Work Before Vacation",
    titleVi: "Giao Phó Việc Thường Nhật Trước Kỳ Nghỉ",
    speakers: ["Phương", "An"],
    introEn:
      "In previous years, Phương carried her work laptop to the beach because she hesitated to hand off daily reports. This time she wrote clear checklists, delegated weekly updates to An, and trusted her well-trained team to handle incoming requests.",
    introVi:
      "Những năm trước, Phương lúc nào cũng mang theo laptop công việc ra bãi biển vì ngại bàn giao báo cáo hằng ngày. Lần này cô viết hướng dẫn thật rõ ràng, giao phần cập nhật tuần cho An và tin tưởng đội ngũ đã được đào tạo bài bản xử lý các yêu cầu phát sinh.",
    outroEn:
      "Returning to a calm inbox proved that smart delegation empowers teammates while giving leaders room to recharge.",
    outroVi:
      "Trở về với hộp thư gọn gàng chứng minh rằng ủy quyền đúng cách vừa giúp đồng đội trưởng thành vừa cho người quản lý thời gian nạp lại năng lượng.",
  },
  {
    topic: "Work / Business & Management",
    emoji: "👥",
    titleEn: "Supervising Twelve Summer Interns",
    titleVi: "Hướng Dẫn Mười Hai Thực Tập Sinh Mùa Hè",
    speakers: ["Linh", "Ben"],
    introEn:
      "Welcoming twelve energetic university interns on the same Monday morning filled the third floor with curiosity and notebooks. Linh paired each student with a mentor, set realistic weekly goals, and held upbeat Friday demos to celebrate progress.",
    introVi:
      "Chào đón mười hai bạn thực tập sinh đại học tràn đầy năng lượng vào cùng một sáng thứ Hai khiến tầng ba rộn ràng tiếng trao đổi và sổ tay. Linh ghép cặp từng bạn với một người hướng dẫn, đặt mục tiêu tuần vừa sức và tổ chức buổi trình diễn vui vẻ mỗi thứ Sáu để ghi nhận tiến bộ.",
    outroEn:
      "By August, their fresh perspectives had improved three internal tools we used every single day.",
    outroVi:
      "Đến tháng Tám, góc nhìn mới mẻ của các bạn đã giúp cải tiến hẳn ba công cụ nội bộ mà công ty dùng hằng ngày.",
  },
  {
    topic: "Work / Business & Management",
    emoji: "⚙️",
    titleEn: "Streamlining Our Monthly Invoice Workflow",
    titleVi: "Tinh Giản Quy Trình Duyệt Hóa Đơn Hằng Tháng",
    speakers: ["Khoa", "Elena"],
    introEn:
      "Every month-end used to trigger a paper chase of printed forms waiting on four different managers' desks for signatures. Khoa and Elena implemented an automated approval template that routed routine bills straight to accounting in minutes.",
    introVi:
      "Cuối tháng nào trước đây cũng biến thành cuộc rượt đuổi giấy tờ khi các biểu mẫu in sẵn nằm chờ chữ ký trên bàn bốn quản lý khác nhau. Khoa và Elena triển khai quy trình phê duyệt tự động giúp chuyển thẳng hóa đơn định kỳ sang bộ phận kế toán chỉ trong vài phút.",
    outroEn:
      "Cutting approval time from five days to half an afternoon freed everyone to focus on higher-value projects.",
    outroVi:
      "Rút ngắn thời gian duyệt từ năm ngày xuống còn nửa buổi chiều giúp mọi người rảnh tay tập trung vào các dự án giá trị hơn.",
  },
  {
    topic: "Work / Business & Management",
    emoji: "🌱",
    titleEn: "Expanding the Coffee Shop to a Second District",
    titleVi: "Mở Rộng Quán Cà Phê Sang Quận Thứ Hai",
    speakers: ["Tuấn", "Mai"],
    introEn:
      "Our neighborhood roastery had been packed to the doorway every weekend for a full year, signaling it was time to grow carefully. Tuấn and Mai studied foot traffic in a neighboring district, procured a second espresso machine, and trained our head barista to oversee the new counter.",
    introVi:
      "Quán rang xay nhỏ trong khu phố đã kín chỗ ra tận cửa mỗi dịp cuối tuần suốt cả năm trời, báo hiệu đã đến lúc mở rộng một cách thận trọng. Tuấn và Mai khảo sát lượng khách qua lại ở quận kế bên, đặt mua thêm máy pha espresso thứ hai và đào tạo barista trưởng quản lý quầy mới.",
    outroEn:
      "Opening the second branch without losing our warm personal service showed we were ready to thrive at a larger scale.",
    outroVi:
      "Khai trương chi nhánh thứ hai mà vẫn giữ trọn phong cách phục vụ ấm áp cho thấy quán đã sẵn sàng phát triển mạnh ở quy mô lớn hơn.",
  },
  {
    topic: "Work / Business & Management",
    emoji: "💼",
    titleEn: "Pitching the Startup Plan to Early Investors",
    titleVi: "Thuyết Trình Kế Hoạch Khởi Nghiệp Trước Nhà Đầu Tư",
    speakers: ["Hải", "Noah"],
    introEn:
      "With ten minutes on the timer in a sunlit glass boardroom, Hải and Noah walked three seed investors through their logistics prototype. Instead of flashy buzzwords, they shared honest unit economics, real pilot customer feedback, and a grounded hiring roadmap.",
    introVi:
      "Với đúng mười phút bấm giờ trong phòng họp kính tràn ngập nắng, Hải và Noah trình bày bản mẫu giải pháp vận tải trước ba nhà đầu tư hạt giống. Thay vì dùng những từ ngữ hoa mỹ, cả hai chia sẻ con số chi phí thực tế, phản hồi từ khách hàng thử nghiệm và lộ trình tuyển dụng sát thực tiễn.",
    outroEn:
      "Two funds asked for a follow-up term sheet before we even reached the lobby elevator.",
    outroVi:
      "Hai quỹ đầu tư đã đề nghị gửi bản thỏa thuận bước tiếp theo trước cả khi chúng tôi kịp đi tới thang máy ở sảnh.",
  },
  {
    topic: "Work / Business & Management",
    emoji: "🧮",
    titleEn: "Reviewing the Annual Department Budget",
    titleVi: "Rà Soát Ngân Sách Hằng Năm Của Phòng Ban",
    speakers: ["Nga", "Quân"],
    introEn:
      "Spreadsheets glowed across two monitors as Nga and Quân audited last year's software subscriptions and travel receipts. By trimming unused licenses, they found room to allocate fresh funding for staff training and better ergonomic monitors.",
    introVi:
      "Các bảng tính sáng rực trên hai màn hình khi Nga và Quân rà soát lại các gói phần mềm và hóa đơn công tác của năm ngoái. Nhờ cắt bỏ những tài khoản không còn dùng đến, cả hai đã dành ra khoản ngân sách mới cho đào tạo nhân sự và nâng cấp màn hình làm việc.",
    outroEn:
      "Presenting a balanced, transparent budget won quick approval from leadership in a single session.",
    outroVi:
      "Trình bày một bản ngân sách cân đối và minh bạch đã nhận được sự phê duyệt nhanh chóng từ ban lãnh đạo ngay trong một phiên họp.",
  },
  {
    topic: "Work / Business & Management",
    emoji: "🌍",
    titleEn: "Coordinating Teams Across Three Time Zones",
    titleVi: "Điều Phối Đội Nhóm Qua Ba Múi Giờ",
    speakers: ["Vy", "Alex"],
    introEn:
      "When engineers work in Hanoi, designers log in from London, and clients call from Toronto, finding one overlapping hour feels like solving a puzzle. Vy rotated meeting times fairly each month and wrote clear handoff notes so nobody had to work past midnight.",
    introVi:
      "Khi kỹ sư làm việc tại Hà Nội, nhà thiết kế trực tuyến từ London còn khách hàng gọi từ Toronto, tìm ra một khung giờ giao nhau giống như giải một bài toán khó. Vy xoay vòng giờ họp công bằng mỗi tháng và viết ghi chú bàn giao thật rõ để chẳng ai phải thức quá nửa đêm.",
    outroEn:
      "Thoughtful coordination turned a tricky global schedule into a twenty-four-hour relay that kept work moving.",
    outroVi:
      "Sự điều phối tinh tế đã biến lịch trình toàn cầu đầy thử thách thành cuộc tiếp sức hai mươi bốn giờ giúp công việc luôn trôi chảy.",
  },
  {
    topic: "Work / Business & Management",
    emoji: "🎯",
    titleEn: "Recruiting Engineers for the New Division",
    titleVi: "Tuyển Dụng Kỹ Sư Cho Bộ Phận Mới",
    speakers: ["Đức", "Thảo"],
    introEn:
      "Building a brand-new data division meant recruiting curious problem-solvers who enjoyed collaborating rather than working in silos. Đức and Thảo redesigned the interview process around practical pair-programming sessions instead of trick whiteboard riddles.",
    introVi:
      "Xây dựng bộ phận dữ liệu hoàn toàn mới đòi hỏi chiêu mộ những người ham giải quyết vấn đề và yêu thích hợp tác thay vì làm việc tách biệt. Đức và Thảo thiết kế lại quy trình phỏng vấn xoay quanh buổi lập trình cặp thực tế thay vì các câu đố mẹo trên bảng trắng.",
    outroEn:
      "Candidates praised the respectful experience, and three standout engineers accepted our offers within two weeks.",
    outroVi:
      "Các ứng viên đánh giá rất cao trải nghiệm tôn trọng ấy, và ba kỹ sư xuất sắc đã nhận lời mời làm việc chỉ trong vòng hai tuần.",
  },
  {
    topic: "Work / Business & Management",
    emoji: "🏆",
    titleEn: "Strategy Retreat for Next Year's Roadmap",
    titleVi: "Chuyến Hoạch Định Chiến Lược Lộ Trình Năm Tới",
    speakers: ["Hạnh", "Sam"],
    introEn:
      "Stepping away from ringing phones for two days at a quiet lakeside lodge let our team leaders think beyond next Friday's checklist. Together we reviewed customer wins, debated bold bets, and mapped four realistic quarterly milestones on poster paper.",
    introVi:
      "Tạm rời xa tiếng chuông điện thoại suốt hai ngày tại khu nghỉ yên tĩnh bên hồ giúp các trưởng nhóm suy nghĩ xa hơn danh sách việc của thứ Sáu tới. Cả nhóm cùng nhìn lại những thành tựu với khách hàng, thảo luận các bước đi táo bạo và vạch ra bốn cột mốc quý thực tế trên giấy khổ lớn.",
    outroEn:
      "Everyone drove back to the city energized and confident about how to execute the year ahead.",
    outroVi:
      "Ai cũng lái xe trở về thành phố với nguồn năng lượng dồi dào và sự tự tin vào cách thực thi kế hoạch cho cả năm tới.",
  },

  // =========================================================================
  // MOVEMENT & PHYSICAL ACTIONS (10 stories)
  // =========================================================================
  {
    topic: "Movement & Physical Actions",
    emoji: "🚌",
    titleEn: "Sprinting for the Last Evening Bus",
    titleVi: "Chạy Nước Rút Đuổi Theo Chuyến Xe Buýt Cuối",
    speakers: ["Minh", "An"],
    introEn:
      "Just as we rounded the corner from the cinema, we spotted the glowing number 14 bus pulling up to the shelter half a block away. Grabbing our jackets tightly, Minh and An sprinted down the damp sidewalk waving wildly at the driver.",
    introVi:
      "Vừa rẽ qua góc phố rời rạp chiếu phim, chúng tôi thoáng thấy chiếc xe buýt số 14 sáng đèn đang tấp vào nhà chờ cách đó nửa dãy phố. Ôm chặt áo khoác, Minh và An chạy nước rút dọc vỉa hè ẩm ướt và vẫy tay lia lịa với bác tài.",
    outroEn:
      "We tumbled through the folding doors out of breath and laughing as the driver smiled and waited for us to sit.",
    outroVi:
      "Hai đứa thở hổn hển bước vội qua cánh cửa xếp rồi bật cười khi bác tài mỉm cười chờ chúng tôi ngồi ổn định chỗ.",
  },
  {
    topic: "Movement & Physical Actions",
    emoji: "🌅",
    titleEn: "Strolling Along the Riverbank After Dinner",
    titleVi: "Tản Bộ Dọc Bờ Sông Sau Bữa Tối",
    speakers: ["Linh", "Noah"],
    introEn:
      "With golden streetlights reflecting on the slow water, nobody felt ready to head indoors right after a hearty meal. Linh and Noah strolled down the tree-lined promenade while tall palms swayed gently in the cool evening breeze.",
    introVi:
      "Khi ánh đèn đường vàng ấm phản chiếu lấp lánh trên mặt nước êm đềm, chẳng ai muốn vội vã về nhà ngay sau bữa tối no nê. Linh và Noah thong thả tản bộ dọc lối đi rợp bóng cây trong lúc hàng cọ cao đung đưa nhẹ theo làn gió mát buổi tối.",
    outroEn:
      "Half an hour of easy walking cleared our minds far better than scrolling on the couch ever could.",
    outroVi:
      "Nửa tiếng đi bộ thong dong giúp đầu óc chúng tôi thư thái hơn nhiều so với việc ngồi lướt điện thoại trên ghế sofa.",
  },
  {
    topic: "Movement & Physical Actions",
    emoji: "🥾",
    titleEn: "Climbing the Stone Trail to the Lighthouse",
    titleVi: "Leo Con Đường Đá Lên Ngọn Hải Đăng",
    speakers: ["Khoa", "Chloe"],
    introEn:
      "Three hundred uneven stone steps wound up the breezy coastal cliff toward the whitewashed lighthouse tower. Khoa and Chloe paced themselves steadily, pausing halfway up to lean against the low stone rail and catch the salty ocean view.",
    introVi:
      "Ba trăm bậc đá mấp mô uốn lượn men theo vách đá ven biển đầy gió dẫn lên ngọn hải đăng sơn trắng. Khoa và Chloe giữ nhịp bước đều đặn, dừng lại giữa chừng tựa vào lan can đá thấp để ngắm khung cảnh đại dương mặn mòi.",
    outroEn:
      "Reaching the breezy summit as fishing boats drifted across the bay rewarded every tired calf muscle.",
    outroVi:
      "Đặt chân lên đỉnh lộng gió đúng lúc những con thuyền đánh cá trôi chậm trên vịnh là phần thưởng xứng đáng cho đôi chân mỏi nhừ.",
  },
  {
    topic: "Movement & Physical Actions",
    emoji: "🌧️",
    titleEn: "Leaping Over Rain Puddles on the Sidewalk",
    titleVi: "Nhảy Qua Những Vũng Nước Mưa Trên Vỉa Hè",
    speakers: ["Mai", "Ben"],
    introEn:
      "A brief afternoon downpour had turned our walk back from the bakery into an obstacle course of shimmering rainwater pools. Determined to keep her canvas sneakers dry, Mai leapt briskly from curbstone to dry brick while Ben balanced a paper bag of croissants.",
    introVi:
      "Cơn mưa rào ngắn buổi chiều đã biến đoạn đường đi bộ từ tiệm bánh về nhà thành đường chạy vượt chướng ngại vật đầy vũng nước lấp lánh. Quyết giữ đôi giày vải trắng luôn khô ráo, Mai nhảy phóc nhanh nhẹn từ mép vỉa hè sang từng viên gạch khô còn Ben giữ thăng bằng túi bánh sừng bò.",
    outroEn:
      "We reached our doorstep with dry socks, warm pastries, and grins like two kids leaving school.",
    outroVi:
      "Chúng tôi về tới cửa nhà với đôi tất khô ráo, túi bánh còn ấm nóng và nụ cười tươi như hai đứa trẻ vừa tan học.",
  },
  {
    topic: "Movement & Physical Actions",
    emoji: "🏋️",
    titleEn: "Early Morning Stretch and Gym Session",
    titleVi: "Khởi Động Và Tập Luyện Sáng Sớm Tại Phòng Gym",
    speakers: ["Tuấn", "Sam"],
    introEn:
      "After sitting hunched over keyboards all week, our shoulders felt as stiff as wooden boards when we stepped onto the rubber gym mats. Tuấn led a ten-minute routine to stretch our arms, twist gently through the spine, and loosen tight hips before lifting a single weight.",
    introVi:
      "Sau cả tuần ngồi khom lưng trước bàn phím, vai chúng tôi cứng đờ như khúc gỗ khi vừa bước lên thảm tập cao su. Tuấn dẫn bài khởi động mười phút để duỗi căng cánh tay, xoay nhẹ cột sống và làm mềm khớp hông trước khi nhấc bất kỳ quả tạ nào.",
    outroEn:
      "Walking out into the morning sun with loose shoulders and steady energy felt better than a double espresso.",
    outroVi:
      "Bước ra đón nắng sớm với đôi vai nhẹ bẫng và nguồn năng lượng bền bỉ còn sảng khoái hơn cả một ly espresso đậm đặc.",
  },
  {
    topic: "Movement & Physical Actions",
    emoji: "🚴",
    titleEn: "Dodging Potholes on the Weekend Bike Ride",
    titleVi: "Né Ổ Gà Trong Chuyến Đạp Xe Cuối Tuần",
    speakers: ["Hải", "Vy"],
    introEn:
      "Our favorite country lane offered shaded bamboo groves and fresh morning air, along with a few sneaky potholes hidden in the dappled shadows. Pedaling in front, Hải pointed out rough patches early so Vy could smoothly dodge every bump without losing momentum.",
    introVi:
      "Con đường làng yêu thích của chúng tôi có rặng tre rợp bóng và không khí sáng sớm trong lành, nhưng cũng ẩn giấu vài ổ gà tinh quái dưới bóng râm loang lổ. Đạp xe phía trước, Hải chỉ sớm từng đoạn mặt đường gồ ghề để Vy lách gọn từng chỗ xóc mà không bị mất đà.",
    outroEn:
      "Coasting down the final stretch to the riverside coffee stand left both of us buzzing with endorphins.",
    outroVi:
      "Thả dốc nhẹ nhàng đoạn cuối tới quán cà phê ven sông khiến cả hai chúng tôi tràn đầy phấn chấn.",
  },
  {
    topic: "Movement & Physical Actions",
    emoji: "⛰️",
    titleEn: "Descending the Rocky Ridge Before Sunset",
    titleVi: "Xuống Dốc Núi Đá Trước Lúc Hoàng Hôn",
    speakers: ["Đức", "Elena"],
    introEn:
      "Orange twilight began brushing the treetops just as we packed up our cameras on the rocky ridge. Leaning slightly back with trekking poles planted firmly, Đức and Elena descended the steep switchbacks carefully so neither would stumble on loose gravel.",
    introVi:
      "Ánh hoàng hôn màu cam bắt đầu phủ lên ngọn cây đúng lúc chúng tôi cất máy ảnh trên sống núi đá. Ngả nhẹ trọng tâm về sau cùng đôi gậy leo núi chống chắc tay, Đức và Elena đi xuống từng khúc cua dốc thật cẩn thận để không ai bị vấp trên lớp sỏi trượt.",
    outroEn:
      "Reaching the trailhead parking lot right before dusk arrived felt like textbook mountain timing.",
    outroVi:
      "Về tới bãi đỗ xe chân núi ngay trước khi trời sập tối thật đúng chuẩn canh giờ leo núi chuyên nghiệp.",
  },
  {
    topic: "Movement & Physical Actions",
    emoji: "🏊",
    titleEn: "Plunging Into the Cool Pool on a Hot Noon",
    titleVi: "Lao Mình Xuống Hồ Bơi Mát Lạnh Giữa Trưa Nắng",
    speakers: ["Quân", "Phương"],
    introEn:
      "The midday summer heat shimmered above the concrete deck as Quân crouched at the edge of the turquoise lane. With one clean push off the tiles, he plunged beneath the cool surface and glided halfway across the pool before taking a breath.",
    introVi:
      "Cái nắng trưa hè hầm hập phả lên mặt sàn bê tông khi Quân khom người sát mép làn bơi xanh ngọc. Chỉ với một cú đạp dứt khoát từ thành gạch, anh lao mình xuống làn nước mát rượi và lướt êm qua nửa hồ trước khi ngoi lên lấy hơi.",
    outroEn:
      "Twenty steady laps washed away every trace of afternoon sluggishness in an instant.",
    outroVi:
      "Hai mươi vòng bơi đều nhịp đã cuốn trôi ngay tức khắc mọi cảm giác uể oải của buổi trưa hè.",
  },
  {
    topic: "Movement & Physical Actions",
    emoji: "⛸️",
    titleEn: "Gliding and Spinning at the Ice Rink",
    titleVi: "Lướt Nhẹ Và Xoay Vòng Trên Sân Trượt Băng",
    speakers: ["Thảo", "Alex"],
    introEn:
      "During her first ten minutes on fresh ice, Thảo clung tightly to the padded railing while Alex demonstrated how to bend her knees for balance. Soon she let go, pushed off cautiously, and glided in wide smooth arcs around the chilly rink.",
    introVi:
      "Trong mười phút đầu tiên đặt chân lên mặt băng mới, Thảo bám chặt lấy thành chắn bọc đệm trong khi Alex chỉ cô cách khuỵu nhẹ gối để giữ thăng bằng. Chẳng mấy chốc cô buông tay, đẩy chân dè dặt rồi lướt êm theo những vòng cung rộng quanh sân băng mát lạnh.",
    outroEn:
      "Even one playful tumble onto the ice only made her laugh louder before jumping right back up.",
    outroVi:
      "Ngay cả một cú ngã nhẹ vui nhộn xuống mặt băng cũng chỉ làm cô cười lớn hơn trước khi bật dậy trượt tiếp.",
  },
  {
    topic: "Movement & Physical Actions",
    emoji: "🌿",
    titleEn: "Wandering Through the Old Market Alleys",
    titleVi: "Lang Thang Qua Những Con Hẻm Chợ Cũ",
    speakers: ["Hạnh", "Lan"],
    introEn:
      "Without a fixed shopping list or a ticking clock, Hạnh and Lan spent Saturday morning wandering through the maze of flower stalls and spice shops. Every narrow turn invited us to crouch beside baskets of fresh herbs, grab warm rice cakes, and watch neighbors greet one another.",
    introVi:
      "Không danh sách mua sắm cố định cũng chẳng vội vàng đồng hồ, Hạnh và Lan dành trọn sáng thứ Bảy lang thang qua mê cung những sạp hoa và hàng gia vị. Mỗi khúc rẽ nhỏ lại mời gọi chúng tôi ngồi xổm bên rổ rau thơm tươi rói, mua nắm bánh nóng và ngắm hàng xóm chào hỏi nhau.",
    outroEn:
      "By noon our canvas totes were full of color, and our step counter quietly crossed ten thousand steps.",
    outroVi:
      "Đến trưa chiếc túi vải của hai đứa đã đầy sắc màu còn đồng hồ đếm bước cũng âm thầm vượt mốc mười nghìn bước chân.",
  },
];

export const BATCH6_BRIDGES: Record<
  | "Daily Actions & Routine"
  | "Communication & Speaking"
  | "Thinking / Learning & Decision"
  | "Work / Business & Management"
  | "Movement & Physical Actions",
  StoryBridge[]
> = {
  "Daily Actions & Routine": [
    {
      en: "Right as our morning routine picked up pace, one practical habit stood out:",
      vi: "Ngay khi nhịp sinh hoạt buổi sáng bắt đầu vào guồng, một thói quen thiết thực hiện ra rõ rệt:",
    },
    {
      en: "Before stepping out the front door, I always double-check one simple thing:",
      vi: "Trước khi bước ra khỏi cửa chính, tôi luôn kiểm tra lại một điều đơn giản:",
    },
    {
      en: "Keeping the apartment calm and tidy gets much easier the moment you remember:",
      vi: "Giữ căn hộ ngăn nắp và dễ chịu sẽ nhẹ nhàng hơn nhiều ngay khi bạn nhớ:",
    },
    {
      en: "Halfway through our weekend chores, a quick reminder saved us extra work:",
      vi: "Giữa buổi dọn dẹp cuối tuần, một lời nhắc nhanh đã giúp chúng tôi đỡ mất thêm công sức:",
    },
    {
      en: "Looking around the kitchen and hallway, you can tell our day runs smoothly when:",
      vi: "Nhìn quanh gian bếp và hành lang, bạn có thể thấy một ngày trôi chảy hẳn lên khi:",
    },
    {
      en: "One small household detail makes everyday life feel noticeably better:",
      vi: "Một chi tiết nho nhỏ trong nhà khiến sinh hoạt thường ngày dễ chịu hơn trông thấy:",
    },
    {
      en: "As evening winds down, there is one quiet chore we never skip:",
      vi: "Khi buổi tối dần lắng xuống, có một việc nhà nhẹ nhàng chúng tôi chẳng bao giờ bỏ qua:",
    },
    {
      en: "Whenever a busy week leaves the house looking a bit chaotic, we start right here:",
      vi: "Mỗi khi một tuần bận rộn khiến nhà cửa hơi bề bộn, chúng tôi luôn bắt đầu từ đây:",
    },
    {
      en: "Preparing everything the night before pays off immediately because:",
      vi: "Chuẩn bị mọi thứ từ tối hôm trước phát huy tác dụng ngay lập tức bởi:",
    },
    {
      en: "Even the most ordinary weekday feels lighter once this habit becomes second nature:",
      vi: "Ngay cả một ngày trong tuần bình thường nhất cũng nhẹ nhõm hơn khi thói quen này trở thành phản xạ:",
    },
    {
      en: "While tidying up the living room together, my friend laughed and remarked:",
      vi: "Trong lúc cùng nhau thu dọn phòng khách, bạn tôi bật cười và nhận xét:",
    },
    {
      en: "At the heart of a dependable daily routine is a simple action like this:",
      vi: "Cốt lõi của một nhịp sống hằng ngày gọn gàng nằm ở hành động giản dị như thế này:",
    },
  ],
  "Communication & Speaking": [
    {
      en: "In the middle of a lively conversation, choosing the right words matters most when:",
      vi: "Giữa một cuộc trò chuyện sôi nổi, chọn đúng lời nói trở nên quan trọng nhất khi:",
    },
    {
      en: "Before anyone jumped to conclusions across the table, someone spoke up clearly:",
      vi: "Trước khi có ai vội kết luận bên bàn họp, một người đã lên tiếng thật rõ ràng:",
    },
    {
      en: "Good communication often comes down to one honest moment like this:",
      vi: "Giao tiếp hiệu quả thường gói gọn trong một khoảnh khắc chân thành như thế này:",
    },
    {
      en: "Listening closely during the discussion, I noticed how smoothly things went when:",
      vi: "Lắng nghe kỹ suốt buổi trao đổi, tôi nhận ra mọi việc trôi chảy biết bao khi:",
    },
    {
      en: "Whenever a tricky topic comes up with friends or clients, keep this in mind:",
      vi: "Mỗi khi một chủ đề nhạy cảm xuất hiện cùng bạn bè hay khách hàng, hãy nhớ điều này:",
    },
    {
      en: "Right before wrapping up the call, we made sure one key message was crystal clear:",
      vi: "Ngay trước khi kết thúc cuộc gọi, chúng tôi đảm bảo một thông điệp quan trọng được truyền đạt rõ ràng:",
    },
    {
      en: "A respectful tone can shift the entire mood of a room, especially when:",
      vi: "Giọng điệu tôn trọng có thể đổi hẳn bầu không khí cả căn phòng, nhất là khi:",
    },
    {
      en: "Backstage and in meetings alike, one timely remark can save everyone hours:",
      vi: "Từ sau cánh gà cho tới phòng họp, một lời nói đúng lúc có thể tiết kiệm cho cả nhóm hàng giờ liền:",
    },
    {
      en: "Pausing to gather our thoughts helped us deliver the point cleanly:",
      vi: "Dừng lại một nhịp để sắp xếp suy nghĩ giúp chúng tôi diễn đạt trọn ý hơn:",
    },
    {
      en: "If you want people to truly hear your idea, notice what happens here:",
      vi: "Nếu bạn muốn mọi người thực sự lắng nghe ý tưởng của mình, hãy để ý điều diễn ra sau đây:",
    },
    {
      en: "Across the busy café table, the conversation took a helpful turn as soon as:",
      vi: "Bên chiếc bàn quán cà phê rộn ràng, cuộc trò chuyện chuyển sang hướng tích cực ngay khi:",
    },
    {
      en: "Every memorable speaker learns early on that clarity starts right here:",
      vi: "Mỗi người diễn đạt ấn tượng đều sớm nhận ra rằng sự mạch lạc bắt đầu ngay từ đây:",
    },
  ],
  "Thinking / Learning & Decision": [
    {
      en: "Stepping back to look at the full picture led us to an important realization:",
      vi: "Lùi lại một bước để nhìn toàn cảnh đã dẫn chúng tôi đến một nhận định quan trọng:",
    },
    {
      en: "Before locking in a big decision, taking a quiet pause pays off because:",
      vi: "Trước khi chốt một quyết định lớn, dành một khoảng lặng suy xét luôn đáng giá vì:",
    },
    {
      en: "Studying the details side by side made our next move much clearer:",
      vi: "Đặt từng chi tiết cạnh nhau để xem xét khiến bước đi tiếp theo của chúng tôi sáng tỏ hơn hẳn:",
    },
    {
      en: "Whenever the facts seem tangled at first glance, a sharp thinker starts here:",
      vi: "Mỗi khi dữ kiện có vẻ rối rắm lúc mới nhìn qua, người tư duy sắc bén luôn bắt đầu từ đây:",
    },
    {
      en: "Halfway through our notes, one insightful question shifted how we saw the problem:",
      vi: "Đọc đến nửa trang ghi chép, một câu hỏi tinh tế đã thay đổi cách chúng tôi nhìn nhận vấn đề:",
    },
    {
      en: "Learning something challenging clicks much faster the moment you notice:",
      vi: "Học một điều khó sẽ thông suốt nhanh hơn rất nhiều ngay khoảnh khắc bạn nhận ra:",
    },
    {
      en: "Instead of rushing into the first convenient answer, we paused and considered:",
      vi: "Thay vì vội vàng chọn đáp án tiện tay đầu tiên, chúng tôi dừng lại và cân nhắc:",
    },
    {
      en: "Good judgment rarely comes from luck; it grows out of habits like this:",
      vi: "Sự sáng suốt hiếm khi đến từ may mắn mà lớn lên từ những thói quen như thế này:",
    },
    {
      en: "Reviewing our evidence one more time revealed a detail we nearly missed:",
      vi: "Rà lại bằng chứng thêm một lượt nữa đã hé lộ một chi tiết mà chúng tôi suýt bỏ sót:",
    },
    {
      en: "At the crossroads between two appealing paths, clarity arrives when:",
      vi: "Đứng giữa ngã rẽ của hai hướng đi đều hấp dẫn, sự rõ ràng xuất hiện khi:",
    },
    {
      en: "Over a quiet cup of tea and a fresh notebook page, one truth stood out:",
      vi: "Bên tách trà yên tĩnh và trang sổ tay mới tinh, một điều cốt lõi hiện lên rõ nét:",
    },
    {
      en: "Every tough problem starts shrinking as soon as you approach it thoughtfully:",
      vi: "Mọi bài toán hóc búa đều bắt đầu thu nhỏ lại ngay khi bạn tiếp cận nó thật thấu đáo:",
    },
  ],
  "Work / Business & Management": [
    {
      en: "Inside a fast-moving office, smooth teamwork depends on practical habits like this:",
      vi: "Trong một văn phòng vận hành nhanh, tinh thần làm việc nhóm ăn ý dựa vào những thói quen thiết thực như thế này:",
    },
    {
      en: "Before kicking off the next quarter's project, leadership highlighted one priority:",
      vi: "Trước khi khởi động dự án quý tới, ban lãnh đạo đã nhấn mạnh một ưu tiên hàng đầu:",
    },
    {
      en: "Growing a business steadily takes more than ambition; it starts when:",
      vi: "Phát triển doanh nghiệp bền vững cần nhiều hơn là tham vọng; mọi thứ bắt đầu khi:",
    },
    {
      en: "During our Monday morning stand-up, the team quickly aligned around this point:",
      vi: "Trong buổi họp nhanh sáng thứ Hai, cả nhóm lập tức thống nhất xoay quanh điểm này:",
    },
    {
      en: "Strong managers keep projects moving calmly by remembering one core principle:",
      vi: "Những người quản lý vững tay luôn giữ dự án vận hành êm ái nhờ ghi nhớ một nguyên tắc cốt lõi:",
    },
    {
      en: "Looking over the quarterly roadmap together, we saw a clear opportunity:",
      vi: "Cùng nhau xem lại lộ trình theo quý, chúng tôi nhận ra một cơ hội rất rõ ràng:",
    },
    {
      en: "When deadlines tighten and stakes rise, disciplined execution shines through:",
      vi: "Khi hạn chót đến gần và áp lực tăng cao, khả năng thực thi kỷ luật tỏa sáng rõ rệt:",
    },
    {
      en: "Every thriving workplace builds trust through everyday actions like this:",
      vi: "Mỗi môi trường làm việc phát triển mạnh đều gây dựng niềm tin từ những hành động hằng ngày như thế này:",
    },
    {
      en: "Right after checking the client metrics on the board, our project lead noted:",
      vi: "Ngay sau khi kiểm tra chỉ số khách hàng trên bảng, trưởng dự án của chúng tôi ghi chú:",
    },
    {
      en: "Smart operations save both budget and energy, especially whenever:",
      vi: "Vận hành thông minh giúp tiết kiệm cả ngân sách lẫn công sức, nhất là mỗi khi:",
    },
    {
      en: "Turning a promising pitch into real results happens step by step:",
      vi: "Biến một bản đề xuất đầy hứa hẹn thành kết quả thực tế luôn diễn ra từng bước một:",
    },
    {
      en: "Across departments and time zones, clear ownership makes all the difference:",
      vi: "Dù khác phòng ban hay trái múi giờ, phân công trách nhiệm rõ ràng luôn tạo nên sự khác biệt:",
    },
  ],
  "Movement & Physical Actions": [
    {
      en: "Out in the open air, the pace picked up instantly the moment:",
      vi: "Giữa không gian ngoài trời thoáng đãng, nhịp chuyển động lập tức sôi nổi hẳn lên ngay khi:",
    },
    {
      en: "Watching the lively motion along the path reminded us how energizing it feels when:",
      vi: "Ngắm nhìn nhịp vận động đầy sức sống dọc con đường nhắc chúng tôi cảm giác tràn đầy năng lượng ra sao khi:",
    },
    {
      en: "One quick burst of balance and timing turned the scene into pure action:",
      vi: "Chỉ một khoảnh khắc giữ thăng bằng và canh nhịp chuẩn xác đã biến khung cảnh trở nên đầy sống động:",
    },
    {
      en: "Before tackling the steeper stretch ahead, we paused to catch our breath as:",
      vi: "Trước khi chinh phục đoạn dốc phía trước, chúng tôi dừng lại lấy hơi ngay lúc:",
    },
    {
      en: "From morning stretches to evening walks, staying active brings moments like this:",
      vi: "Từ bài giãn cơ buổi sáng đến chuyến tản bộ chiều tối, duy trì vận động luôn mang lại những khoảnh khắc như thế này:",
    },
    {
      en: "Just around the bend in the trail, a sudden burst of movement caught our eye:",
      vi: "Ngay sau khúc quanh trên con đường mòn, một chuyển động bất ngờ thu hút ánh nhìn của chúng tôi:",
    },
    {
      en: "Keeping your footing steady makes every outdoor adventure safer and smoother:",
      vi: "Giữ bước chân vững vàng giúp mọi chuyến trải nghiệm ngoài trời an toàn và trọn vẹn hơn:",
    },
    {
      en: "When the wind picked up across the park, everything around us sprang to life:",
      vi: "Khi làn gió nổi lên khắp công viên, mọi thứ quanh chúng tôi bỗng trở nên sống động lạ thường:",
    },
    {
      en: "Even on a packed city street, agile reflexes come in handy the second:",
      vi: "Ngay cả trên con phố đông đúc, phản xạ nhanh nhẹn lập tức phát huy tác dụng ngay giây phút:",
    },
    {
      en: "Listening to the rhythm of footsteps and laughter, we witnessed a classic moment:",
      vi: "Lắng nghe nhịp bước chân và tiếng cười rộn rã, chúng tôi chứng kiến một khoảnh khắc thật đáng nhớ:",
    },
    {
      en: "Stepping off the curb into the cool morning air set the whole body in motion:",
      vi: "Bước xuống lòng đường đón luồng gió sáng mát lành khiến cả cơ thể lập tức chuyển động nhịp nhàng:",
    },
    {
      en: "Whether speeding up or slowing down, every physical gesture tells its own vivid story:",
      vi: "Dù tăng tốc hay chậm rãi thư giãn, mỗi cử động cơ thể đều kể nên một câu chuyện thật sinh động:",
    },
  ],
};
